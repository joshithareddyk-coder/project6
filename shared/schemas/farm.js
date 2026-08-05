import { z } from "zod";

export const soilTypeEnum = z.enum([
  "Alluvial", "Black", "Red", "Laterite", "Arid", "Saline", "Peaty"
]);

export const irrigationTypeEnum = z.enum([
  "Rainfed", "Canal", "Borewell", "Drip", "Sprinkler", "Tank"
]);

export const seasonEnum = z.enum(["kharif", "rabi", "zaid"]);

export const farmSchema = z.object({
  farm_name: z.string().min(2, "Farm name must be at least 2 characters").max(80),
  state: z.string().min(2, "State is required"),
  district: z.string().min(2, "District is required"),
  village: z.string().optional().or(z.literal("")),
  latitude: z.number().min(-90).max(90).optional().nullable(),
  longitude: z.number().min(-180).max(180).optional().nullable(),
  land_size_acres: z.number({ invalid_type_error: "Land size must be a number" })
    .positive("Land size must be greater than 0")
    .max(10000, "Land size cannot exceed 10,000 acres"),
  soil_type: soilTypeEnum,
  irrigation_type: irrigationTypeEnum,
  current_season: seasonEnum,
});
