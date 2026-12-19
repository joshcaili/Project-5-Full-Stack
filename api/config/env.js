import process from 'node:process';

function required(name) {
  const value = process.env[name];
  if (!value || !value.trim()) {
    throw new Error('Missing environment variable ' + name);
  }
  return value.trim();
}

export const config = Object.freeze({
  supabaseUrl: required('SUPABASE_URL'),
  supabaseSecretKey: required('SUPABASE_SECRET_KEY'),
  port: Number(process.env.PORT ?? 3000),
});
