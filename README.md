# FoodLink 2.0

**Every meal matters.** FoodLink is a MERN stack application that connects surplus food donors with registered NGOs. Donors publish safe surplus food with pickup details. NGOs browse available donations, accept a suitable listing, contact the donor and record the pickup as complete.

FoodLink 2.0 is a full-stack rebuild of the existing FoodLink project. It replaces the EJS interface with React, separates the Express API into maintainable modules and adds secure NGO authentication, donation lifecycle management, input validation and automated unit tests.

## Problem statement

Restaurants, shops and individuals may have surplus food that is still safe to consume. NGOs often need a simple way to discover nearby food donations and coordinate collection. FoodLink provides a shared listing and pickup workflow so that donors and NGOs can coordinate through one application.

## Features

### Donors

- Publish a food donation without creating an account.
- Add donor contact details, food category, quantity, servings, pickup address, date and time.
- Add optional expiry information and pickup notes.
- Receive a confirmation after the listing is saved.
- Keep donor email and phone details hidden from public donation listings.

### NGOs

- Register an organization account and sign in.
- View a dashboard with available, active and completed donation counts.
- Search donations by food name or pickup location.
- Filter donations by category.
- Accept an available donation.
- View donor contact details after accepting a donation.
- Mark an accepted pickup as completed.
- View active and completed pickup history.
- View organization profile details.

### Platform

- React single-page application with responsive layouts.
- Express REST API with consistent JSON responses.
- MongoDB persistence through Mongoose.
- Password hashing with bcrypt.
- JWT-based API authentication.
- Role checks for NGO-only operations.
- Server-side validation and structured error responses.
- Rate limiting on registration and login endpoints.
- Atomic donation claiming to prevent two NGOs from accepting the same listing.
- Optional donor email notification after an NGO accepts a donation.
- Automated unit tests using Node.js built-in test runner.

## Technology stack

| Layer | Technology | Use |
|---|---|---|
| Frontend | React 18 | User interface and component rendering |
| Frontend tooling | Vite | Development server and production build |
| Routing | React Router | Page navigation and protected routes |
| HTTP client | Axios | API communication |
| Icons | Lucide React | Interface icons |
| Backend runtime | Node.js | JavaScript server runtime |
| Backend framework | Express.js | REST API and middleware |
| Database | MongoDB | Persistent application data |
| ODM | Mongoose | Schemas, validation and database queries |
| Authentication | JSON Web Token | Signed access tokens |
| Password security | bcryptjs | Password hashing |
| Email | Nodemailer | Optional SMTP notifications |
| Security middleware | Helmet, CORS, express-rate-limit | HTTP headers, origin policy and login throttling |
| Testing | node:test and assert | Automated unit tests |

## Application architecture

```text
Browser
  |
  v
React + Vite
  |  React Router, Context API, Axios
  |
  |  HTTP requests with JSON and Bearer token
  v
Node.js + Express
  |  Routes
  |  Authentication middleware
  |  Controllers
  |  Validation utilities
  |  Email service
  |
  v
Mongoose models
  |
  v
MongoDB
  Users collection
  Donations collection
```

The frontend sends requests to the Express API. Public donor actions create donation records. NGO actions include a JWT bearer token. The authentication middleware verifies the token and attaches the account identity to the request. Controllers validate input and use Mongoose to read or update records. The API returns JSON responses to React.

See [Architecture and data model](docs/ARCHITECTURE.md) for the detailed design.

## Main workflows

### Publish a donation

1. A donor opens the Donate Food page.
2. The donor enters contact, food and pickup information.
3. React sends a `POST /api/donations` request.
4. The API validates the fields and creates an `AVAILABLE` donation in MongoDB.
5. The application shows a success message.
6. The listing appears in the public donation feed and NGO dashboard.

### NGO accepts a donation

1. An NGO registers or signs in.
2. The NGO opens its dashboard and filters available donations.
3. The NGO selects Accept donation.
4. The API checks the JWT and performs an atomic update where the donation status is still `AVAILABLE`.
5. The API assigns the NGO and changes the status to `CLAIMED`.
6. If SMTP is configured, FoodLink emails the donor with the NGO contact details.
7. The accepted donation appears in the NGO pickup history.

