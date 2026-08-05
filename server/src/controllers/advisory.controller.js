import { generateStructuredContent } from "../services/geminiClient.js";
import { getFarmWeatherForecast } from "../services/weatherService.js";
import { supabaseAdmin, hasLiveSupabase } from "../services/supabaseAdmin.js";
import { memoryFarms } from "./farms.controller.js";
import { v4 as uuidv4 } from "uuid";

import {
  CROP_SELECTION_SCHEMA,
  buildCropSelectionPrompt,
  buildCropSelectionFallback
} from "../services/promptBuilders/cropSelection.prompt.js";

import {
  SOIL_FERTILIZER_SCHEMA,
  buildSoilFertilizerPrompt,
  buildSoilFertilizerFallback
} from "../services/promptBuilders/soilFertilizer.prompt.js";

import {
  PEST_DISEASE_SCHEMA,
  buildPestDiseasePrompt,
  buildPestDiseaseFallback
} from "../services/promptBuilders/pestDisease.prompt.js";

import {
  IRRIGATION_SCHEMA,
  buildIrrigationPrompt,
  buildIrrigationFallback
} from "../services/promptBuilders/irrigation.prompt.js";

import {
  MARKET_PRICE_SCHEMA,
  buildMarketPricePrompt,
  buildMarketPriceFallback
} from "../services/promptBuilders/marketPrice.prompt.js";

import {
  cropSelectionOutputSchema,
  soilFertilizerOutputSchema,
  pestDiseaseOutputSchema,
  irrigationOutputSchema,
  marketPriceOutputSchema
} from "../../../shared/schemas/aiOutput.js";

import { memoryNotifications } from "./notifications.controller.js";

// In-memory advisory history fallback store
const memoryAdvisories = [];

async function getFarmById(farmId, userId) {
  if (hasLiveSupabase && supabaseAdmin) {
    const { data } = await supabaseAdmin
      .from("farms")
      .select("*")
      .eq("id", farmId)
      .single();
    return data;
  }
  return memoryFarms.find(f => f.id === farmId);
}

async function saveAdvisoryRecord({ userId, farmId, type, requestPayload, responsePayload, confidenceScore, language }) {
  const recordId = uuidv4();
  const requestId = uuidv4();

  const responseRecord = {
    id: recordId,
    request_id: requestId,
    user_id: userId,
    farm_id: farmId,
    advisory_type: type,
    request_payload: requestPayload,
    response_payload: responsePayload,
    ai_model: "gemini-2.5-flash",
    confidence_score: confidenceScore || 0.85,
    language: language || "en",
    created_at: new Date().toISOString()
  };

  if (hasLiveSupabase && supabaseAdmin) {
    try {
      const { data: reqData } = await supabaseAdmin.from("advisory_requests").insert([{
        id: requestId,
        user_id: userId,
        farm_id: farmId,
        advisory_type: type,
        request_payload: requestPayload,
        status: "completed"
      }]).select().single();

      const { data: resData } = await supabaseAdmin.from("advisory_responses").insert([{
        id: recordId,
        request_id: requestId,
        user_id: userId,
        advisory_type: type,
        response_payload: responsePayload,
        ai_model: "gemini-2.5-flash",
        confidence_score: confidenceScore,
        language: language || "en"
      }]).select().single();

      return { ...resData, request_payload: requestPayload, farm_id: farmId };
    } catch (err) {
      console.warn("DB save failed, saving to memory fallback:", err.message);
    }
  }

  memoryAdvisories.unshift(responseRecord);
  return responseRecord;
}

