import express from 'express';
import { requireAuth } from './middleware/requireAuth.js';
import cors from 'cors';
import { config } from './config/env.js';
import { supabase } from './data/supabase.js';
import { checkId, statuses, validateManga } from './middleware/validation.js';
import { logger } from './middleware/logger.js';
import { notFound, errorHandler } from './middleware/errors.js';

const app = express();

app.use(logger);
app.use(cors({ origin: config.corsOrigins }));

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.use('/api/manga', requireAuth);
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ name: 'Mangalist API' });
});

app.get('/api/manga', async (req, res) => {
  const status = req.query.status;

  if (status !== undefined && !statuses.includes(status)) {
    return res.status(400).json({ error: 'Use Reading, Completed or Plan to read.' });
  }

  let query = supabase
    .from('manga')
    .select('*')
    .eq('user_id', req.user.id)
    .order('created_at')
    .order('id');

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error } = await query;
  if (error) {
    throw error;
  }

  res.json(data);
});

app.get('/api/manga/:id', checkId, async (req, res) => {
  const { data, error } = await supabase
    .from('manga')
    .select('*')
    .eq('id', req.params.id)
    .eq('user_id', req.user.id);

  if (error) {
    throw error;
  }
//how many records supabase returned
  if (data.length === 0) {
    return res.status(404).json({
      error: 'Manga not found.'
    });
  }

  res.json(data[0]);
});

app.post('/api/manga', validateManga, async (req, res) => {
  const body = req.body;
  const title = body.title;
  const author = body.author || '';
  const status = body.status;
  const mal_id = body.mal_id;

  // Insert the manga and return the saved row, including its new ID.
  const { data, error } = await supabase
    .from('manga')
    .insert({
      title: title.trim(),
      author: author.trim(),
      status: status,
      user_id: req.user.id,
      mal_id: mal_id
    })
    .select();

  if (error) {
    throw error;
  }

  res.status(201).json(data[0]);
});

app.patch('/api/manga/:id', checkId, validateManga, async (req, res) => {
  const body = req.body;
  const title = body.title;
  const author = body.author;
  const status = body.status;
  const changes = {};

  if (title !== undefined) {
    changes.title = title.trim();
  }

  if (author !== undefined) {
    changes.author = author.trim();
  }

  if (status !== undefined) {
    changes.status = status;
  }

  const { data, error } = await supabase
    .from('manga')
    .update(changes)
    .eq('id', req.params.id)
    .eq('user_id', req.user.id)
    .select();

  if (error) {
    throw error;
  }

  if (data.length === 0) {
    return res.status(404).json({
      error: 'Manga not found.'
    });
  }

  res.json(data[0]);
});

app.delete('/api/manga/:id', checkId, async (req, res) => {
  const { data, error } = await supabase
    .from('manga')
    .delete()
    .eq('id', req.params.id)
    .eq('user_id', req.user.id)
    .select();

  if (error) {
    throw error;
  }

  if (data.length === 0) {
    return res.status(404).json({
      error: 'Manga not found.'
    });
  }

  res.status(204).end();
});

app.use(notFound);
app.use(errorHandler);

app.listen(config.port, (error) => {
  if (error) throw error;
  console.log('Server started on port ' + config.port);
});