### Complete a pickup

1. The NGO opens My Pickup History.
2. The NGO selects Mark pickup completed.
3. The API checks that the donation belongs to the signed-in NGO and is `CLAIMED`.
4. The API changes the status to `COMPLETED` and stores the completion time.

## Project structure

```text
FoodLink-MERN/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   ├── seed.js
│   │   └── server.js
│   ├── tests/
│   ├── .env.example
│   └── package.json
├── docs/
├── screenshots/
├── .github/workflows/
├── package.json
└── README.md
```

## Requirements

- Node.js 20 or later. Node.js 22 LTS is recommended.
- npm 10 or later.
- MongoDB Community Server or a MongoDB Atlas database.
- Git.
- Visual Studio Code.
- Code0 VS Code extension for the assessment activities.

## Installation and local setup

### 1. Get the project

```bash
git clone https://github.com/Vishiiii819/FoodLink-MERN.git
cd FoodLink-MERN
```

If you are working from the supplied ZIP, extract it and open the `FoodLink-MERN` folder in VS Code.

### 2. Install dependencies

Run this command from the project root:

```bash
npm install
```

### 3. Configure the backend

Copy `server/.env.example` to `server/.env` and set the values:

```env
NODE_ENV=development
PORT=8080
MONGODB_URI=mongodb://127.0.0.1:27017/foodlink_mern
JWT_SECRET=replace_this_with_a_long_random_secret_at_least_32_characters
JWT_EXPIRES_IN=1d
CLIENT_ORIGIN=http://localhost:5173
AUTH_RATE_LIMIT_WINDOW_MS=900000
AUTH_RATE_LIMIT_MAX=20
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASS=
SMTP_FROM=FoodLink <no-reply@example.com>
```

Use a long, private JWT secret. Never commit `server/.env` to GitHub. Leave SMTP_USER and SMTP_PASS empty if email notification is not required. The backend also accepts the legacy variable names MONGO_URL, EMAIL_USER and EMAIL_PASS. For Gmail, use a newly generated app password and keep it private. The exposed credentials from the previous project must be revoked before use.

### 4. Configure the frontend

The default API URL is `http://localhost:8080/api`. To use a different backend URL, copy `client/.env.example` to `client/.env` and update `VITE_API_URL`.

### 5. Start MongoDB

Start the local MongoDB service or create a MongoDB Atlas database. Confirm that the connection string in `server/.env` points to the database.

### 6. Start the application

Run from the project root:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173` and the backend runs at `http://localhost:8080`.

Check the backend at `http://localhost:8080/api/health`.

### 7. Add sample donations

In a separate terminal at the project root, run:

```bash
npm run seed
```

The seed command adds three sample donation records. It removes previous seed records that use the sample donor email addresses before adding them again.

### 8. Create an NGO account

Open `http://localhost:5173/register` and register an NGO account. Sign in to view the dashboard and accept donations.

## Available scripts

Run scripts from the project root:

| Command | Description |
|---|---|
| `npm install` | Install all workspace dependencies |
| `npm run dev` | Start the React and Express development servers |
| `npm run build` | Build the React frontend for production |
| `npm test` | Run backend unit tests |
| `npm run seed` | Add sample food donations |

## API overview

All API routes use the `/api` prefix. Successful responses use `success: true`. Error responses use `success: false` and include an error code and message.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | Check API health |
| POST | `/api/auth/register` | Public | Register an NGO |
| POST | `/api/auth/login` | Public | Sign in an NGO |
| GET | `/api/auth/me` | NGO | Get the current account |
| GET | `/api/donations` | Public | List available donations |
| POST | `/api/donations` | Public | Create a donation |
| GET | `/api/donations/mine` | NGO | List the NGO's accepted donations |
| GET | `/api/donations/stats` | NGO | Get dashboard statistics |
| PATCH | `/api/donations/:id/claim` | NGO | Accept an available donation |
| PATCH | `/api/donations/:id/complete` | NGO | Complete an accepted pickup |
| PATCH | `/api/donations/:id/release` | NGO | Return an accepted donation to the available list |