// 1. CROP SELECTION
export async function createCropSelectionAdvisory(req, res, next) {
  try {
    const userId = req.user.id;
    const body = req.validatedBody;
    const farm = await getFarmById(body.farm_id, userId);

    if (!farm) {
      return res.status(404).json({ error: { code: "NOT_FOUND", message: "Farm not found" } });
    }

    const prompt = buildCropSelectionPrompt(farm, body);
    const aiOutput = await generateStructuredContent({
      prompt,
      responseSchema: CROP_SELECTION_SCHEMA,
      fallbackFn: () => buildCropSelectionFallback(farm, body)
    });

    const parsed = cropSelectionOutputSchema.safeParse(aiOutput);
    const finalPayload = parsed.success ? parsed.data : buildCropSelectionFallback(farm, body);

    const record = await saveAdvisoryRecord({
      userId,
      farmId: farm.id,
      type: "crop_selection",
      requestPayload: body,
      responsePayload: finalPayload,
      confidenceScore: finalPayload.confidence_score,
      language: body.language
    });

    return res.json({ advisory: record });
  } catch (err) {
    next(err);
  }
}

// 2. SOIL & FERTILIZER
export async function createSoilFertilizerAdvisory(req, res, next) {
  try {
    const userId = req.user.id;
    const body = req.validatedBody;
    const farm = await getFarmById(body.farm_id, userId);

    if (!farm) {
      return res.status(404).json({ error: { code: "NOT_FOUND", message: "Farm not found" } });
    }

    const prompt = buildSoilFertilizerPrompt(farm, body);
    const aiOutput = await generateStructuredContent({
      prompt,
      responseSchema: SOIL_FERTILIZER_SCHEMA,
      fallbackFn: () => buildSoilFertilizerFallback(farm, body)
    });

    const parsed = soilFertilizerOutputSchema.safeParse(aiOutput);
    const finalPayload = parsed.success ? parsed.data : buildSoilFertilizerFallback(farm, body);

    const record = await saveAdvisoryRecord({
      userId,
      farmId: farm.id,
      type: "soil_fertilizer",
      requestPayload: body,
      responsePayload: finalPayload,
      confidenceScore: finalPayload.confidence_score,
      language: body.language
    });

    return res.json({ advisory: record });
  } catch (err) {
    next(err);
  }
}

// 3. PEST & DISEASE (MULTIMODAL)
export async function createPestDiseaseAdvisory(req, res, next) {
  try {
    const userId = req.user.id;
    const { farm_id, crop_name, symptom_notes, language } = req.body;

    if (!farm_id || !crop_name) {
      return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "farm_id and crop_name are required" } });
    }

    const farm = await getFarmById(farm_id, userId);
    if (!farm) {
      return res.status(404).json({ error: { code: "NOT_FOUND", message: "Farm not found" } });
    }

    // Process uploaded files if any
    const contents = [];
    const promptText = buildPestDiseasePrompt(crop_name, symptom_notes, language);
    contents.push(promptText);

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const base64Data = file.buffer.toString("base64");
        contents.push({
          inlineData: {
            mimeType: file.mimetype,
            data: base64Data
          }
        });
      }
    }

    const aiOutput = await generateStructuredContent({
      contents,
      responseSchema: PEST_DISEASE_SCHEMA,
      fallbackFn: () => buildPestDiseaseFallback(crop_name, symptom_notes)
    });

    const parsed = pestDiseaseOutputSchema.safeParse(aiOutput);
    const finalPayload = parsed.success ? parsed.data : buildPestDiseaseFallback(crop_name, symptom_notes);

    // Create high severity notification if disease detected
    if (finalPayload.severity === "high" || finalPayload.severity === "severe") {
      const notif = {
        id: uuidv4(),
        user_id: userId,
        farm_id: farm.id,
        title: `🚨 Disease Warning: ${crop_name}`,
        message: `${finalPayload.diagnosis} detected with ${finalPayload.severity.toUpperCase()} severity. Immediate treatment recommended.`,
        severity: "warning",
        is_read: false,
        created_at: new Date().toISOString()
      };
      memoryNotifications.unshift(notif);
    }

    const record = await saveAdvisoryRecord({
      userId,
      farmId: farm.id,
      type: "pest_disease",
      requestPayload: { farm_id, crop_name, symptom_notes, fileCount: req.files?.length || 0 },
      responsePayload: finalPayload,
      confidenceScore: finalPayload.confidence_score,
      language: language || "en"
    });

    return res.json({ advisory: record });
  } catch (err) {
    next(err);
  }
}

