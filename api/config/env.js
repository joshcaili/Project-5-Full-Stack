import process from 'node:process';

function required(name) {
  const value = process.env[name];
  if (!value || !value.trim()) {
    throw new Error('Missing environment variable ' + name);
  }
  return value.trim();
}

function list(name) {
  return required(name)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export const config = Object.freeze({
  supabaseUrl: required('SUPABASE_URL'),
  supabaseSecretKey: required('SUPABASE_SECRET_KEY'),
  supabasePublishableKey: required('SUPABASE_PUBLISHABLE_KEY'),
  corsOrigins: list('CORS_ORIGINS'),
  port: Number(process.env.PORT ?? 3000),
});
