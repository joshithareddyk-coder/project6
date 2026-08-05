import express from "express";
import multer from "multer";
import { requireAuth } from "../middleware/requireAuth.js";
import { aiRateLimiter } from "../middleware/rateLimiter.js";
import { validateBody } from "../middleware/validateBody.js";
import {
  cropSelectionRequestSchema,
  soilFertilizerRequestSchema,
  irrigationRequestSchema,
  marketPriceRequestSchema
} from "../../../shared/schemas/advisory.js";
import {
  createCropSelectionAdvisory,
  createSoilFertilizerAdvisory,
  createPestDiseaseAdvisory,
  createIrrigationAdvisory,
  createMarketPriceAdvisory,
  getAdvisoryById
} from "../controllers/advisory.controller.js";

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024, files: 5 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files (JPEG/PNG) are supported"), false);
    }
  }
});

router.use(requireAuth);

router.post("/crop-selection", aiRateLimiter, validateBody(cropSelectionRequestSchema), createCropSelectionAdvisory);
router.post("/soil-fertilizer", aiRateLimiter, validateBody(soilFertilizerRequestSchema), createSoilFertilizerAdvisory);
router.post("/pest-disease", aiRateLimiter, upload.array("images", 5), createPestDiseaseAdvisory);
router.post("/irrigation", aiRateLimiter, validateBody(irrigationRequestSchema), createIrrigationAdvisory);
router.post("/market-price", aiRateLimiter, validateBody(marketPriceRequestSchema), createMarketPriceAdvisory);
router.get("/:advisoryId", getAdvisoryById);

export default router;
