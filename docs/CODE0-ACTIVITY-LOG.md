# Code0 Development Activity Log

The Frigga Cloud assessment requires 3 to 5 development activities using the Code0 VS Code extension. Run these activities in your own VS Code session. This file is a record template and does not claim that the activities have already been performed.

## Activity 1: Understand the project architecture

Suggested Code0 prompt:

> Review the FoodLink-MERN repository. Explain the React frontend, Express API, MongoDB models, authentication flow and donation lifecycle. Identify the main files involved when a donor publishes a donation and when an NGO accepts one. Do not change any files.

Record:

- Date performed:
- Files inspected:
- Useful findings from Code0:
- What I checked independently:
- Final outcome:
- Evidence screenshot filename:

## Activity 2: Review registration and authentication security

Suggested Code0 prompt:

> Review the NGO registration and login flow in the backend. Check password hashing, token creation, token verification, input validation, rate limiting and API responses. List security risks and recommend focused changes. Do not change files until I approve the plan.

Record:

- Date performed:
- Code0 findings:
- Changes accepted:
- Changes rejected and reason:
- Tests run:
- Final outcome:
- Evidence screenshot filename:

## Activity 3: Review the atomic donation claim flow

Suggested Code0 prompt:

> Inspect the donation claim controller and Mongoose donation model. Explain how the conditional findOneAndUpdate prevents two NGOs from claiming the same AVAILABLE donation. Identify race conditions or authorization gaps. Suggest test cases for simultaneous claims and ownership checks.

Record:

- Date performed:
- Code0 explanation:
- Independent verification performed:
- Changes made:
- Test results:
- Final outcome:
- Evidence screenshot filename:

## Activity 4: Improve React form and API error handling

Suggested Code0 prompt:

> Review the Donate and NGO registration React forms. Check required fields, browser validation, loading states, duplicate submissions, API error display and accessibility labels. Suggest small improvements that keep the current design and API contract.

Record:

- Date performed:
- Components reviewed:
- Code0 suggestions:
- Changes made:
- Browser checks performed:
- Final outcome:
- Evidence screenshot filename:

## Activity 5: Extend automated tests

Suggested Code0 prompt:

> Review the existing Node.js unit tests. Identify missing boundary cases for registration, login, donation validation, date validation, search escaping and donation status rules. Propose additional node:test cases. Explain the expected result for each test before editing files.

Record:

- Date performed:
- New cases proposed:
- Tests added:
- Tests executed:
- Defects found and fixed:
- Final outcome:
- Evidence screenshot filename:

## Evidence rules

- Keep a screenshot of each Code0 interaction.
- Record the actual prompt and the response summary.
- Identify which code changes you accepted.
- Run tests after code changes.
- Explain one suggestion that you did not accept and why, if applicable.
- Never claim that Code0 wrote, tested or fixed code unless the activity occurred and you verified the result.



## Activity 1: FoodLink Architecture Analysis

**Date:** 19 December 2026

**Tool:** CodeZero (GitHub Copilot CLI)

**Objective:**
To understand the existing MERN application architecture before making any code changes.

**Prompt Used:**
Asked CodeZero to analyze the frontend, backend, MongoDB models, authentication, donation workflow, validation, error handling, and security.

**Files Analyzed:**
- client/src/
- server/src/
- package.json
- server/package.json

**What CodeZero Helped With:**
- Understood React frontend architecture.
- Identified Express routes and controllers.
- Understood MongoDB models and relationships.
- Learned NGO authentication using bcrypt and JWT.
- Understood the donation lifecycle.
- Identified existing security measures and limitations.

**Independent Verification:**
Reviewed the identified project files and compared the explanation with the existing implementation. Further detailed verification is ongoing.

**Code Changes:** None. Analysis only.

**Outcome:**
Understood the overall FoodLink MERN architecture and identified areas for future improvement.

**Evidence:**
- screenshots/code0-activity-1-prompt1.png
- screenshots/code0-activity-1-prompt2.png
- screenshots/code0-activity-1-prompt3.png
- screenshots/code0-activity-1-analysis-1.png
- screenshots/code0-activity-1-analysis-2.png
- screenshots/code0-activity-1-analysis-3.png
- screenshots/code0-activity-1-analysis-4.png
- screenshots/code0-activity-1-analysis-5.png
- screenshots/code0-activity-1-analysis-6.png
- screenshots/code0-activity-1-analysis-7.png
- screenshots/code0-activity-1-analysis-8.png
- screenshots/code0-activity-1-analysis-9.png
- screenshots/code0-activity-1-analysis-10.png






## Activity 2: Security Review

**Date:** 20 December 2026

**Tool:** CodeZero Security Reviewer

**Objective:**
To identify potential security vulnerabilities in the existing FoodLink MERN application.

**Areas Reviewed:**
- JWT authentication and token storage.
- Password hashing and storage.
- NGO authorization.
- Donation claim ownership.
- Input validation.
- CORS, Helmet and rate limiting.
- Sensitive information exposure.

**Key Findings:**
1. Public API exposes exact pickup addresses and donor names.
2. NGO accounts do not have identity verification.
3. Public donation submissions lack rate limiting.
4. JWT is stored in browser localStorage.
5. JWT secret entropy is not verified.

**Existing Security Controls Verified:**
- bcrypt password hashing.
- JWT authentication.
- NGO role authorization.
- Atomic donation claiming.
- Server-side validation.
- Helmet and CORS configuration.

**Independent Verification:**
Reviewed the reported source file locations and security observations. Further verification of proposed fixes is pending.

**Code Changes:** None. Read-only security review.

**Outcome:**
Identified security improvement opportunities without modifying the application.

**Evidence:**
- screenshots/code0-activity-2-prompt1.png
- screenshots/code0-activity-2-prompt2.png
- screenshots/code0-activity-2-security-review-1.png
- screenshots/code0-activity-2-security-review-2.png





## Activity 3: React Forms and Validation Review

**Date:** 20 December 2026

**Tool:** CodeZero

**Objective:**
To review frontend forms and compare their validation with backend validation.

**Forms Reviewed:**
- NGO Registration – Register.jsx
- NGO Login – Login.jsx
- Food Donation – Donate.jsx

**Key Findings:**
1. Frontend phone validation is missing in NGO registration.
2. Login password maximum length is not checked on the frontend.
3. Food name length validation is missing.
4. Expiry date versus pickup date validation is missing on the frontend.
5. Explicit duplicate submission protection can be improved.

**What CodeZero Helped With:**
- Compared frontend and backend validations.
- Identified missing input constraints.
- Reviewed Axios error handling.
- Examined loading and submission states.

**Independent Verification:**
Reviewed the identified React components, AuthContext, Axios client and backend validation functions.

**Code Changes:** None. Read-only review.

**Outcome:**
Identified frontend usability and validation improvements while confirming that backend validation remains in place.

**Evidence:**
- screenshots/code0-activity-3-prompt1.png
- screenshots/code0-activity-3-prompt2.png
- screenshots/code0-activity-3-review-1.png
- screenshots/code0-activity-3-review-2.png
- screenshots/code0-activity-3-review-3.png
- screenshots/code0-activity-3-review-4.png
