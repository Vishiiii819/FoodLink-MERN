# FoodLink Demo Script

Suggested video length: 3 to 5 minutes.

## Before recording

- Start MongoDB.
- Start the frontend and backend.
- Register two test NGO accounts.
- Add sample donations or publish one through the donor form.
- Keep the test accounts and sample contact information fictional.
- Close terminals that show secrets or environment values.

## Demo flow

### 1. Home page

Show the FoodLink purpose, the donor call to action and the available donation cards.

Suggested narration: FoodLink connects people and businesses with surplus food to registered NGOs that can collect it.

### 2. Publish a donation

Open Donate food. Enter a sample donor name, email, phone, food category, quantity and pickup details. Submit the form and show the confirmation.

Suggested narration: Donors can publish a food listing without creating an account. The backend validates the fields and saves the listing in MongoDB.

### 3. NGO registration and login

Register an NGO with fictional details. Show the dashboard after registration. Sign out and sign in again.

Suggested narration: NGO accounts use bcrypt password hashing and JWT-based authentication.

### 4. Donation search and acceptance

Search by food or location. Filter by category. Accept one donation.

Suggested narration: The backend changes the donation from AVAILABLE to CLAIMED with an atomic conditional update. This prevents two NGOs from accepting the same donation.

### 5. Pickup history

Open My pickups. Show the accepted donation and mark it completed.

Suggested narration: The NGO can track active and completed pickups. The API checks ownership before changing the donation status.

### 6. Technical evidence

Show the project structure, API documentation, test command and Code0 activity log. Run `npm test` and show the actual result.

## Screenshots to capture

- Home page.
- Donate Food form.
- NGO registration form.
- NGO dashboard with sample donations.
- Pickup history with an accepted or completed donation.
- Test output.
- Code0 interaction evidence.
