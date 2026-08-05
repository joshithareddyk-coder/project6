import { z } from "zod";
import { seasonEnum } from "./farm.js";

export const cropSelectionRequestSchema = z.object({
  farm_id: z.string().uuid("Invalid Farm ID"),
  season: seasonEnum,
  budget_per_acre: z.number().positive().optional().nullable(),
  previous_crop: z.string().optional().nullable(),
  farming_goal: z.enum(["max_yield", "max_profit", "low_risk", "sustainable"]),
  language: z.string().optional().default("en"),
});

export const soilFertilizerRequestSchema = z.object({
  farm_id: z.string().uuid("Invalid Farm ID"),
  target_crop: z.string().min(2, "Target crop is required"),
  soil_ph: z.number().min(3).max(10).optional().nullable(),
  known_n_kg_ha: z.number().min(0).optional().nullable(),
  known_p_kg_ha: z.number().min(0).optional().nullable(),
  known_k_kg_ha: z.number().min(0).optional().nullable(),
  organic_matter_pct: z.number().min(0).max(100).optional().nullable(),
  language: z.string().optional().default("en"),
});

export const pestDiseaseRequestSchema = z.object({
  farm_id: z.string().uuid("Invalid Farm ID"),
  crop_name: z.string().min(2, "Crop name is required"),
  symptom_notes: z.string().max(500).optional().nullable(),
  language: z.string().optional().default("en"),
});

export const irrigationRequestSchema = z.object({
  farm_id: z.string().uuid("Invalid Farm ID"),
  crop_name: z.string().min(2, "Crop name is required"),
  crop_stage: z.enum(["sowing", "vegetative", "flowering", "maturity"]),
  language: z.string().optional().default("en"),
});

export const marketPriceRequestSchema = z.object({
  farm_id: z.string().uuid("Invalid Farm ID"),
  crop_name: z.string().min(2, "Crop name is required"),
  quantity_available_quintals: z.number().positive().optional().nullable(),
  nearest_market_override: z.string().optional().nullable(),
  language: z.string().optional().default("en"),
});
