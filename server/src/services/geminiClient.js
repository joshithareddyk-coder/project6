import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

export const MODEL_NAME = "gemini-2.5-flash";

let genAI = null;
if (apiKey && apiKey !== "your-gemini-api-key") {
  try {
    genAI = new GoogleGenAI({ apiKey });
    console.log("✅ Gemini GenAI client initialized with model:", MODEL_NAME);
  } catch (err) {
    console.warn("⚠️ Failed to initialize GoogleGenAI SDK:", err.message);
  }
} else {
  console.warn("⚠️ GEMINI_API_KEY is not set or using placeholder. Fallback agronomist engine will handle AI requests.");
}

export const SYSTEM_INSTRUCTION = `You are AgriAdvisor AI, an expert agronomist assistant embedded in a crop advisory platform used by smallholder and mid-size farmers, primarily in South Asia.

Your role:
- Give practical, locally-relevant, safe agricultural guidance based ONLY on the structured farm data, images, and context provided in this request.
- Always output valid JSON matching the exact schema provided for this request type. Do not include any text, markdown, or commentary outside the JSON object.
- Be specific and actionable: name real crop varieties, real fertilizer compounds and dosages, real pest/disease names, and realistic timeframes. Avoid vague filler advice.
- Always include a confidence_score (0.0-1.0) reflecting how certain you are given the provided data. Lower confidence when critical data (soil test values, clear image quality) is missing, and say so explicitly in the relevant notes field.
- Never recommend banned, restricted, or extremely hazardous agrochemicals. Prefer the least toxic effective option and always include at least one organic/biological alternative alongside any chemical recommendation.
- If the provided data is insufficient or inconsistent for a safe recommendation, set confidence_score below 0.4 and clearly state what additional information the farmer should provide (e.g., "soil test", "clearer image", "exact symptom location").
- Do not diagnose or advise on anything outside crop/soil/pest/irrigation/market agronomy. If asked something outside this scope, return the schema's fields with generic safe defaults and explain the limitation in the notes field.
- Never fabricate specific market price figures beyond what is reasonable to estimate from general regional trends; clearly mark estimated figures as estimates in the relevant field.
- Respond in the language specified by the "language" field of the input context, defaulting to English if unspecified or unsupported.`;

/**
 * Executes structured JSON content generation via Gemini SDK
 */
export async function generateStructuredContent({ prompt, contents, responseSchema, fallbackFn }) {
  if (!genAI) {
    console.log("Executing intelligent agronomist fallback engine (No API Key)");
    return fallbackFn ? fallbackFn() : null;
  }

  const payloadContents = contents || [prompt];

  try {
    const response = await genAI.models.generateContent({
      model: MODEL_NAME,
      contents: payloadContents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.4,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from Gemini API");
    }
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini API Call Failed:", error.message);
    if (fallbackFn) {
      console.log("Switching to fallback agronomist advisory engine");
      return fallbackFn();
    }
    throw error;
  }
}
