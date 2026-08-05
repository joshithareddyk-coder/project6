import express from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { listNotifications, markNotificationRead } from "../controllers/notifications.controller.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", listNotifications);
router.patch("/:id/read", markNotificationRead);

export default router;
