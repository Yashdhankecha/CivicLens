# InfraSight Project Structure

## Complete Directory Layout

```
infrasight/
├── client/                          # React + Vite Frontend
│   ├── src/
│   │   ├── assets/                  # Static assets (images, icons)
│   │   ├── components/              # Reusable UI components
│   │   │   ├── Navbar.jsx           # Navigation bar component
│   │   │   ├── Footer.jsx           # Footer component
│   │   │   ├── RoadCard.jsx         # Project card display component
│   │   │   ├── ReportForm.jsx       # Report submission form
│   │   │   └── RatingStars.jsx      # Star rating display component
│   │   ├── context/                 # React context for state management
│   │   │   └── AuthContext.jsx      # Authentication context
│   │   ├── pages/                   # Route-specific page components
│   │   │   ├── Home.jsx             # Homepage with stats and overview
│   │   │   ├── Login.jsx            # User login page
│   │   │   ├── Register.jsx         # User registration page
│   │   │   ├── Roads.jsx            # List of all infrastructure projects
│   │   │   └── RoadDetail.jsx       # Detailed view of a project
│   │   ├── services/                # API service layer
│   │   │   └── api.js               # Axios API configuration
│   │   ├── App.jsx                  # Main application component
│   │   ├── main.jsx                 # Application entry point
│   │   └── index.css                # Global CSS styles
│   ├── index.html                   # HTML template
│   ├── package.json                 # Client dependencies and scripts
│   ├── vite.config.js               # Vite configuration
│   ├── tailwind.config.js           # Tailwind CSS configuration
│   └── postcss.config.js            # PostCSS configuration
│
├── server/                          # Node.js + Express Backend
│   ├── config/                      # Configuration files
│   │   └── db.js                    # Database connection setup
│   ├── controllers/                 # Request handlers
│   │   ├── authController.js        # Authentication logic
│   │   ├── roadController.js        # Road/project management
│   │   ├── contractorController.js  # Contractor management
│   │   ├── reportController.js      # Report handling
│   │   └── adminController.js       # Admin dashboard and stats
│   ├── middleware/                  # Express middleware
│   │   ├── authMiddleware.js        # Authentication and authorization
│   │   └── errorHandler.js          # Global error handling
│   ├── models/                      # Database models
│   │   ├── User.js                  # User schema and methods
│   │   ├── Road.js                  # Road/project schema
│   │   ├── Contractor.js            # Contractor schema
│   │   └── Report.js                # Report schema
│   ├── routes/                      # API route definitions
│   │   ├── authRoutes.js            # Authentication routes
│   │   ├── roadRoutes.js            # Road/project routes
│   │   ├── contractorRoutes.js      # Contractor routes
│   │   ├── reportRoutes.js          # Report routes
│   │   └── adminRoutes.js           # Admin routes
│   ├── server.js                    # Main server file
│   ├── package.json                 # Server dependencies and scripts
│   ├── .env                         # Environment variables
│   └── .env.example                 # Environment variable template
│
├── README.md                        # Project documentation and setup guide
├── PROJECT_SUMMARY.md               # Detailed project overview
├── COMPLETION_SUMMARY.md            # Development completion report
├── PROJECT_STRUCTURE.md             # This file
├── start-dev.sh                     # Unix development startup script
└── start-dev.bat                    # Windows development startup script
```

## Key Files and Their Purposes

### Frontend (Client)
- **App.jsx**: Main application component with routing
- **main.jsx**: Entry point that renders the app
- **AuthContext.jsx**: Global authentication state management
- **api.js**: Centralized API service for all HTTP requests
- **Home.jsx**: Dashboard with project statistics
- **Roads.jsx**: Project listing with search and filters
- **RoadDetail.jsx**: Detailed project view with reports
- **Login/Register.jsx**: Authentication forms

### Backend (Server)
- **server.js**: Main server configuration and startup
- **db.js**: MongoDB connection setup
- **User.js**: User model with password hashing
- **Road.js**: Infrastructure project model
- **Contractor.js**: Contractor/firm model
- **Report.js**: User feedback model
- **authController.js**: Registration and login logic
- **roadController.js**: Project CRUD operations
- **authMiddleware.js**: JWT validation and role checking
- **errorHandler.js**: Global error handling middleware

### Configuration Files
- **package.json** (both): Dependencies and scripts
- **vite.config.js**: Frontend build configuration
- **tailwind.config.js**: CSS framework configuration
- **.env**: Sensitive configuration variables
- **.env.example**: Template for environment variables

## Development Scripts

### Server Scripts
- `npm run dev`: Start development server with nodemon
- `npm start`: Start production server

### Client Scripts
- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

## Environment Variables

The application requires the following environment variables in the server's `.env` file:
- `NODE_ENV`: Environment (development/production)
- `PORT`: Server port (default: 5000)
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token signing

## API Endpoints

### Authentication
- POST `/api/auth/register` - User registration
- POST `/api/auth/login` - User login

### Roads/Projects
- GET `/api/roads` - List all projects
- GET `/api/roads/:id` - Get project by ID
- POST `/api/roads` - Create new project (admin)
- PUT `/api/roads/:id` - Update project (admin/contractor)
- DELETE `/api/roads/:id` - Delete project (admin)

### Contractors
- GET `/api/contractors` - List all contractors
- GET `/api/contractors/:id` - Get contractor by ID
- POST `/api/contractors` - Create new contractor (admin)
- PUT `/api/contractors/:id` - Update contractor (admin)
- DELETE `/api/contractors/:id` - Delete contractor (admin)

### Reports
- POST `/api/reports/road/:roadId` - Create road report
- POST `/api/reports/contractor/:contractorId` - Create contractor report
- GET `/api/reports/:type/:id` - Get reports for entity
- PUT `/api/reports/:id/verify` - Verify report (admin)

### Admin
- GET `/api/admin/stats` - Dashboard statistics (admin)
- GET `/api/admin/users` - List all users (admin)
- DELETE `/api/admin/users/:id` - Delete user (admin)