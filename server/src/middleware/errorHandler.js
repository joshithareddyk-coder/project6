export function errorHandler(err, req, res, next) {
  console.error("Unhandled Server Error:", err);
  
  const statusCode = err.statusCode || 500;
  const errorCode = err.code || "INTERNAL_SERVER_ERROR";
  const message = process.env.NODE_ENV === "production"
    ? "An unexpected error occurred. Please try again later."
    : err.message || "Internal server error";

  res.status(statusCode).json({
    error: {
      code: errorCode,
      message: message
    }
  });
}
