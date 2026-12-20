# User Guide

## Donor: publish food

1. Open the FoodLink home page.
2. Select Donate food.
3. Enter your name, email and phone number.
4. Enter the food name, category, quantity and unit.
5. Add servings and expiry date when known.
6. Enter the full pickup address, date and time.
7. Add storage or pickup notes when needed.
8. Select Publish food donation.
9. Read the success message.

The listing appears in the available donation feed. The public feed hides donor email and phone details.

## NGO: create an account

1. Select Join as NGO.
2. Enter the organization name and contact person.
3. Enter the organization email, phone and address.
4. Set a password with at least eight characters.
5. Confirm the password.
6. Submit the registration form.
7. The application signs in the new account and opens the dashboard.

## NGO: sign in

1. Select NGO login.
2. Enter the registered email and password.
3. Select Sign in.
4. The dashboard opens after successful authentication.

## NGO: accept a donation

1. Open NGO dashboard.
2. Search by food name or pickup location, or filter by category.
3. Review quantity, pickup date, time and address.
4. Select Accept donation.
5. The listing moves to My pickup history.
6. Open the accepted listing to view the donor contact information.
7. Contact the donor to confirm the collection.

## NGO: complete a pickup

1. Open My pickups.
2. Find the donation with Accepted status.
3. Collect the food from the donor.
4. Select Mark pickup completed.
5. The status changes to Completed.

## NGO: release a donation

The API supports releasing a claimed donation if the NGO cannot collect it. The current interface does not show a release action. An authorized API client can call `PATCH /api/donations/:id/release` with the NGO bearer token.

## Sign out

Select Sign out in the navigation. The token is removed from browser local storage and protected pages require a new login.
