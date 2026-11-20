# AgriMarket deployment guide

This project is a monorepo with a Vite frontend and Express API. Recommended hosting:
- Frontend: Vercel (root directory: `frontend`)
- Backend: Render Web Service (root directory: `backend`)

## Before deploying
1. Push this project to a GitHub repository. Do not commit `.env` files, API keys, or credentials.
2. Confirm `backend/.gitignore` ignores `.env` (it does).
3. Use Node.js 22.12.0 or newer for both services.

## Deploy the backend to Render
1. In Render, create **New + → Web Service**, connect the GitHub repository.
2. Set **Root Directory** to `backend`.
3. Set **Build Command** to `npm install`.
4. Set **Start Command** to `npm start`.
5. Add environment variables in Render's Environment section:
   - `DATA_GOV_API_KEY` = your private data.gov.in API key
   - `DATA_GOV_RESOURCE_ID` = `9ef84268-d588-465a-a308-a864a43d0070`
   - `FRONTEND_URL` = your final Vercel site origin (for example `https://agrimarket.vercel.app`)
6. Deploy. Copy the generated `https://...onrender.com` URL.
7. Test `https://YOUR-BACKEND.onrender.com/health` and `https://YOUR-BACKEND.onrender.com/`.

## Deploy the frontend to Vercel
1. In Vercel, import the same GitHub repository.
2. Set **Root Directory** to `frontend` and framework preset to **Vite**.
3. Build command: `npm run build`; output directory: `dist`.
4. Add environment variable:
   - `VITE_API_URL` = `https://YOUR-BACKEND.onrender.com/api`
5. Deploy. Vite embeds this public API base URL during the build, so redeploy after changing it.
6. Copy the Vercel production origin and set it as `FRONTEND_URL` on Render, then redeploy the backend.

## Verify
- Open the frontend URL and test the market dashboard.
- Test the backend `/health` endpoint.
- Test `https://YOUR-BACKEND.onrender.com/api/markets/prices`.
- Test a district filter and the weather page.

## Notes
- The data.gov.in API key belongs only in Render's backend environment variables. Never put it in a `VITE_` variable or frontend source.
- The app currently runs in direct Government API mode; MongoDB is not required for these market and weather routes.
- Render free web services may sleep after inactivity, so the first request after a quiet period can take longer.