// 4. IRRIGATION & WEATHER
export async function createIrrigationAdvisory(req, res, next) {
  try {
    const userId = req.user.id;
    const body = req.validatedBody;
    const farm = await getFarmById(body.farm_id, userId);

    if (!farm) {
      return res.status(404).json({ error: { code: "NOT_FOUND", message: "Farm not found" } });
    }

    const weatherData = await getFarmWeatherForecast(
      farm.latitude,
      farm.longitude,
      farm.state,
      farm.district,
      farm.current_season
    );

    const prompt = buildIrrigationPrompt(farm, body, weatherData);
    const aiOutput = await generateStructuredContent({
      prompt,
      responseSchema: IRRIGATION_SCHEMA,
      fallbackFn: () => buildIrrigationFallback(farm, body, weatherData)
    });

    const parsed = irrigationOutputSchema.safeParse(aiOutput);
    const finalPayload = parsed.success ? parsed.data : buildIrrigationFallback(farm, body, weatherData);

    // Add weather risk notification if critical alert exists
    const alert = finalPayload.weather_risk_alerts.find(a => a.severity === "critical" || a.severity === "warning");
    if (alert) {
      memoryNotifications.unshift({
        id: uuidv4(),
        user_id: userId,
        farm_id: farm.id,
        title: `⚡ Weather Alert: ${alert.risk_type}`,
        message: alert.recommendation,
        severity: alert.severity,
        is_read: false,
        created_at: new Date().toISOString()
      });
    }

    const record = await saveAdvisoryRecord({
      userId,
      farmId: farm.id,
      type: "irrigation_weather",
      requestPayload: { ...body, weather_summary: weatherData.source },
      responsePayload: finalPayload,
      confidenceScore: finalPayload.confidence_score,
      language: body.language
    });

    return res.json({ advisory: record, weather: weatherData });
  } catch (err) {
    next(err);
  }
}

// 5. MARKET PRICE
export async function createMarketPriceAdvisory(req, res, next) {
  try {
    const userId = req.user.id;
    const body = req.validatedBody;
    const farm = await getFarmById(body.farm_id, userId);

    if (!farm) {
      return res.status(404).json({ error: { code: "NOT_FOUND", message: "Farm not found" } });
    }

    const prompt = buildMarketPricePrompt(farm, body);
    const aiOutput = await generateStructuredContent({
      prompt,
      responseSchema: MARKET_PRICE_SCHEMA,
      fallbackFn: () => buildMarketPriceFallback(farm, body)
    });

    const parsed = marketPriceOutputSchema.safeParse(aiOutput);
    const finalPayload = parsed.success ? parsed.data : buildMarketPriceFallback(farm, body);

    const record = await saveAdvisoryRecord({
      userId,
      farmId: farm.id,
      type: "market_price",
      requestPayload: body,
      responsePayload: finalPayload,
      confidenceScore: finalPayload.confidence_score,
      language: body.language
    });

    return res.json({ advisory: record });
  } catch (err) {
    next(err);
  }
}

// GET SINGLE ADVISORY BY ID
export async function getAdvisoryById(req, res, next) {
  try {
    const { advisoryId } = req.params;
    const userId = req.user.id;

    if (hasLiveSupabase && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from("advisory_responses")
        .select("*, advisory_requests(farm_id, request_payload)")
        .eq("id", advisoryId)
        .eq("user_id", userId)
        .single();

      if (!error && data) {
        return res.json({ advisory: data });
      }
    }

    const advisory = memoryAdvisories.find(a => a.id === advisoryId);
    if (!advisory) {
      return res.status(404).json({ error: { code: "NOT_FOUND", message: "Advisory report not found" } });
    }
    return res.json({ advisory });
  } catch (err) {
    next(err);
  }
}

export { memoryAdvisories };
