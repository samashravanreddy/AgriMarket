# AgriMarket – UI refresh

## What's changed
- Added a responsive application navigation for Market Dashboard, Crop Recommendation, and Crop Calendar.
- Added desktop navigation and mobile bottom navigation.
- Refreshed the overall green/white visual system, spacing, cards, buttons, forms, and tables.
- Kept the existing market-price and weather API services and existing crop recommendation logic.
- Moved the Crop Calendar into its own navigation page.
- Added an English/Telugu switch to the Crop Calendar.
- Added a safe `backend/.env.example` template.

## Run locally

### Backend
```bash
cd backend
npm install
```
Create `backend/.env` using `.env.example` as a guide and add your own data.gov.in API key. Then run:
```bash
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

The frontend market and weather services currently use `http://localhost:5000/api`, so run the backend on port 5000 while developing locally.

## Important
- `node_modules` and `.env` are intentionally excluded from this archive.
- Do not commit `.env` or share API keys / database credentials.
- Crop suitability points and crop-calendar dates are preliminary guidance, not validated agronomic advice. Confirm district/season-specific recommendations with Telangana agricultural extension advisories before relying on them.

## Telugu district names

Telangana district names now have a shared English/Telugu display mapping in
`frontend/src/data/telanganaDistricts.js`. The dropdown labels and district
names shown in market records, comparison results, paddy reference prices,
and weather location use Telugu when Telugu is selected.

Important: dropdown option values remain English district names so the
existing Government mandi API and Open-Meteo weather requests continue to
receive English values. Do not replace option `value` with the Telugu label.


## Deployment
See `DEPLOYMENT.md` for the Vercel (frontend) + Render (backend) deployment steps.
