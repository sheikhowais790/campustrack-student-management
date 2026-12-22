export function notFoundHandler(req, res) {
  res.status(404).json({ error: 'Route not found', path: req.originalUrl });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  const status = error.status || (error.code === 'P2002' || error.code === 'P2003' ? 409 : error.code === 'P2025' ? 404 : 500);
  let message = error.message || 'Internal server error';
  if (error.code === 'P2002') message = 'A record with this unique value already exists.';
  if (error.code === 'P2003') message = 'The operation conflicts with a related record.';
  if (error.code === 'P2025') message = 'The requested record was not found.';
  if (status >= 500) console.error(error);
  res.status(status).json({ error: message, ...(error.details ? { details: error.details } : {}) });
}
