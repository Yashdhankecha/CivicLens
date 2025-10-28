# InfraSight Project Summary

## 🏗️ Project Overview

InfraSight is a full-stack web application built with the MERN stack (MongoDB, Express.js, React + Vite, Node.js) that provides transparency and tracking for infrastructure projects such as roads, bridges, and buildings.

## 📁 Project Structure

```
infrasight/
├── client/                   # React + Vite frontend
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── RoadCard.jsx
│   │   │   ├── RatingStars.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Roads.jsx
│   │   │   ├── RoadDetail.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── roadController.js
│   │   ├── contractorController.js
│   │   ├── reportController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Road.js
│   │   ├── Contractor.js
│   │   └── Report.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── roadRoutes.js
│   │   ├── contractorRoutes.js
│   │   ├── reportRoutes.js
│   │   └── adminRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

## 🧱 Backend Models

### User Model
- Fields: name, email, password, role (citizen, contractor, admin), createdAt
- Features: Password hashing with bcrypt, JWT token generation

### Road/Project Model
- Fields: name, type (road, bridge, building), city, contractor, totalCost, fundingSource, progress, startDate, endDate, documents, images, totalReports, averageRating, status (planned, ongoing, completed), createdAt

### Contractor Model
- Fields: name, firmName, licenseNumber, contactNumber, email, address, totalProjects, totalReports, averageRating

### Report Model
- Fields: type (road, contractor), referenceId, userName, userEmail, rating, description, photo, status (pending, verified, resolved), createdAt

## 🔐 Authentication

- JWT-based authentication with role-based access control
- Protected routes for admin and contractor roles
- Password hashing with bcryptjs
- Express middleware for authentication and authorization

## 🔄 API Endpoints

### Auth Routes
- POST `/api/auth/register` - Register a new user
- POST `/api/auth/login` - Login user

### Road Routes
- GET `/api/roads` - Get all roads
- GET `/api/roads/:id` - Get road by ID
- POST `/api/roads` - Create a new road (Admin only)
- PUT `/api/roads/:id` - Update a road (Admin/Contractor)
- DELETE `/api/roads/:id` - Delete a road (Admin only)

### Contractor Routes
- GET `/api/contractors` - Get all contractors
- GET `/api/contractors/:id` - Get contractor by ID
- POST `/api/contractors` - Create a new contractor (Admin only)
- PUT `/api/contractors/:id` - Update a contractor (Admin only)
- DELETE `/api/contractors/:id` - Delete a contractor (Admin only)

### Report Routes
- POST `/api/reports/road/:roadId` - Create a road report
- POST `/api/reports/contractor/:contractorId` - Create a contractor report
- GET `/api/reports/:type/:id` - Get reports by type and reference ID
- PUT `/api/reports/:id/verify` - Verify a report (Admin only)

### Admin Routes
- GET `/api/admin/stats` - Get dashboard statistics (Admin only)
- GET `/api/admin/users` - Get all users (Admin only)
- DELETE `/api/admin/users/:id` - Delete a user (Admin only)

## 🎨 Frontend Features

### Public Pages
- Home page with project statistics and top-rated projects
- Roads listing page with search and filter capabilities
- Road detail page with project information and reports
- Login and registration pages

### Authentication
- JWT token storage in localStorage
- Protected routes with role-based access
- User context for global state management

### Components
- Navbar with role-based navigation
- Footer with contact information
- RoadCard for displaying project information
- RatingStars for displaying ratings
- Responsive design with Tailwind CSS

## 🛠️ Technologies Used

- **Frontend**: React + Vite, Tailwind CSS, React Router, Axios
- **Backend**: Node.js, Express.js, MongoDB with Mongoose
- **Authentication**: JWT, bcryptjs
- **Development**: ESLint, Prettier, Nodemon
- **Deployment**: Ready for deployment with separate client/server structure

## 🚀 Setup Instructions

1. Install dependencies for both client and server
2. Set up MongoDB database
3. Configure environment variables
4. Run the server and client separately
5. Access the application at http://localhost:3000

## 📱 Responsive Design

The application is built with a mobile-first approach using Tailwind CSS, ensuring it works well on all device sizes.

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Role-based access control
- Input validation and error handling
- Protected API routes