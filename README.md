# HouseRent

HouseRent is a full-stack house rental management application built with React, Vite, Node.js, Express, and MongoDB. It supports role-based access for admins, owners, and tenants, including property management, booking workflows, and dashboards.

## Features

- User authentication with JWT
- Role-based access for admin, owner, and tenant users
- Property listing, creation, update, and deletion
- Booking requests and booking status management
- Dedicated dashboards for each role
- Responsive UI built with React and Material UI
- RESTful API backend with MongoDB persistence

## Tech Stack

### Frontend
- React
- Vite
- React Router
- Material UI
- Axios

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- JWT + bcryptjs
- CORS + dotenv

## Project Structure

```text
HouseRent/
├── Client/              # React frontend
│   ├── src/             # Application pages, components, and services
│   ├── public/          # Static assets
│   └── package.json     # Frontend scripts and dependencies
├── Server/              # Express backend
│   ├── controllers/     # Request handlers
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── middlewares/     # Auth and validation middleware
│   └── package.json     # Backend scripts and dependencies
└── README.md            # Project documentation
```

## Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd HouseRent
```

### 2. Install frontend dependencies

```bash
cd Client
npm install
```

### 3. Install backend dependencies

```bash
cd ../Server
npm install
```

## Environment Variables

Create a `.env` file in the Server directory with the following variables:

```env
PORT=8000
MONGO_URI=mongodb://localhost:27017/house-rent
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

For the frontend, create a `.env` file in the Client directory if you want to override the default API URL:

```env
VITE_API_URL=http://localhost:8000/api
```

## Running the Application

### Start the backend

```bash
cd Server
npm run dev
```

### Start the frontend

```bash
cd Client
npm run dev
```

The frontend will run at `http://localhost:5173` and the backend at `http://localhost:8000`.

## Available Scripts

### Client
- `npm run dev` - start the Vite development server
- `npm run build` - create a production build
- `npm run lint` - run ESLint
- `npm run preview` - preview the production build

### Server
- `npm run dev` - start the backend with nodemon
- `npm run start` - start the backend with Node.js

## API Overview

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`

### Properties
- `GET /api/properties`
- `GET /api/properties/:id`
- `POST /api/properties`
- `PUT /api/properties/:id`
- `DELETE /api/properties/:id`

### Bookings
- `GET /api/bookings`
- `POST /api/bookings`
- `PUT /api/bookings/:id`

### Admin / Owner / Tenant
- `GET /api/admin/...`
- `GET /api/owner/...`
- `GET /api/tenant/...`

## Screenshots

Add screenshots here once the UI is captured:

- Homepage
- Property details
- Dashboard

## Deployment

### Frontend
Deploy the Client folder to Vercel, Netlify, or any static hosting provider.

### Backend
Deploy the Server folder to Render, Railway, Fly.io, or any Node.js hosting service.

Make sure to configure the environment variables in the deployment platform for both the frontend and backend.

## License

This project is licensed under the MIT License.
