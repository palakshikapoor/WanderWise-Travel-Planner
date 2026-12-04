# WanderWise — Travel Planning & Booking Platform

A full-stack capstone starter project based on the Travel Planning & Booking Platform domain in the Capstone Project Handbook.

## Features
- Responsive destination discovery with search and category filters
- Register/login with bcrypt password hashing and JWT authentication
- Roles: `traveller`, `provider`, `admin`; protected backend routes
- Destination and package catalogue backed by MongoDB
- Create trips and day-wise itinerary items; add and delete itinerary activities
- Booking requests with unique booking reference and simulated payment status (no real card data)
- Traveller booking history and cancellation of eligible pending bookings
- Provider dashboard to confirm/reject booking requests
- Admin dashboard to create destinations and packages and view bookings
- Reviews for packages; seed data for quick demo
- REST API, validation, centralized error handling, environment variables

## Technology
- Frontend: React + Vite + plain CSS
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Authentication: JWT + bcryptjs

## Requirements
Install Node.js 20+ and MongoDB Community locally, or create a MongoDB Atlas database.

## Run locally
Open a terminal in the project folder.

### 1. Configure backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and set `MONGO_URI` and a long random `JWT_SECRET`.

### 2. Seed sample data
Make sure MongoDB is running, then:
```bash
npm run seed
```
Demo accounts (password for all: `TravelDemo123!`):
- Admin: `admin@wanderwise.demo`
- Provider: `provider@wanderwise.demo`
- Traveller: `traveller@wanderwise.demo`

### 3. Start backend
```bash
npm run dev
```
Backend runs at `http://localhost:5000`.

### 4. Start frontend in a second terminal
```bash
cd client
npm install
npm run dev
```
Open the URL printed by Vite (normally `http://localhost:5173`).

## Environment variables
See `server/.env.example`. Never commit `.env` or publish database credentials/JWT secrets.

## API overview
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/destinations`, `GET /api/destinations/:id`, `POST /api/destinations` (admin)
- `GET /api/packages`, `GET /api/packages/:id`, `POST /api/packages` (admin/provider)
- `GET /api/trips`, `POST /api/trips`, `GET /api/trips/:id`, `POST /api/trips/:id/itinerary`, `DELETE /api/trips/:id/itinerary/:itemId`
- `POST /api/bookings`, `GET /api/bookings/mine`, `PATCH /api/bookings/:id/cancel`, `PATCH /api/bookings/:id/status` (provider/admin)
- `POST /api/reviews`, `GET /api/reviews/package/:packageId`
- `GET /api/admin/summary` (admin)

## Capstone demo walkthrough
1. Sign in as traveller; browse destinations and packages.
2. Create a trip and add day-wise activities.
3. Book a package; choose the clearly labelled simulated payment option.
4. Sign in as provider and confirm/reject the booking.
5. Return to traveller and inspect booking status; leave a review for a completed service.
6. Sign in as admin to add a destination/package and view the dashboard.
7. Show persistence by refreshing the page and demonstrate protected routes/API responses.

## Important notes
- This is a local demonstration project, not a production travel agency or live booking/payment service.
- Payment is simulated. No payment card details are collected or stored.
- Change demo passwords and secrets before any deployment. Restrict CORS and add production-grade rate limiting, email verification, upload scanning and monitoring before public use.
- Understand and personalize the code before submission; cite libraries and any assets you use, as required by the handbook.
