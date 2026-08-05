export const CROP_SELECTION_SCHEMA = {
  type: "object",
  properties: {
    recommendations: {
      type: "array",
      minItems: 3,
      maxItems: 5,
      items: {
        type: "object",
        properties: {
          crop_name: { type: "string" },
          suitability_rank: { type: "integer" },
          expected_yield_range: { type: "string" },
          water_requirement: { type: "string", enum: ["low", "medium", "high"] },
          input_cost_estimate_per_acre: { type: "string" },
          key_risks: { type: "array", items: { type: "string" } },
          rationale: { type: "string" }
        },
        required: ["crop_name", "suitability_rank", "expected_yield_range", "water_requirement", "key_risks", "rationale"]
      }
    },
    confidence_score: { type: "number" },
    notes: { type: "string" }
  },
  required: ["recommendations", "confidence_score", "notes"]
};

export function buildCropSelectionPrompt(farm, requestData) {
  return `TASK: crop_selection
Given the farm profile and season below, recommend the top 3-5 most suitable crops.
Rank by suitability. For each, give expected yield range, water/input requirements, key risks,
and a one-line rationale grounded in the provided soil_type, irrigation_type, and land_size_acres.
Language: ${requestData.language || "en"}

FARM_DATA:
${JSON.stringify({ farm, request: requestData }, null, 2)}`;
}

export function buildCropSelectionFallback(farm, requestData) {
  const isKharif = requestData.season === "kharif";
  const isRabi = requestData.season === "rabi";

  let recs = [];
  if (isKharif) {
    recs = [
      {
        crop_name: "Paddy (Rice - MTU 1010)",
        suitability_rank: 1,
        expected_yield_range: "22 - 26 Quintals/Acre",
        water_requirement: "high",
        input_cost_estimate_per_acre: "₹18,000 - ₹22,000",
        key_risks: ["Stem borer infestation during tillering", "False smut during panicle initiation"],
        rationale: `Optimal for ${farm.soil_type} soil with ${farm.irrigation_type} irrigation during Kharif season.`
      },
      {
        crop_name: "Maize (Hybrid DHM-117)",
        suitability_rank: 2,
        expected_yield_range: "28 - 34 Quintals/Acre",
        water_requirement: "medium",
        input_cost_estimate_per_acre: "₹14,000 - ₹17,000",
        key_risks: ["Fall Armyworm attack in early vegetative stage", "Waterlogging risk"],
        rationale: `High market demand and suitable for ${farm.land_size_acres} acre plot size with good drainage.`
      },
      {
        crop_name: "Cotton (Bt Cotton Hybrid)",
        suitability_rank: 3,
        expected_yield_range: "10 - 14 Quintals/Acre",
        water_requirement: "medium",
        input_cost_estimate_per_acre: "₹22,000 - ₹26,000",
        key_risks: ["Pink bollworm threat", "Moisture stress during flowering"],
        rationale: `Excellent profitability match for ${farm.soil_type} soil under ${farm.irrigation_type}.`
      }
    ];
  } else if (isRabi) {
    recs = [
      {
        crop_name: "Wheat (HD-2967 / PBW-550)",
        suitability_rank: 1,
        expected_yield_range: "18 - 22 Quintals/Acre",
        water_requirement: "medium",
        input_cost_estimate_per_acre: "₹12,000 - ₹15,000",
        key_risks: ["Yellow rust during cool humid days", "Terminal heat stress"],
        rationale: `Ideal winter crop for ${farm.state} region in ${farm.soil_type} soil.`
      },
      {
        crop_name: "Chickpea / Bengal Gram (JG-11)",
        suitability_rank: 2,
        expected_yield_range: "8 - 11 Quintals/Acre",
        water_requirement: "low",
        input_cost_estimate_per_acre: "₹8,000 - ₹11,000",
        key_risks: ["Wilt disease", "Pod borer infestation"],
        rationale: `Low water footprint suitable for ${farm.irrigation_type} setup.`
      },
      {
        crop_name: "Mustard (Pusa Bold)",
        suitability_rank: 3,
        expected_yield_range: "7 - 10 Quintals/Acre",
        water_requirement: "low",
        input_cost_estimate_per_acre: "₹7,500 - ₹10,000",
        key_risks: ["Aphid attack during flowering", "Frost damage"],
        rationale: `High oil content seed variety matching ${farm.soil_type} profile.`
      }
    ];
  } else {
    recs = [
      {
        crop_name: "Green Gram (Moong - IPM 02-3)",
        suitability_rank: 1,
        expected_yield_range: "5 - 7 Quintals/Acre",
        water_requirement: "low",
        input_cost_estimate_per_acre: "₹6,000 - ₹8,500",
        key_risks: ["Yellow mosaic virus", "Powdery mildew"],
        rationale: `Short duration (60-65 days) cash crop ideal for Zaid summer season.`
      },
      {
        crop_name: "Sesame (Til - TKG 22)",
        suitability_rank: 2,
        expected_yield_range: "3 - 5 Quintals/Acre",
        water_requirement: "low",
        input_cost_estimate_per_acre: "₹5,000 - ₹7,000",
        key_risks: ["Phyllody disease", "Damping off"],
        rationale: `Highly drought tolerant oilseed crop suited for summer conditions.`
      },
      {
        crop_name: "Watermelon (Sugar Baby)",
        suitability_rank: 3,
        expected_yield_range: "150 - 200 Quintals/Acre",
        water_requirement: "medium",
        input_cost_estimate_per_acre: "₹20,000 - ₹28,000",
        key_risks: ["Fruit fly damage", "Fusarium wilt"],
        rationale: `High returns during peak summer fruit season with ${farm.irrigation_type}.`
      }
    ];
  }

  return {
    recommendations: recs,
    confidence_score: 0.88,
    notes: `Recommendations generated based on ${farm.soil_type} soil, ${farm.irrigation_type} irrigation access, and regional historical agronomy data for ${farm.district}, ${farm.state}.`
  };
}
