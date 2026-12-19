export const statuses = ['Reading', 'Completed', 'Plan to read'];

export function validateManga(req, res, next) {
  let body = req.body;

  if (body === null || body === undefined) {
    body = {};
  }

  const title = body.title;
  const author = body.author;
  const status = body.status;
  const mal_id = body.mal_id;
  const patch = req.method === 'PATCH';

  if (patch && title === undefined && author === undefined && status === undefined) {
    return res.status(400).json({ error: 'Send at least one manga field.' });
  }

  if ((!patch || title !== undefined) && (typeof title !== 'string' || !title.trim())) {
    return res.status(400).json({ error: 'A valid title is required.' });
  }

  if (author !== undefined && typeof author !== 'string') {
    return res.status(400).json({ error: 'Author must be a string.' });
  }

  if ((!patch || status !== undefined) && !statuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid manga status.' });
  }

  if (req.method === 'POST' && mal_id !== undefined) {
    if (!Number.isInteger(mal_id) || mal_id < 1) {
      return res.status(400).json({ error: 'Catalog id must be a positive integer.' });
    }
  }

  next();
}

export function checkId(req, res, next) {
  const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;

  if (!uuid.test(req.params.id)) {
    return res.status(400).json({ error: 'Use a UUID for the manga id.' });
  }

  next();
}
