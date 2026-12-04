# REST API quick reference
All request/response bodies use JSON. Protected endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | Health check |
| POST | `/api/auth/register` | Public | Create traveller/provider account |
| POST | `/api/auth/login` | Public | Authenticate and return JWT |
| GET | `/api/auth/me` | Signed-in | Current account |
| GET | `/api/destinations?q=&category=` | Public | Search/filter destinations |
| POST | `/api/destinations` | Admin | Create destination |
| DELETE | `/api/destinations/:id` | Admin | Delete destination |
| GET | `/api/packages?destinationId=&maxPrice=` | Public | List active packages |
| POST | `/api/packages` | Provider/Admin | Publish package |
| PATCH | `/api/packages/:id` | Owner/Admin | Update package |
| GET/POST | `/api/trips` | Traveller signed-in | List/create own trips |
| GET | `/api/trips/:id` | Owner/Admin | Read trip |
| POST | `/api/trips/:id/itinerary` | Trip owner | Add activity |
| DELETE | `/api/trips/:id/itinerary/:itemId` | Trip owner | Remove activity |
| POST | `/api/bookings` | Signed-in | Request booking; optional simulated paid flag |
| GET | `/api/bookings/mine` | Signed-in | Own booking history |
| GET | `/api/bookings/manage` | Provider/Admin | Relevant booking requests |
| PATCH | `/api/bookings/:id/cancel` | Owner/Admin | Cancel eligible booking |
| PATCH | `/api/bookings/:id/status` | Provider/Admin | Confirm/reject/complete booking |
| GET | `/api/reviews/package/:packageId` | Public | List package reviews |
| POST | `/api/reviews` | Signed-in with completed booking | Create/update review |
| GET | `/api/admin/summary` | Admin | Summary counts |
| GET | `/api/admin/users` | Admin | List user metadata |
