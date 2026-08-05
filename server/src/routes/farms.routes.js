import express from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { validateBody } from "../middleware/validateBody.js";
import { farmSchema } from "../../../shared/schemas/farm.js";
import {
  listFarms,
  getFarm,
  createFarm,
  updateFarm,
  deleteFarm
} from "../controllers/farms.controller.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", listFarms);
router.post("/", validateBody(farmSchema), createFarm);
router.get("/:farmId", getFarm);
router.patch("/:farmId", validateBody(farmSchema.partial()), updateFarm);
router.delete("/:farmId", deleteFarm);

export default router;
