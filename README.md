# TripLink Web Application

A modern React TypeScript web application for the TripLink logistics platform, featuring vehicle management, real-time tracking, and a comprehensive dashboard.

## Overview

TripLink Web is a React-based frontend for the TripLink logistics platform. It provides a user-friendly interface for carriers to register and manage their vehicles, track shipments, and communicate with shippers. The application connects to a Go backend API for data management.

## Features

- **User Authentication**: Secure login and registration system
- **Vehicle Management**: Add, edit, view, and delete vehicles with image upload
- **Dashboard**: Overview of fleet statistics and recent activity
- **Responsive Design**: Works on desktop and mobile devices
- **API Integration**: Connects to the TripLink Go backend API

## Tech Stack

- **React 18**: Modern UI library for building user interfaces
- **TypeScript**: Type-safe JavaScript for better developer experience
- **React Router**: Client-side routing
- **React Bootstrap**: UI component library based on Bootstrap
- **Formik & Yup**: Form handling and validation
- **Axios**: HTTP client for API requests
- **React Dropzone**: File upload functionality
- **Chart.js**: Data visualization
- **React Icons**: Icon library

## Project Structure

```
triplink-web-react/
├── public/                # Static files
├── src/
│   ├── assets/            # CSS, images, and other assets
│   ├── components/        # Reusable UI components
│   │   ├── auth/          # Authentication components
│   │   ├── layouts/       # Layout components
│   │   ├── navigation/    # Navigation components
│   │   └── ui/            # UI components
│   ├── contexts/          # React context providers
│   ├── pages/             # Page components
│   │   ├── dashboard/     # Dashboard pages
│   │   └── public/        # Public pages
│   ├── services/          # API services
│   ├── types/             # TypeScript type definitions
│   ├── utils/             # Utility functions
│   ├── App.tsx            # Main application component
│   └── index.tsx          # Application entry point
├── package.json           # Project dependencies
└── tsconfig.json          # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm 8.x or higher

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-organization/triplink-web-react.git
   cd triplink-web-react
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with the following content:
   ```
   REACT_APP_API_URL=http://localhost:8080
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Integration

The application connects to the TripLink Go backend API. Make sure the API server is running and accessible at the URL specified in the `.env` file.

### API Endpoints Used

- **Authentication**:
  - `POST /api/auth/login`: User login
  - `POST /api/auth/register`: User registration
  - `POST /api/auth/refresh`: Refresh authentication token

- **Vehicles**:
  - `GET /api/vehicles`: Get all vehicles
  - `GET /api/vehicles/:id`: Get vehicle details
  - `POST /api/vehicles`: Create new vehicle
  - `PUT /api/vehicles/:id`: Update vehicle
  - `DELETE /api/vehicles/:id`: Delete vehicle
  - `POST /api/vehicles/:id/image`: Upload vehicle image

## Deployment

To build the application for production:

```bash
npm run build
```

The build artifacts will be stored in the `build/` directory.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request