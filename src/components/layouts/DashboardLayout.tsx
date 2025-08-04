import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Sidebar from '../navigation/Sidebar';
import TopNav from '../navigation/TopNav';

const DashboardLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="dashboard-container">
      <Sidebar isOpen={sidebarOpen} />
      
      <div className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <TopNav toggleSidebar={toggleSidebar} />
        
        <Container fluid className="py-4 px-4">
          <Outlet />
        </Container>
      </div>
    </div>
  );
};

export default DashboardLayout;