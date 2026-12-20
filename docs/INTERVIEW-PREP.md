# FoodLink Interview Preparation

## 1. Short project introduction

FoodLink is a MERN stack food redistribution platform. It connects food donors with NGOs. A donor can publish surplus food with quantity and pickup details. Registered NGOs can browse available donations, accept one, contact the donor and mark the pickup as completed. I built the frontend with React, the backend with Node.js and Express, and stored the data in MongoDB using Mongoose.

## 2. Problem statement

Food that is safe to eat can remain unused at restaurants, shops and homes. NGOs need a simple way to find surplus food and coordinate collection. FoodLink gives donors and NGOs one place to publish and manage food pickups.

## 3. Explain the architecture

The React frontend sends JSON requests to the Express backend through Axios. Express routes call controller functions. Authentication middleware checks the JWT for protected NGO operations. Controllers validate input and use Mongoose models to read or update MongoDB documents. The backend returns a JSON response, and React updates the page.

## 4. Why MERN?

- JavaScript is used across the frontend and backend.
- React supports reusable UI components and state management.
- Express provides a clear REST API layer.
- Node.js handles asynchronous I/O.
- MongoDB stores donation records with flexible document structures.
- Mongoose provides schemas, validation and model methods.

## 5. Why use a separate frontend and backend?

React renders the user interface. Express handles data access, validation, authentication and business rules. This separation makes the frontend and API easier to test and maintain. The API can also support a future mobile application.

## 6. How does NGO authentication work?

The NGO submits an email and password. The backend finds the user and compares the submitted password with the bcrypt hash. When the credentials match, the backend signs a JWT. React stores the token and sends it in the Authorization header for protected requests. The authentication middleware verifies the token and adds the account identifier to the request.

## 7. Why hash passwords?

A password hash protects the original password if someone reads the user collection. bcrypt uses a salt and a configurable work factor. FoodLink stores the hash and compares passwords during login.

## 8. How does donation claiming prevent duplicate acceptance?

The API uses a MongoDB `findOneAndUpdate` query that matches both the donation ID and `status: AVAILABLE`. MongoDB performs the document update atomically. Once one request changes the status to CLAIMED, another request cannot match the same AVAILABLE condition. The second NGO receives a conflict response.

## 9. Why hide donor contact details from public listings?

Donor email and phone are personal contact details. The public list only needs the food name, category, quantity and pickup information. The backend returns donor contact details after an authenticated NGO claims the donation.

## 10. What is middleware in Express?

Middleware runs during the request-response cycle. FoodLink uses authentication middleware to verify tokens and error middleware to format failures. Helmet and CORS also run as middleware.

## 11. What is REST?

REST is an API design style that uses HTTP methods and resource paths. FoodLink uses POST to create donations, GET to read them and PATCH to change their status.

## 12. Why use Mongoose?

Mongoose defines schemas for users and donations. It supports required fields, enums, indexes, references and validation. It also provides model methods for MongoDB queries.

## 13. How do you validate input?

React provides basic browser validation for a better user experience. The backend runs its own validation before saving data. Mongoose schema rules provide another validation layer. Backend validation is required because API requests can bypass the browser form.

## 14. How is error handling implemented?

Controller functions use an async wrapper. Errors pass to centralized Express error middleware. The middleware maps validation, duplicate-key and invalid-ID errors to suitable HTTP status codes and returns a consistent JSON structure.

## 15. What is the purpose of an index?

An index helps MongoDB find matching records faster. FoodLink adds indexes for donation status, creation time, category and claiming NGO. Indexes use extra storage and add work to writes, so they should match common query patterns.

## 16. What tests are included?

The current automated tests check registration and login validation, donation input rules, calendar date validation, search escaping and donation status rules. The testing guide also lists manual API workflows for database operations, authentication and concurrent claims.

## 17. What are the current limitations?

Donors do not have accounts, so they cannot edit or withdraw listings. NGO identity verification is not implemented. Email is optional and depends on SMTP configuration. The current automated tests do not replace full MongoDB integration tests. JWT tokens are stored in local storage, which should be improved for a production deployment.

## 18. What would you improve next?

I would add NGO verification, donor accounts, donation edit and withdrawal workflows, map-based discovery, secure cookie authentication, audit history, API integration tests, automated deployment and monitoring.

## 19. Be ready to explain these files

| File | What to explain |
|---|---|
| `client/src/context/AuthContext.jsx` | Login state, token storage and user profile |
| `client/src/api/client.js` | Axios setup and Authorization header |
| `client/src/pages/Donate.jsx` | Donation form and API request |
| `server/src/controllers/authController.js` | Registration, bcrypt and JWT |
| `server/src/controllers/donationController.js` | Create, list, claim and complete operations |
| `server/src/middleware/auth.js` | Token verification and role check |
| `server/src/models/Donation.js` | Donation schema and indexes |
| `server/src/utils/validation.js` | Server-side input rules |
| `server/src/middleware/errorHandler.js` | Consistent API error responses |

Explain only the parts you have run, checked and understood. Update this document if you change the implementation.
