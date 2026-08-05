import { z } from "zod";

export const cropSelectionOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      crop_name: z.string(),
      suitability_rank: z.number().int(),
      expected_yield_range: z.string(),
      water_requirement: z.enum(["low", "medium", "high"]),
      input_cost_estimate_per_acre: z.string().optional(),
      key_risks: z.array(z.string()),
      rationale: z.string(),
    })
  ).min(1),
  confidence_score: z.number().min(0).max(1),
  notes: z.string(),
});

export const soilFertilizerOutputSchema = z.object({
  target_crop: z.string(),
  npk_recommendation_kg_per_acre: z.object({
    nitrogen: z.number(),
    phosphorus: z.number(),
    potassium: z.number(),
  }),
  fertilizer_products: z.array(
    z.object({
      product_name: z.string(),
      quantity_per_acre: z.string(),
      application_stage: z.string(),
    })
  ),
  soil_amendments: z.array(z.string()),
  confidence_score: z.number().min(0).max(1),
  notes: z.string(),
});

export const pestDiseaseOutputSchema = z.object({
  diagnosis: z.string(),
  is_healthy: z.boolean(),
  severity: z.enum(["none", "low", "moderate", "high", "severe"]),
  affected_area_estimate_pct: z.number(),
  organic_treatment: z.string(),
  chemical_treatment: z.string(),
  prevention_tips: z.array(z.string()),
  confidence_score: z.number().min(0).max(1),
  notes: z.string(),
});

export const irrigationOutputSchema = z.object({
  irrigation_schedule: z.array(
    z.object({
      day_offset: z.number().int(),
      action: z.enum(["irrigate", "skip", "monitor"]),
      amount_mm: z.number().optional(),
      reason: z.string(),
    })
  ),
  weather_risk_alerts: z.array(
    z.object({
      risk_type: z.string(),
      severity: z.enum(["info", "warning", "critical"]),
      recommendation: z.string(),
    })
  ),
  confidence_score: z.number().min(0).max(1),
  notes: z.string(),
});

export const marketPriceOutputSchema = z.object({
  crop_name: z.string(),
  estimated_price_range_per_quintal: z.object({
    min: z.number(),
    max: z.number(),
  }),
  trend_direction: z.enum(["rising", "falling", "stable", "volatile"]),
  recommendation: z.enum(["sell_now", "hold", "sell_partial"]),
  rationale: z.string(),
  nearest_markets: z.array(z.string()),
  confidence_score: z.number().min(0).max(1),
  notes: z.string(),
});
