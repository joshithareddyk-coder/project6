export function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const fieldErrors = result.error.errors.map(err => ({
        field: err.path.join("."),
        message: err.message
      }));
      return res.status(400).json({
        error: {
          code: "VALIDATION_ERROR",
          message: "Request payload validation failed",
          details: fieldErrors
        }
      });
    }
    req.validatedBody = result.data;
    next();
  };
}
