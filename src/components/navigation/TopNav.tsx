import React from 'react';
import { Navbar, Nav, NavDropdown, Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaBars, FaBell, FaUser } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';

interface TopNavProps {
  toggleSidebar: () => void;
}

const TopNav: React.FC<TopNavProps> = ({ toggleSidebar }) => {
  const { authState, logout } = useAuth();
  const { user } = authState;

  return (
    <Navbar bg="white" expand="lg" className="border-bottom py-2 shadow-sm">
      <Container fluid>
        <Button 
          variant="light" 
          className="border-0 me-3 d-lg-none" 
          onClick={toggleSidebar}
        >
          <FaBars />
        </Button>
        
        <Button 
          variant="light" 
          className="border-0 me-3 d-none d-lg-block" 
          onClick={toggleSidebar}
        >
          <FaBars />
        </Button>
        
        <Navbar.Brand as={Link} to="/dashboard" className="d-lg-none">
          TripLink
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="top-navbar-nav" />
        
        <Navbar.Collapse id="top-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link href="#" className="position-relative me-3">
              <FaBell />
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                3
                <span className="visually-hidden">unread notifications</span>
              </span>
            </Nav.Link>
            
            <NavDropdown 
              title={
                <div className="d-inline-flex align-items-center">
                  <div className="avatar me-2">
                    <FaUser />
                  </div>
                  <span>{user?.firstName} {user?.lastName}</span>
                </div>
              } 
              id="user-dropdown"
              align="end"
            >
              <NavDropdown.Item as={Link} to="/dashboard/profile">Profile</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/dashboard/settings">Settings</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default TopNav;