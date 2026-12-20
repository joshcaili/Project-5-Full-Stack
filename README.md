# Mangalist — Full Stack

Mangalist is a React-based manga tracker that lets you build and manage your personal manga list. Browse and add existing entries from the MyAnimeList catalog, or use Quick Add to create custom entries for manga not listed in the catalog. Sign in to save and manage your private collection.

## Live site and API

- [Mangalist site](https://project-5-mangalist-site.vercel.app)
- [Mangalist API](https://project-5-mangalist-api.vercel.app)

## Run locally

1. Check that Node.js and npm are installed:

   ```sh
   node --version
   npm --version
   ```

2. Open a terminal in the folder containing the root `package.json` and install dependencies:

   ```sh
   npm ci
   ```

3. Create a local `.env` file beside the root `package.json`. Set these variable names for the API and site:

   **API:** `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `SUPABASE_PUBLISHABLE_KEY`, `CORS_ORIGINS`

   **Site:** `VITE_API_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`

   Keep `SUPABASE_SECRET_KEY` private. Do not use it in a `VITE_` variable or commit it.

4. Start the API in one terminal:

   ```sh
   npm run api
   ```

5. Start the site in a second terminal:

   ```sh
   npm run dev
   ```

   Open the local address printed by Vite, usually [http://localhost:5173](http://localhost:5173). Leave both terminals running while using the site.

## Database read access

Manga entries cannot be read without logging in. Each signed-in reader can read only their own saved entries.
