import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Auth Context Provider
import { AuthProvider } from './contexts/AuthContext';
import { PermissionProvider } from './contexts/PermissionContext';

// Public Pages
import LandingPage from './pages/public/LandingPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';

// Dashboard Pages
import DashboardLayout from './components/layouts/DashboardLayout';
import Dashboard from './pages/dashboard/Dashboard';
import VehicleList from './pages/dashboard/vehicles/VehicleList';
import VehicleAdd from './pages/dashboard/vehicles/VehicleAdd';
import VehicleEdit from './pages/dashboard/vehicles/VehicleEdit';
import VehicleDetails from './pages/dashboard/vehicles/VehicleDetails';
import UserList from './pages/dashboard/users/UserList';
import UserAdd from './pages/dashboard/users/UserAdd';
import UserEdit from './pages/dashboard/users/UserEdit';
import UserDetails from './pages/dashboard/users/UserDetails';
import RoleManagement from './pages/dashboard/users/RoleManagement';
import SessionManagement from './pages/dashboard/users/SessionManagement';
import FleetAnalytics from './pages/dashboard/analytics/FleetAnalytics';
import OperationalAnalytics from './pages/dashboard/analytics/OperationalAnalytics';
import DocumentList from './pages/dashboard/documents/DocumentList';
import TripList from './pages/dashboard/trips/TripList';
import RouteOptimizationDashboard from './pages/dashboard/routes/RouteOptimizationDashboard';
import TripTemplatesDashboard from './pages/dashboard/templates/TripTemplatesDashboard';
import Profile from './pages/dashboard/profile/Profile';
import Settings from './pages/dashboard/settings/Settings';
import SystemConfiguration from './pages/dashboard/settings/SystemConfiguration';
import NotificationConfiguration from './pages/dashboard/settings/NotificationConfiguration';
import ScheduledReports from './pages/dashboard/ScheduledReports';

// Auth Guard
import PrivateRoute from './components/auth/PrivateRoute';
import PublicRoute from './components/auth/PublicRoute';

// Not Found Page
import NotFound from './pages/NotFound';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <PermissionProvider>
        <ToastContainer position="top-right" autoClose={5000} />
        <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
        {/* Auth Routes */}
        <Route path="/login" element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        } />
        <Route path="/register" element={
          <PublicRoute>
            <RegisterPage />
          </PublicRoute>
        } />
        
        {/* Dashboard Routes */}
        <Route path="/dashboard" element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="vehicles" element={<VehicleList />} />
          <Route path="vehicles/add" element={<VehicleAdd />} />
          <Route path="vehicles/:id" element={<VehicleDetails />} />
          <Route path="vehicles/:id/edit" element={<VehicleEdit />} />
          <Route path="users" element={<UserList />} />
          <Route path="users/add" element={<UserAdd />} />
          <Route path="users/:id" element={<UserDetails />} />
          <Route path="users/:id/edit" element={<UserEdit />} />
          <Route path="users/roles" element={<RoleManagement />} />
          <Route path="users/sessions" element={<SessionManagement />} />
          <Route path="analytics" element={<FleetAnalytics />} />
          <Route path="analytics/operational" element={<OperationalAnalytics />} />
          <Route path="documents" element={<DocumentList />} />
          <Route path="trips" element={<TripList />} />
          <Route path="routes" element={<RouteOptimizationDashboard />} />
          <Route path="templates" element={<TripTemplatesDashboard />} />
          <Route path="scheduled-reports" element={<ScheduledReports />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="settings/system" element={<SystemConfiguration />} />
          <Route path="settings/notifications" element={<NotificationConfiguration />} />
        </Route>
        
        {/* Not Found Route */}
        <Route path="*" element={<NotFound />} />
        </Routes>
      </PermissionProvider>
    </AuthProvider>
  );
};

export default App;