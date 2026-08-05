import express from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { getProfile, updateProfile } from "../controllers/profile.controller.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", getProfile);
router.patch("/", updateProfile);

export default router;
