# Architecture and Database Design

## 1. High-level architecture

```mermaid
flowchart TD
    Donor[Food donor] --> React[React application]
    NGO[NGO user] --> React
    React -->|HTTPS JSON requests| Express[Express REST API]
    Express --> Auth[JWT authentication middleware]
    Express --> Controllers[Route controllers]
    Controllers --> Validation[Validation utilities]
    Controllers --> Models[Mongoose models]
    Models --> Mongo[(MongoDB)]
    Controllers --> Mail[Optional email service]
    Mail --> SMTP[SMTP provider]
```

## 2. Frontend architecture

- `pages` contains route-level screens.
- `components` contains shared interface elements.
- `context/AuthContext.jsx` manages the signed-in NGO state.
- `api/client.js` creates the Axios client and attaches the bearer token.
- `ProtectedRoute.jsx` blocks NGO pages when the user is not signed in.
- `styles.css` contains responsive interface styles.

## 3. Backend architecture

- `config` contains the MongoDB connection setup.
- `models` contains Mongoose schemas and indexes.
- `routes` maps HTTP paths to controller functions.
- `controllers` handles requests and responses.
- `middleware` handles authentication and errors.
- `services` contains optional email delivery logic.
- `utils` contains validation, async handling, status rules and application errors.

## 4. Database collections

### Users

| Field | Type | Rules |
|---|---|---|
| organizationName | String | Required, 2 to 100 characters |
| contactName | String | Required, 2 to 80 characters |
| email | String | Required, unique, lowercase |
| phone | String | Required |
| address | String | Required, maximum 300 characters |
| passwordHash | String | Required, excluded from normal queries |
| role | String | NGO |
| createdAt | Date | Mongoose timestamp |
| updatedAt | Date | Mongoose timestamp |

### Donations

| Field | Type | Rules |
|---|---|---|
| donorName | String | Required |
| donorEmail | String | Required, lowercase |
| donorPhone | String | Required |
| foodName | String | Required |
| category | String | Configured food category |
| quantity | Number | Greater than 0, maximum 10,000 |
| unit | String | kg, litres, boxes or meals |
| servings | Number | Optional positive integer |
| pickupAddress | String | Required |
| pickupDate | String | YYYY-MM-DD |
| pickupTime | String | HH:mm |
| expiryDate | String | Optional YYYY-MM-DD |
| notes | String | Optional, maximum 1,000 characters |
| status | String | AVAILABLE, CLAIMED or COMPLETED |
| claimedBy | ObjectId | Reference to Users |
| claimedAt | Date | Set when accepted |
| completedAt | Date | Set when completed |
| createdAt | Date | Mongoose timestamp |
| updatedAt | Date | Mongoose timestamp |

## 5. Donation state model

```mermaid
stateDiagram-v2
    [*] --> AVAILABLE: Donor publishes
    AVAILABLE --> CLAIMED: NGO accepts
    CLAIMED --> COMPLETED: NGO completes pickup
    CLAIMED --> AVAILABLE: NGO releases pickup
```

A completed donation cannot be claimed or released again through the current API.

## 6. Atomic claim operation

The claim controller uses a conditional `findOneAndUpdate` query. The query includes both the donation identifier and `status: AVAILABLE`. MongoDB applies the update as one atomic document operation. If two NGOs send a claim request at the same time, only the request that matches the AVAILABLE state can update the record. The other request receives a conflict response.

## 7. Privacy boundary

The public donation endpoint excludes `donorEmail` and `donorPhone` from its query result. The NGO receives those fields only after it has successfully claimed the donation. The API protects claim, completion, release, history and statistics routes with JWT authentication.

## 8. Main request sequence

```mermaid
sequenceDiagram
    participant D as Donor
    participant R as React
    participant A as Express API
    participant M as MongoDB
    D->>R: Submit donation form
    R->>A: POST /api/donations
    A->>A: Validate request body
    A->>M: Insert donation
    M-->>A: Saved donation
    A-->>R: 201 Created
    R-->>D: Show confirmation
```
