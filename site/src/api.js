import { supabase } from './supabase.js';

const raw = import.meta.env.VITE_API_URL;
export const API_URL = raw ? raw.trim().replace(/\/+$/, '') : null;

async function request(path, options = {}) {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  const headers = { ...options.headers };
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`,
      { ...options, headers });
  } catch {
    const error = new Error('Could not reach the API');
    error.kind = 'unreachable';
    throw error;
  }
  return response;
}

export { request };
