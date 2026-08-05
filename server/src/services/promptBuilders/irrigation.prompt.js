export const IRRIGATION_SCHEMA = {
  type: "object",
  properties: {
    irrigation_schedule: {
      type: "array",
      items: {
        type: "object",
        properties: {
          day_offset: { type: "integer" },
          action: { type: "string", enum: ["irrigate", "skip", "monitor"] },
          amount_mm: { type: "number" },
          reason: { type: "string" }
        },
        required: ["day_offset", "action", "reason"]
      }
    },
    weather_risk_alerts: {
      type: "array",
      items: {
        type: "object",
        properties: {
          risk_type: { type: "string" },
          severity: { type: "string", enum: ["info", "warning", "critical"] },
          recommendation: { type: "string" }
        },
        required: ["risk_type", "severity", "recommendation"]
      }
    },
    confidence_score: { type: "number" },
    notes: { type: "string" }
  },
  required: ["irrigation_schedule", "weather_risk_alerts", "confidence_score", "notes"]
};

export function buildIrrigationPrompt(farm, requestData, weatherData) {
  return `TASK: irrigation_weather
Given the farm location, crop, crop stage, soil/irrigation type, and the attached recent
weather data below, produce an irrigation schedule for the next 7 days and flag any weather
risks (frost, heavy rain, drought stress, heat stress).
Language: ${requestData.language || "en"}

FARM_DATA:
${JSON.stringify({ farm, request: requestData }, null, 2)}

WEATHER_DATA:
${JSON.stringify(weatherData, null, 2)}`;
}

export function buildIrrigationFallback(farm, requestData, weatherData) {
  const crop = requestData.crop_name || "Crop";
  const stage = requestData.crop_stage || "vegetative";
  const forecast = weatherData.forecast || [];

  const schedule = forecast.map((day) => {
    if (day.rainfall_mm > 10) {
      return {
        day_offset: day.day_offset,
        action: "skip",
        amount_mm: 0,
        reason: `Natural rainfall of ${day.rainfall_mm}mm expected. Delay artificial irrigation to prevent waterlogging.`
      };
    } else if (day.temp_max > 35 || stage === "flowering") {
      return {
        day_offset: day.day_offset,
        action: "irrigate",
        amount_mm: 25,
        reason: `High evapotranspiration at ${day.temp_max}°C during critical ${stage} stage.`
      };
    } else if (day.day_offset % 2 === 1) {
      return {
        day_offset: day.day_offset,
        action: "irrigate",
        amount_mm: 18,
        reason: `Maintenance irrigation for ${farm.soil_type} soil.`
      };
    } else {
      return {
        day_offset: day.day_offset,
        action: "monitor",
        amount_mm: 0,
        reason: "Soil moisture adequate. Check root zone before applying additional water."
      };
    }
  });

  const alerts = [];
  const highTemp = forecast.some(d => d.temp_max > 38);
  const heavyRain = forecast.some(d => d.rainfall_mm > 20);

  if (heavyRain) {
    alerts.push({
      risk_type: "Heavy Rainfall & Excess Runoff",
      severity: "warning",
      recommendation: "Ensure field drainage channels are cleared to prevent standing water near root zones."
    });
  }
  if (highTemp) {
    alerts.push({
      risk_type: "Heat Stress / High Evapotranspiration",
      severity: "warning",
      recommendation: "Apply light frequent irrigation in early morning or evening to maintain soil microclimate."
    });
  }
  if (alerts.length === 0) {
    alerts.push({
      risk_type: "Normal Seasonal Weather",
      severity: "info",
      recommendation: "Favorable growth conditions expected over the next 7 days."
    });
  }

  return {
    irrigation_schedule: schedule,
    weather_risk_alerts: alerts,
    confidence_score: 0.9,
    notes: `Irrigation schedule generated for ${crop} (${stage} stage) under ${farm.irrigation_type} system in ${farm.soil_type} soil.`
  };
}
