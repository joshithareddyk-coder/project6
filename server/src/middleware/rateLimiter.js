import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

dotenv.config();

const maxRequests = parseInt(process.env.AI_RATE_LIMIT_PER_MINUTE || "10", 10);

export const aiRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: maxRequests,
  keyGenerator: (req) => req.user?.id || req.ip,
  handler: (req, res) => {
    res.status(429).json({
      error: {
        code: "RATE_LIMIT_EXCEEDED",
        message: `Too many AI advisory requests. Please wait a minute before sending another request (Limit: ${maxRequests} req/min).`
      }
    });
  },
  standardHeaders: true,
  legacyHeaders: false,
});
