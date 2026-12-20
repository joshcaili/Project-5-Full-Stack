import { supabase, clientForReader } from '../data/supabase.js';

export async function requireAuth(req, res, next) {
  const header = req.headers.authorization ?? '';
  const token = header.startsWith('Bearer ')
    ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Log in first' });
  }

  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    return res.status(401)
      .json({ error: 'Invalid or expired token' });
  }

  req.user = data.user;
  req.db = clientForReader(token);
  next();
}
