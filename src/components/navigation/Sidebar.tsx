import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaTachometerAlt, 
  FaTruck, 
  FaRoute,
  FaUser, 
  FaUsers,
  FaFile,
  FaCog, 
  FaChartBar,
  FaCalendarAlt,
  FaFileInvoiceDollar,
  FaClipboardList,
  FaClock
} from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const location = useLocation();
  const { authState } = useAuth();
  const { user } = authState;

  const isActive = (path: string) => {
    return location.pathname.startsWith(path);
  };

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <Link to="/dashboard" className="sidebar-brand">
          <img src="/logo.png" alt="TripLink Logo" height="30" />
          <span className="ms-2">TripLink</span>
        </Link>
      </div>
      
      <div className="sidebar-user">
        <div className="user-avatar">
          <FaUser size={24} />
        </div>
        <div className="user-info">
          <h6 className="mb-0">{user?.firstName} {user?.lastName}</h6>
          <small className="text-muted">{user?.company}</small>
        </div>
      </div>
      
      <Nav className="flex-column sidebar-nav">
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard" 
            className={isActive('/dashboard') && !isActive('/dashboard/vehicles') ? 'active' : ''}
          >
            <FaTachometerAlt className="me-2" />
            Dashboard
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard/vehicles" 
            className={isActive('/dashboard/vehicles') ? 'active' : ''}
          >
            <FaTruck className="me-2" />
            Vehicles
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard/trips" 
            className={isActive('/dashboard/trips') ? 'active' : ''}
          >
            <FaRoute className="me-2" />
            Trips
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard/routes" 
            className={isActive('/dashboard/routes') ? 'active' : ''}
          >
            <FaRoute className="me-2" />
            Route Optimization
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard/templates" 
            className={isActive('/dashboard/templates') ? 'active' : ''}
          >
            <FaClipboardList className="me-2" />
            Trip Templates
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard/users" 
            className={isActive('/dashboard/users') ? 'active' : ''}
          >
            <FaUsers className="me-2" />
            Users
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard/users/roles" 
            className={isActive('/dashboard/users/roles') ? 'active' : ''}
          >
            <FaUsers className="me-2" />
            Roles
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard/users/sessions" 
            className={isActive('/dashboard/users/sessions') ? 'active' : ''}
          >
            <FaUsers className="me-2" />
            Sessions
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard/documents" 
            className={isActive('/dashboard/documents') ? 'active' : ''}
          >
            <FaFile className="me-2" />
            Documents
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard/analytics" 
            className={isActive('/dashboard/analytics') ? 'active' : ''}
          >
            <FaChartBar className="me-2" />
            Fleet Analytics
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard/analytics/operational" 
            className={isActive('/dashboard/analytics/operational') ? 'active' : ''}
          >
            <FaChartBar className="me-2" />
            Operational Analytics
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard/scheduled-reports" 
            className={isActive('/dashboard/scheduled-reports') ? 'active' : ''}
          >
            <FaClock className="me-2" />
            Scheduled Reports
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard/financial" 
            className={isActive('/dashboard/financial') ? 'active' : ''}
          >
            <FaFileInvoiceDollar className="me-2" />
            Financial
          </Nav.Link>
        </Nav.Item>
        
        <div className="sidebar-divider"></div>
        
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard/profile" 
            className={isActive('/dashboard/profile') ? 'active' : ''}
          >
            <FaUser className="me-2" />
            Profile
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item>
          <Nav.Link 
            as={Link} 
            to="/dashboard/settings" 
            className={isActive('/dashboard/settings') ? 'active' : ''}
          >
            <FaCog className="me-2" />
            Settings
          </Nav.Link>
        </Nav.Item>
      </Nav>
      
      <div className="sidebar-footer">
        <small>&copy; 2025 TripLink</small>
      </div>
    </div>
  );
};

export default Sidebar;