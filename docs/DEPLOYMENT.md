# Deployment Guide

This guide describes a deployment path. Complete and verify the local application before deployment.

## Suggested hosting layout

- MongoDB Atlas for the database.
- Render, Railway or another Node.js host for the Express API.
- Vercel, Netlify or another static host for the Vite frontend.

## Backend environment

Set these variables in the backend hosting dashboard:

- `NODE_ENV=production`
- `PORT` supplied by the hosting provider when required
- `MONGODB_URI` from MongoDB Atlas
- `JWT_SECRET` as a unique random secret with at least 32 characters
- `JWT_EXPIRES_IN=1d` or a shorter production expiry
- `CLIENT_ORIGIN` as the exact deployed frontend origin
- SMTP values only when email notifications are enabled

Do not copy local `.env` values into a public file or repository.

## Frontend environment

Set:

```env
VITE_API_URL=https://YOUR_BACKEND_DOMAIN/api
```

Build the frontend with:

```bash
npm run build
```

Deploy the contents generated in `client/dist` using the host's Vite or static-site instructions.

## Backend start command

From the server workspace:

```bash
npm start --workspace server
```

The backend must connect to MongoDB before it starts listening for requests.

## Post-deployment checks

1. Open the backend `/api/health` endpoint.
2. Confirm the frontend can call the backend.
3. Register a test NGO account.
4. Publish a test donation.
5. Accept the donation from the NGO dashboard.
6. Confirm public listings hide donor contact information.
7. Confirm a second NGO cannot claim the same donation.
8. Complete the pickup.
9. Check backend logs for errors.
10. Remove test records or use a separate staging database before sharing the live URL.

## Deployment notes

- Configure frontend and backend domains in CORS.
- Use a separate database for development and production.
- Keep SMTP credentials in the hosting provider's secret settings.
- Add health checks and uptime monitoring.
- Verify the host's filesystem and build settings before deployment.
