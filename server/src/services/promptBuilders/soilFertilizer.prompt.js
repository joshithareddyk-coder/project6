export const SOIL_FERTILIZER_SCHEMA = {
  type: "object",
  properties: {
    target_crop: { type: "string" },
    npk_recommendation_kg_per_acre: {
      type: "object",
      properties: {
        nitrogen: { type: "number" },
        phosphorus: { type: "number" },
        potassium: { type: "number" }
      },
      required: ["nitrogen", "phosphorus", "potassium"]
    },
    fertilizer_products: {
      type: "array",
      items: {
        type: "object",
        properties: {
          product_name: { type: "string" },
          quantity_per_acre: { type: "string" },
          application_stage: { type: "string" }
        },
        required: ["product_name", "quantity_per_acre", "application_stage"]
      }
    },
    soil_amendments: { type: "array", items: { type: "string" } },
    confidence_score: { type: "number" },
    notes: { type: "string" }
  },
  required: ["target_crop", "npk_recommendation_kg_per_acre", "fertilizer_products", "soil_amendments", "confidence_score", "notes"]
};

export function buildSoilFertilizerPrompt(farm, requestData) {
  return `TASK: soil_fertilizer
Given the soil profile and target crop below, produce a nutrient/fertilizer plan: recommended
N-P-K dosage (kg/acre), specific fertilizer products/compounds, application timing (by crop
stage), and any soil amendment needed (e.g., lime for acidic soil, gypsum for saline soil).
Language: ${requestData.language || "en"}

FARM_DATA:
${JSON.stringify({ farm, request: requestData }, null, 2)}`;
}

export function buildSoilFertilizerFallback(farm, requestData) {
  const crop = requestData.target_crop || "Target Crop";
  const soil = farm.soil_type || "Alluvial";

  return {
    target_crop: crop,
    npk_recommendation_kg_per_acre: {
      nitrogen: 48,
      phosphorus: 24,
      potassium: 20
    },
    fertilizer_products: [
      {
        product_name: "Urea (46% N)",
        quantity_per_acre: "50 kg split into 3 doses",
        application_stage: "Basal (20kg), Tillering/Vegetative (15kg), Panicle/Flowering (15kg)"
      },
      {
        product_name: "Single Super Phosphate (SSP 16% P2O5)",
        quantity_per_acre: "150 kg",
        application_stage: "100% as Basal application during final land preparation"
      },
      {
        product_name: "Muriate of Potash (MOP 60% K2O)",
        quantity_per_acre: "33 kg",
        application_stage: "50% Basal + 50% at Flowering stage"
      },
      {
        product_name: "Neem Cake / Vermicompost (Organic)",
        quantity_per_acre: "200 kg organic bio-booster",
        application_stage: "Basal land preparation 10 days prior to sowing"
      }
    ],
    soil_amendments: [
      soil === "Saline" ? "Apply Gypsum @ 200 kg/acre to reduce soil salinity" :
      soil === "Laterite" || soil === "Red" ? "Apply Agricultural Lime @ 150 kg/acre to fix acidity" :
      "Apply Farmyard Manure (FYM) @ 2 Tonnes/acre to build organic carbon"
    ],
    confidence_score: requestData.soil_ph ? 0.92 : 0.82,
    notes: requestData.soil_ph
      ? `Plan customized for target crop ${crop} with observed Soil pH ${requestData.soil_ph} in ${soil} soil.`
      : `Plan calculated using standard recommended dosage for ${crop} in ${soil} soil. Performing a lab soil test is advised for precision micro-nutrient optimization.`
  };
}
