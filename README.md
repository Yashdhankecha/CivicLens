# InfraSight - Infrastructure Project Tracking System

A full-stack web application built with the MERN stack (MongoDB, Express.js, React + Vite, Node.js) that provides transparency and tracking for infrastructure projects such as roads, bridges, and buildings.

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd infrasight
   ```

2. Set up the server:
   ```bash
   cd server
   npm install
   # Create a .env file based on .env.example
   # Update the MongoDB connection string in .env
   ```

3. Set up the client:
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

1. Start the server:
   ```bash
   cd server
   npm run dev
   ```

2. Start the client (in a new terminal):
   ```bash
   cd client
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:3000`

## 🚧 Project Roadmap (7-Day Development Plan)

## Day 1: Project Setup & Backend Foundation

### Goals:
- Initialize project structure with client/server folders
- Set up Express.js server with MongoDB connection
- Create basic server configuration and environment variables
- Implement User model and authentication controllers

### Tasks:
1. Create project folder structure
2. Initialize server package.json and install dependencies
3. Set up MongoDB connection with Mongoose
4. Create User model with JWT authentication
5. Implement auth controllers and routes
6. Set up error handling middleware

### Technologies:
- Node.js, Express.js
- MongoDB, Mongoose
- jsonwebtoken, bcryptjs
- dotenv for environment variables

## Day 2: Backend API Development

### Goals:
- Implement all backend models (Road, Contractor, Report)
- Create CRUD operations for all entities
- Set up protected routes with authentication middleware
- Implement role-based access control

### Tasks:
1. Create Road, Contractor, and Report models
2. Implement controllers for all entities
3. Set up Express routes with proper HTTP methods
4. Implement auth middleware for protected routes
5. Add admin-only route protection
6. Test all API endpoints with Postman

### Technologies:
- Express Router
- Mongoose ODM
- JWT authentication middleware

## Day 3: Frontend Setup & Authentication

### Goals:
- Initialize React + Vite frontend
- Set up Tailwind CSS for styling
- Implement authentication context and pages
- Create responsive navigation components

### Tasks:
1. Initialize React app with Vite
2. Install and configure Tailwind CSS
3. Create AuthContext for state management
4. Implement Login and Signup pages
5. Create Navbar and Footer components
6. Set up React Router with protected routes

### Technologies:
- React + Vite
- Tailwind CSS
- React Context API
- React Router

## Day 4: Core Frontend Components

### Goals:
- Implement main pages for citizens to view projects
- Create project listing and detail views
- Build report submission functionality
- Connect frontend to backend APIs

### Tasks:
1. Create Home page with infrastructure stats
2. Implement Roads listing page with filters
3. Build Road detail page with reports display
4. Create Report form modal component
5. Implement API service layer with Axios
6. Add state management for project data

### Technologies:
- React components
- Axios for API calls
- Tailwind CSS for UI

## Day 5: Contractor & Admin Features

### Goals:
- Build contractor dashboard for project management
- Implement admin panel for system management
- Create dashboard analytics and reporting
- Add document/image upload capabilities

### Tasks:
1. Create Contractor dashboard page
2. Implement project progress update forms
3. Build Admin dashboard with analytics
4. Create user/contractor/project management interfaces
5. Implement report verification system
6. Add document upload functionality

### Technologies:
- React components
- Charting libraries for analytics
- Cloudinary/Firebase for file storage

## Day 6: Advanced Features & Integration

### Goals:
- Integrate Google Maps for project locations
- Implement search, filtering, and pagination
- Add data visualization for reports and ratings
- Enhance UI/UX with interactive elements

### Tasks:
1. Integrate Google Maps API for project locations
2. Implement search and filter functionality
3. Add pagination to listing pages
4. Create charts for "Top Reported Projects" and "Best Contractors"
5. Implement rating components
6. Add responsive design enhancements

### Technologies:
- Google Maps API
- Chart.js or similar visualization library
- Advanced React patterns

## Day 7: Testing, Deployment & Documentation

### Goals:
- Perform comprehensive testing of all features
- Prepare application for production deployment
- Create final documentation and user guides
- Optimize performance and security

### Tasks:
1. Write unit tests for backend APIs
2. Perform end-to-end testing of frontend features
3. Optimize database queries and API performance
4. Add security enhancements and input validation
5. Prepare deployment configuration
6. Create user documentation and README

### Technologies:
- Jest for backend testing
- React Testing Library
- Performance optimization techniques

## 🏗️ Technical Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JWT (jsonwebtoken) + bcrypt for password hashing
- **Image/Document Upload**: Cloudinary or Firebase Storage
- **Routing**: React Router (frontend), Express Router (backend)
- **API Calls**: Axios
- **Hosting Ready Structure**: Separate client and server folders

## 📁 Project Folder Structure

```
infrasight/
├── client/                   # React (Vite)
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── RoadCard.jsx
│   │   │   ├── ReportForm.jsx
│   │   │   ├── RatingStars.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Roads.jsx
│   │   │   ├── RoadDetail.jsx
│   │   │   ├── ContractorDetail.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   ├── context/AuthContext.jsx
│   │   ├── services/api.js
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

