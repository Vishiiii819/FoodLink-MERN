# Testing and Debugging Guide

## 1. Automated unit tests

Run from the project root:

```bash
npm test
```

The backend test suite uses `node:test` and `node:assert`. It does not require a running MongoDB instance.

Current test coverage:

| Area | Test cases |
|---|---:|
| NGO registration validation | 2 |
| Login validation | 2 |
| Donation validation | 6 |
| Date validation | 1 |
| Search input escaping | 1 |
| Donation status rules | 3 |
| Total | 15 |

Expected result: 15 tests pass.

## 2. Production build check

Install all dependencies first, then run:

```bash
npm run build
```

Vite should create the production frontend build in `client/dist`.

## 3. Manual API workflow tests

Run MongoDB and the backend before testing. Import `FoodLink-API.postman_collection.json` from the `docs` folder into Postman. Set the base URL if required. The collection stores the token and donation ID after successful requests and sets a future pickup date before creating a sample donation. Use a unique email address when you register a new NGO. You can also use another HTTP client.

### Test A: Health endpoint

- Method: GET
- URL: `http://localhost:8080/api/health`
- Expected: HTTP 200 and `success: true`.

### Test B: Register an NGO

- Method: POST
- URL: `http://localhost:8080/api/auth/register`
- Send valid organization details.
- Expected: HTTP 201, user profile and token.
- Verify: the database stores `passwordHash`, not the original password.

### Test C: Reject invalid registration

- Send a short password or invalid email.
- Expected: HTTP 400 with `VALIDATION_ERROR`.

### Test D: Sign in

- Method: POST
- URL: `http://localhost:8080/api/auth/login`
- Send the registered email and password.
- Expected: HTTP 200 and a token.

### Test E: Reject invalid login

- Send a wrong password.
- Expected: HTTP 401 with `INVALID_CREDENTIALS`.

### Test F: Create a donation

- Method: POST
- URL: `http://localhost:8080/api/donations`
- Send a valid donation body from `docs/API.md`.
- Expected: HTTP 201 and status `AVAILABLE`.

### Test G: Reject invalid donation

- Send quantity 0, invalid category or invalid date.
- Expected: HTTP 400 with `VALIDATION_ERROR`.

### Test H: Public donation list hides contact data

- Method: GET
- URL: `http://localhost:8080/api/donations`
- Expected: HTTP 200 and available donations.
- Verify: `donorEmail` and `donorPhone` are absent from each listing.

### Test I: Protect NGO routes

- Request `GET /api/donations/stats` without a token.
- Expected: HTTP 401.

### Test J: Accept a donation

- Add `Authorization: Bearer YOUR_JWT_TOKEN`.
- Send `PATCH /api/donations/DONATION_ID/claim`.
- Expected: HTTP 200 and status `CLAIMED`.
- Verify: `claimedBy` points to the signed-in NGO.

### Test K: Prevent a second claim

- Sign in as a second NGO.
- Try to claim the same donation.
- Expected: HTTP 409 with `DONATION_UNAVAILABLE`.

### Test L: Complete a pickup

- As the NGO that claimed the donation, send `PATCH /api/donations/DONATION_ID/complete`.
- Expected: HTTP 200 and status `COMPLETED`.

### Test M: Reject another NGO's completion request

- Sign in as another NGO and attempt to complete the donation.
- Expected: HTTP 404 because the donation is not in that NGO's account.

### Test N: Release a claimed donation

- Create and claim another donation.
- Send `PATCH /api/donations/DONATION_ID/release` as the claiming NGO.
- Expected: HTTP 200 and status `AVAILABLE`.

## 4. Browser workflow tests

- Open the home page on desktop and mobile widths.
- Submit a valid donation through the form.
- Submit an invalid email and check browser/server validation.
- Register an NGO account.
- Sign out and sign in again.
- Open the NGO dashboard.
- Search for a food name and filter by category.
- Accept a donation.
- Open pickup history and complete the pickup.
- Refresh the browser and confirm the account session is restored while the token remains valid.
- Sign out and confirm protected pages return to the login page.

## 5. Debugging checklist

| Symptom | Check |
|---|---|
| API does not start | Confirm `server/.env`, `JWT_SECRET` and `MONGODB_URI` or `MONGO_URL` |
| MongoDB connection fails | Confirm MongoDB is running and the URI is correct |
| Frontend cannot call API | Confirm backend port and `VITE_API_URL` |
| CORS error | Confirm `CLIENT_ORIGIN` matches the frontend URL |
| Login returns 401 | Confirm email and password; inspect account record |
| NGO route returns 401 | Confirm the Bearer token is attached |
| Donation does not appear | Confirm status is AVAILABLE and request succeeded |
| Claim returns 409 | The donation may already be claimed |
| Email is not sent | Confirm SMTP values and provider app password |

## 6. Test evidence to capture

Before submission, capture:

- Terminal output from `npm test`.
- Successful frontend production build output.
- Postman response for NGO registration and login.
- Postman response for donation creation.
- Postman response for a successful claim.
- Postman response for a rejected duplicate claim.
- MongoDB record showing the final donation status.
- Browser screenshots of the home page, donor form and NGO dashboard.

Record the date, test environment, result and any defect found. Do not record a test as passed until you have run it.
