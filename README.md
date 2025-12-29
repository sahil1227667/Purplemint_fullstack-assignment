# Mini User Management System with AI Simulation

## Project Overview
This is a full-stack User Management System built for the Backend Developer Intern Assessment. It features secure authentication, role-based access control (RBAC), user profile management, an admin dashboard for user oversight, and a simulated AI text analysis feature.

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, React Router, Axios, React Toastify.
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB (Atlas).
- **Authentication:** JWT (JSON Web Tokens) & Bcrypt for hashing.
- **Testing:** Jest, Supertest.

## Setup Instructions

### Prerequisites
- Node.js installed.
- MongoDB Atlas Connection String.

### 1. Backend Setup
```bash
cd backend
npm install
# Create a .env file in the backend folder with:
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_secret_key
# PORT=5000

npm run dev