### 1. User Model (User.js)
```javascript
{
  name: String,
  email: String,
  password: String,
  role: { type: String, enum: ['citizen', 'contractor', 'admin'], default: 'citizen' },
  createdAt: { type: Date, default: Date.now }
}
```

### 2. Road / Project Model (Road.js)
```javascript
{
  name: String,
  type: { type: String, enum: ['road', 'bridge', 'building'], default: 'road' },
  city: String,
  contractor: { type: mongoose.Schema.Types.ObjectId, ref: 'Contractor' },
  totalCost: Number,
  fundingSource: String,
  progress: Number,
  startDate: Date,
  endDate: Date,
  documents: [String],
  images: [String],
  totalReports: { type: Number, default: 0 },
  averageRating: { type: Number, default: 0 },
  status: { type: String, enum: ['planned', 'ongoing', 'completed'], default: 'planned' },
  createdAt: { type: Date, default: Date.now }
}
```

### 3. Contractor Model (Contractor.js)
```javascript
{
  name: String,
  firmName: String,
  licenseNumber: String,
  contactNumber: String,
  email: String,
  address: String,
  totalProjects: Number,
  totalReports: { type: Number, default: 0 },
  averageRating: { type: Number, default: 0 }
}
```

### 4. Report Model (Report.js)
```javascript
{
  type: { type: String, enum: ['road', 'contractor'] },
  referenceId: { type: mongoose.Schema.Types.ObjectId },
  userName: String,
  userEmail: String,
  rating: Number,
  description: String,
  photo: String,
  status: { type: String, enum: ['pending', 'verified', 'resolved'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
}
```

## 🔑 Authentication (JWT)

- Use jsonwebtoken and bcryptjs
- Routes: `/api/auth/register` and `/api/auth/login`
- Middleware: authMiddleware.js for JWT validation
- Admin-only routes protected by role verification

## 🛣️ Main API Endpoints

### Auth Routes
- POST `/api/auth/register`
- POST `/api/auth/login`

### Road Routes
- GET `/api/roads`
- GET `/api/roads/:id`
- POST `/api/roads` (Admin only)
- PUT `/api/roads/:id` (Admin/Contractor)
- DELETE `/api/roads/:id` (Admin)

### Contractor Routes
- GET `/api/contractors`
- GET `/api/contractors/:id`
- POST `/api/contractors` (Admin)
- PUT `/api/contractors/:id` (Admin)
- DELETE `/api/contractors/:id` (Admin)

### Report Routes
- POST `/api/reports/road/:roadId`
- POST `/api/reports/contractor/:contractorId`
- GET `/api/reports/:type/:id` (fetch all reports)
- PUT `/api/reports/:id/verify` (Admin)

## 🎨 Frontend Features

### Public (Citizen)
- Home page: overview of infrastructure stats
- List of all projects with filters
- Road/Bridge/Building detail page with reports, ratings
- Report form modal (submit report)
- Login/Signup page

### Contractor
- Dashboard to view their assigned projects
- Upload project progress and documents

### Admin
- Manage users, roads, and contractors
- View and verify reports
- Dashboard analytics (most reported roads, active contractors, etc.)

## 🚀 Extra Features (Optional)
- Integrate Google Maps API for project location display
- Use Cloudinary for image/document uploads
- Add pagination and search filters
- Display "Top Reported Projects" and "Best Contractors" charts

## ✅ Project Status

This project has been successfully implemented with all the core features specified in the requirements:

- **Backend**: Complete REST API with Express.js, MongoDB, and Mongoose
- **Frontend**: React + Vite application with Tailwind CSS styling
- **Authentication**: JWT-based authentication with role-based access control
- **Models**: Complete implementation of User, Road, Contractor, and Report models
- **APIs**: Full CRUD operations for all entities with proper validation
- **UI**: Responsive frontend with all required pages and components

The application is ready for deployment and includes comprehensive error handling, security features, and a clean, modern user interface.
