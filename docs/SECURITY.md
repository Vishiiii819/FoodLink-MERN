# Security Notes

## Controls in this version

### Password storage

The backend hashes passwords with bcryptjs using 12 salt rounds. The database stores `passwordHash`. The model excludes this field from normal queries. Login selects the hash only for credential comparison.

### Authentication

The API issues a signed JWT after successful registration or login. Protected routes verify the token and use its subject as the NGO account identifier. The token expiry is configurable through `JWT_EXPIRES_IN`.

### Authorization

NGO operations require an authenticated user with the NGO role. Completion and release operations also check that the donation belongs to the current NGO.

### Donation privacy

The public donation list excludes donor email and phone. A successful claim response includes the donor details for the NGO that accepted the donation.

### Concurrent claims

The claim operation updates a donation only when its current status is AVAILABLE. This conditional database update prevents a second successful claim for the same record.

### Request controls

- Helmet sets common security headers.
- CORS restricts browser origins to `CLIENT_ORIGIN`.
- Authentication routes have a rate limit.
- JSON request bodies have a 1 MB limit.
- Server-side validation checks input independently of React form validation.
- Mongoose schema constraints provide a second validation layer.

## Production improvements

- Store access tokens in secure, HTTP-only, same-site cookies or use a short-lived access token with a secure refresh-token flow.
- Add email verification and NGO identity verification.
- Add account lockout or stronger abuse monitoring.
- Add audit logs for account and donation changes.
- Add centralized structured logging and error monitoring.
- Add CSRF protection if cookie-based authentication is introduced.
- Add content security policy tuning for the final hosting environment.
- Add automated API integration tests against a test database.
- Review privacy, retention and deletion requirements before handling real donor data.
- Add authorization tests for every protected operation.

## Deployment rules

- Do not commit `.env` files.
- Use a unique production JWT secret.
- Restrict MongoDB network access.
- Use HTTPS in production.
- Set `CLIENT_ORIGIN` to the deployed frontend domain.
- Use SMTP credentials from a secure secret store.
- Never email passwords or password hashes.
