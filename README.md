# WanderWise – Travel Planning & Booking Platform
Deployed Link: https://wander-wise-travel-planner-iota.vercel.app/

## About the Project

WanderWise is a full-stack travel planning web application that helps users explore destinations, discover travel packages, plan trips, and manage bookings. It provides a simple interface for travellers and management features for administrators.

The project uses a simulated payment process for demonstration purposes. No real payments are processed.

## Features

- **Destination Discovery:** Explore destinations with descriptions, highlights, and travel information.
- **Travel Packages:** Browse available travel packages and their details.
- **User Authentication:** Register and log in to access relevant features.
- **Trip Planning:** Plan and manage travel arrangements.
- **Booking Management:** Create and manage bookings.
- **Demo Payments:** Simulated payment options for demonstration.
- **Reviews:** View and submit destination or travel-related reviews.
- **Admin Features:** Manage travel-related information through administrative features.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development and build tool |
| JavaScript, HTML, CSS | Application development and styling |
| Node.js | Backend runtime |
| Express.js | Backend API |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB data modelling |
| Git and GitHub | Version control |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## Project Structure

```text
WanderWise/
├── client/          # React frontend
│   └── src/
├── server/          # Node.js and Express backend
│   └── src/
├── README.md
└── .gitignore
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- A MongoDB Atlas account or accessible MongoDB database
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd travel-planner-project
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your actual GitHub repository URL.

### 2. Install Dependencies

```bash
npm install
npm --prefix server install
npm --prefix client install
```

### 3. Configure Environment Variables

Create the required `.env` files using the environment variable names expected by the backend and frontend configuration.

Configure your MongoDB connection string and other required server settings in the backend environment file.

For the frontend, configure:

```env
VITE_API_URL=http://localhost:5000/api
```

Do not upload database credentials, secret keys, or private environment files to GitHub.

### 4. Start the Application

From the project root, run:

```bash
npm run dev
```

Open the local frontend URL displayed in the terminal by Vite. The backend runs separately through the project's development scripts.

## Learning Outcomes

This project provided practical experience in full-stack web development, REST API integration, database management, authentication, version control, and cloud deployment.



## API overview
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/destinations`, `GET /api/destinations/:id`, `POST /api/destinations` (admin)
- `GET /api/packages`, `GET /api/packages/:id`, `POST /api/packages` (admin/provider)
- `GET /api/trips`, `POST /api/trips`, `GET /api/trips/:id`, `POST /api/trips/:id/itinerary`, `DELETE /api/trips/:id/itinerary/:itemId`
- `POST /api/bookings`, `GET /api/bookings/mine`, `PATCH /api/bookings/:id/cancel`, `PATCH /api/bookings/:id/status` (provider/admin)
- `POST /api/reviews`, `GET /api/reviews/package/:packageId`
- `GET /api/admin/summary` (admin)


