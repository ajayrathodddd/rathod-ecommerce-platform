function notFound(req, res) {
  res.status(404).json({ detail: `Not found: ${req.originalUrl}` });
}

function handleError(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error.code === 11000) {
    return res.status(400).json({ detail: "A record with that email already exists." });
  }
  if (error.name === "ValidationError") {
    return res.status(400).json({ detail: error.message });
  }
  if (error.name === "CastError" || error.name === "MulterError") {
    return res.status(400).json({ detail: error.message });
  }

  console.error(error);
  return res.status(error.status || 500).json({
    detail: error.status ? error.message : "An unexpected server error occurred.",
  });
}

function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

module.exports = { asyncHandler, handleError, notFound };
