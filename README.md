# Project 5 — Mangalist

This repository keeps the site and API in separate folders:

- `site/` contains the Vite and React application.
- `api/` contains the Express server, Supabase connection, and API middleware.

The root `package.json` and `package-lock.json` are shared by both folders.

## Setup

Install the dependencies from the repository root:

```sh
npm ci
```

Create a `.env` file in the repository root with your Supabase project values:

```env
SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
SUPABASE_SECRET_KEY=YOUR_SUPABASE_SECRET_KEY
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Keep `SUPABASE_SECRET_KEY` private. The `VITE_` variables are included in the
site bundle, so they must contain only the URL and the publishable key. The API
and Vite both read the root `.env` file.

## Run locally

Start the API and site in separate terminals from the repository root:

```sh
npm run api
```

```sh
npm run dev
```

The API listens on port 3000 by default. Vite serves the site on port 5173 and
forwards `/api` requests to the local API.

## Checks

```sh
npm run lint
npm run build
```
