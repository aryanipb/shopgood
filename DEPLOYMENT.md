# ShopGood Deployment Runbook

## Architecture

ShopGood uses a 3-tier client-server layout:

- Frontend server: React/Vite app from `apps/web`
- Backend server: Node.js/Express REST API from `apps/api`
- Database server: MongoDB

## Recommended zero-cost hosting

- Frontend: Vercel or Netlify free tier
- Backend: Render free tier
- Database: MongoDB Atlas free tier

## Environment variables

Backend:

```bash
PORT=4000
MONGODB_URI=<your-mongodb-uri>
CLIENT_ORIGIN=<your-frontend-url>
JWT_SECRET=<long-random-secret>
```

Frontend:

```bash
VITE_API_BASE_URL=<your-backend-url>/api
```

## Local production-like run

```bash
cd /home/aryan/work/projects/shopgood
nix develop
npm install
npm --workspace apps/api run seed
npm run build:api
npm run build:web
npm run dev:api
npm run dev:web
```

## Backend deployment

1. Create a Render web service rooted at `apps/api`.
2. Build command:

```bash
npm install
```

3. Start command:

```bash
npm start
```

4. Set backend environment variables.
5. Run the seed command once against the target MongoDB instance:

```bash
npm run seed
```

## Frontend deployment

1. Create a Vercel or Netlify project rooted at `apps/web`.
2. Build command:

```bash
npm install
npm run build
```

3. Publish directory:

```bash
dist
```

4. Ensure the frontend can reach the deployed backend URL.
5. Configure `VITE_API_BASE_URL` in the frontend hosting provider.

## MongoDB deployment

1. Create a MongoDB Atlas free cluster.
2. Create a database user.
3. Allow network access from your hosting provider or temporarily from all IPs for testing.
4. Copy the connection string into `MONGODB_URI`.

## Release checklist

- `npm run build:api`
- `npm run build:web`
- `npm run test:api`
- backend env vars configured
- frontend points to deployed backend
- MongoDB seeded
- demo customer login verified
- demo admin login verified

## Current operational caveats

- Commerce persistence is mixed-mode: MongoDB-backed where connected, fallback in-memory where not.
- No real payment processor is integrated; checkout is still simulated.
