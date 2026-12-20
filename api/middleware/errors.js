export function notFound(req, res) {
  res.status(404).json({ error: 'Route not found.' });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  if (err.code === '23505') {
    return res.status(409).json({ error: 'Already in your list.' });
  }
  if (err.status === 413) {
    return res.status(413).json({ error: 'Request body too large.' });
  }
  if (err.status === 400) {
    return res.status(400).json({ error: 'Send a valid JSON object.' });
  }
  console.error('Error:', err.message);
  res.status(500).json({ error: 'Something went wrong.' });
}
