import express from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { listHistory } from "../controllers/history.controller.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", listHistory);

export default router;
