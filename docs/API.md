# REST API Reference

Base URL for local development: `http://localhost:8080/api`

All request and response bodies use JSON. NGO endpoints require this header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Response format

Successful response:

```json
{
  "success": true,
  "data": {}
}
```

Error response:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The supplied data is invalid."
  }
}
```

## Health

### GET `/health`

Public endpoint for service checks.

Example response:

```json
{
  "success": true,
  "data": {
    "status": "ok",
    "service": "FoodLink API",
    "timestamp": "2026-12-19T10:00:00.000Z"
  }
}
```

## Authentication

### POST `/auth/register`

Creates an NGO account and returns a JWT.

Request:

```json
{
  "organizationName": "Helping Hands Trust",
  "contactName": "Aarav Shah",
  "email": "team@example.org",
  "phone": "+919876543210",
  "address": "Baner, Pune, Maharashtra",
  "password": "StrongPass123"
}
```

Response data contains `user` and `token`. The password is hashed before it is stored. The password hash is not included in the response.

### POST `/auth/login`

Request:

```json
{
  "email": "team@example.org",
  "password": "StrongPass123"
}
```

Returns the public user profile and a signed token when the credentials are valid. Invalid credentials return `401 INVALID_CREDENTIALS`.

### GET `/auth/me`

Requires NGO authentication. Returns the current public user profile.

## Donations

### POST `/donations`

Public endpoint. Creates an available food donation.

Request:

```json
{
  "donorName": "Green Leaf Restaurant",
  "donorEmail": "donor@example.org",
  "donorPhone": "+919876543210",
  "foodName": "Fresh vegetable meal boxes",
  "category": "Prepared Meals",
  "quantity": 25,
  "unit": "meals",
  "servings": 25,
  "pickupAddress": "Deccan Gymkhana, Pune, Maharashtra",
  "pickupDate": "2026-12-22",
  "pickupTime": "18:00",
  "expiryDate": "2026-12-22",
  "notes": "Packed in food-safe containers."
}
```

Returns `201 Created` and the saved donation.

### GET `/donations`

Public endpoint. Returns donations with `AVAILABLE` status. Donor email and phone are excluded.

Optional query parameters:

| Parameter | Description |
|---|---|
| `page` | Page number, default 1 |
| `limit` | Page size, default 12, maximum 50 |
| `category` | Exact food category |
| `search` | Search food name, category or pickup address |

Example: `/donations?page=1&limit=12&category=Bakery&search=Pune`

### GET `/donations/mine`

Requires NGO authentication. Returns donations claimed by the signed-in NGO. Optional `status` accepts `CLAIMED` or `COMPLETED`.

### GET `/donations/stats`

Requires NGO authentication. Returns counts for available donations, the current NGO's claimed donations, the current NGO's completed donations and all donation records.

### PATCH `/donations/:id/claim`

Requires NGO authentication. Atomically claims a donation if its status is `AVAILABLE`. Returns `409 DONATION_UNAVAILABLE` when another NGO has already claimed it.

### PATCH `/donations/:id/complete`

Requires NGO authentication. Marks a donation as `COMPLETED` when it is claimed by the current NGO.

### PATCH `/donations/:id/release`

Requires NGO authentication. Returns a donation to `AVAILABLE` when it is claimed by the current NGO.

## Status codes

| Status | Meaning |
|---|---|
| 200 | Request completed |
| 201 | Record created |
| 400 | Invalid input or identifier |
| 401 | Authentication required or invalid credentials |
| 403 | User is not allowed to perform the action |
| 404 | Route, user or donation not found |
| 409 | Duplicate account or invalid donation state |
| 429 | Authentication rate limit reached |
| 500 | Unexpected server error |

## Common error codes

- `VALIDATION_ERROR`
- `UNAUTHORIZED`
- `INVALID_TOKEN`
- `FORBIDDEN`
- `INVALID_CREDENTIALS`
- `EMAIL_EXISTS`
- `DONATION_NOT_FOUND`
- `DONATION_UNAVAILABLE`
- `INVALID_STATUS`
- `INVALID_ID`
- `RATE_LIMITED`
- `INTERNAL_ERROR`
