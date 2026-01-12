export function errorHandler(err, req, res, next) {
  console.error("Error middleware:", err);
  res.status(400).json({ error: err.message });
}