See [API documentation](docs/API.md) for request bodies, response examples and error behaviour.

## Testing

Run:

```bash
npm test
```

The backend test suite uses Node.js built-in test tools. It checks registration validation, login validation, donation validation, date handling, literal search escaping and donation status rules.

The current automated suite contains 15 unit tests. Database-backed API workflows must also be checked locally with MongoDB running. Follow [the testing guide](docs/TESTING.md) and record the results before submitting the repository.

Build the React application with:

```bash
npm run build
```

## Code0 development activities

Code0 use is a required part of the Frigga Cloud assessment. The activity log in [docs/CODE0-ACTIVITY-LOG.md](docs/CODE0-ACTIVITY-LOG.md) provides five suggested tasks, prompts and evidence fields.

Run the prompts in the installed Code0 extension during your own development session. Review the suggestions, verify the changes, run the relevant tests and record the actual results. Do not submit an activity as completed until you have performed it and captured evidence.

## Screenshots and demonstration

Capture screenshots from the running application and save them in `screenshots/` before publishing the GitHub repository. Suggested filenames are:

- `01-home.png`
- `02-donate-food.png`
- `03-ngo-register.png`
- `04-ngo-dashboard.png`
- `05-pickup-history.png`

Follow [the demo script](docs/DEMO-SCRIPT.md) to record a short walkthrough. The repository includes the screenshot folder and capture instructions. Add real application screenshots after running the project locally.

### Application Screenshots

#### Home Page
![Home Page](screenshots/01-home.png)

#### Donate Food
![Donate Food](screenshots/02-donate-food.png)

#### NGO Registration
![NGO Registration](screenshots/03-ngo-register.png)

#### NGO Dashboard
![NGO Dashboard](screenshots/04-ngo-dashboard.png)

#### Pickup History
![Pickup History](screenshots/05-pickup-history.png)

## Security notes

- Passwords are hashed with bcrypt before storage.
- Password hashes are excluded from normal user queries and API responses.
- NGO routes require a signed JWT bearer token.
- Public donation listings hide donor email and phone details.
- The donation claim operation uses an atomic conditional database update.
- Registration and login requests have rate limits.
- Helmet adds common HTTP security headers.
- CORS allows the configured frontend origin.
- API request bodies have a size limit.

See [security notes](docs/SECURITY.md) for security controls and remaining risks.

## Known limitations

- Donors can publish donations without an account. They cannot edit or withdraw a listing through the current interface.
- NGO account verification and identity-document review are not implemented.
- JWT tokens are stored in browser local storage. A production deployment should consider secure, HTTP-only cookies and a refresh-token design.
- Email notification is optional and requires SMTP configuration. A failed email does not undo a successful donation claim.
- The application does not include a live map, geocoding or automatic distance calculation.
- Food safety checks depend on the donor's information. The application does not certify food quality.
- The current automated tests cover validation and status rules. Full API and MongoDB integration tests must be completed in the local environment.
- The sample seed records use example contact details and must not be treated as real donation listings.

## Documentation index

- [Software requirements specification](docs/SRS.md)
- [Architecture and database design](docs/ARCHITECTURE.md)
- [REST API reference](docs/API.md)
- [Testing and debugging guide](docs/TESTING.md)
- [Code0 activity log](docs/CODE0-ACTIVITY-LOG.md)
- [Security notes](docs/SECURITY.md)
- [User guide](docs/USER-GUIDE.md)
- [Deployment guide](docs/DEPLOYMENT.md)
- [Interview preparation](docs/INTERVIEW-PREP.md)
- [Demo script](docs/DEMO-SCRIPT.md)
- [Submission checklist](docs/SUBMISSION-CHECKLIST.md)

## Project attribution

This version continues the FoodLink project idea and the supplied FoodLink codebase. The MERN version changes the frontend to React and restructures the backend around REST APIs, modular controllers, middleware, validation utilities and Mongoose models. Keep the original project attribution and add the names of all contributors who made changes to this version.
