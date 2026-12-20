# Software Requirements Specification

## 1. Purpose

FoodLink connects people and businesses with surplus food to registered NGOs that can collect and distribute it. The system provides a public donation listing workflow and a protected NGO workspace.

## 2. Scope

The current version supports food donation listings, NGO registration and login, donation search, donation acceptance, pickup completion, NGO history and dashboard statistics.

The system does not process financial donations, verify NGO legal status, certify food safety or provide route optimization.

## 3. User roles

### Donor

A donor may be an individual, restaurant, bakery, grocery shop or other food provider. A donor can publish a food listing without an account.

### NGO user

An NGO user registers an organization account. The user can sign in, view available listings, accept a listing, view donor contact information after acceptance, complete a pickup and view the organization's pickup history.

### Administrator

An administrator role is outside the current release scope. Account verification and moderation require a later release.

## 4. Functional requirements

| ID | Requirement | Acceptance condition |
|---|---|---|
| FR-01 | Publish a donation | A valid donation is saved and receives an identifier |
| FR-02 | Validate donation data | Invalid email, phone, category, quantity, date or address is rejected |
| FR-03 | List available donations | Public listing shows only records with AVAILABLE status |
| FR-04 | Protect donor contact data | Public listing excludes donor email and phone |
| FR-05 | Register an NGO | A valid NGO account is created with a hashed password |
| FR-06 | Sign in an NGO | Valid credentials return a signed JWT and public user profile |
| FR-07 | Protect NGO operations | Missing or invalid tokens receive an authentication error |
| FR-08 | Accept a donation | One NGO can change an AVAILABLE listing to CLAIMED |
| FR-09 | Prevent duplicate claims | Concurrent claim requests cannot both claim the same listing |
| FR-10 | Complete a pickup | The claiming NGO can mark its CLAIMED donation as COMPLETED |
| FR-11 | Release a pickup | The claiming NGO can return a CLAIMED donation to AVAILABLE |
| FR-12 | View NGO history | An NGO sees only donations claimed by its account |
| FR-13 | View dashboard counts | The dashboard displays available, active, completed and total counts |
| FR-14 | Notify donor | If SMTP is configured, a claim notification is sent to the donor |

## 5. Non-functional requirements

- Maintainable code with separate routes, controllers, models, services and utilities.
- Responsive interface for desktop and mobile screens.
- JSON API responses with clear status codes and error messages.
- Password hashes must never be returned to the frontend.
- Public listing responses must not expose donor phone or email.
- API authentication must validate signed tokens.
- Donation claiming must use an atomic database operation.
- Server-side validation must run even when frontend validation exists.
- Common input and authentication errors must be handled consistently.

## 6. Main user workflows

### Donor workflow

1. Open the Donate Food page.
2. Enter donor contact information.
3. Enter food name, category, quantity and optional servings.
4. Enter pickup address, date and time.
5. Submit the form.
6. Receive a confirmation when the API saves the listing.

### NGO workflow

1. Register an NGO account.
2. Sign in with the registered email and password.
3. Open the NGO dashboard.
4. Search or filter available donations.
5. Accept a donation.
6. Contact the donor using the details available after acceptance.
7. Collect the food.
8. Mark the pickup as completed.
9. Review the pickup history.

## 7. Data validation

- Organization name: 2 to 100 characters.
- Contact name: 2 to 80 characters.
- Email: valid email format and maximum 254 characters.
- Phone: 10 to 15 digits, with an optional leading plus sign.
- Password: 8 to 72 characters.
- Food name: 2 to 100 characters.
- Category: one of the configured categories.
- Quantity: greater than 0 and at most 10,000.
- Quantity unit: kg, litres, boxes or meals.
- Servings: optional whole number from 1 to 100,000.
- Pickup address: 8 to 300 characters.
- Pickup date: valid calendar date in YYYY-MM-DD format.
- Pickup time: 24-hour HH:mm format.
- Expiry date: optional valid date and cannot precede pickup date.
- Notes: maximum 1,000 characters.

## 8. Out of scope

- Payment processing.
- NGO identity verification.
- Donor account management.
- Live maps and location-distance search.
- Push notifications and SMS.
- Admin moderation portal.
- Food safety certification.
- Multi-language interface.
