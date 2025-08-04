import React, { useEffect, useState } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaTruck, FaCheckCircle, FaExclamationTriangle, FaPlus, FaChartLine } from 'react-icons/fa';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { getVehicleStats } from '../../services/vehicleService';
import { DashboardStats } from '../../types';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const response = await getVehicleStats();
        setStats(response.data);
        setError(null);
      } catch (err: any) {
        setError(err.message || 'Failed to load dashboard stats');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Sample chart data
  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Active Vehicles',
        data: [12, 15, 18, 14, 20, 25],
        borderColor: 'rgba(16, 185, 129, 1)',
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        tension: 0.4,
      },
      {
        label: 'Total Trips',
        data: [30, 40, 45, 50, 55, 60],
        borderColor: 'rgba(37, 99, 235, 1)',
        backgroundColor: 'rgba(37, 99, 235, 0.2)',
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Fleet Performance',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  if (error) {
    return (
      <div className="text-center py-5">
        <h3 className="text-danger">Error Loading Dashboard</h3>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Dashboard</h1>
        <Link to="/dashboard/vehicles/add" className="btn btn-primary">
          <FaPlus className="me-2" /> Add Vehicle
        </Link>
      </div>

      <Row className="g-4 mb-4">
        <Col xl={3} md={6}>
          <Card className="card-stats">
            <div className="d-flex align-items-center">
              <div className="icon icon-primary me-3">
                <FaTruck />
              </div>
              <div>
                <h6 className="text-muted mb-1">Total Vehicles</h6>
                <h3 className="mb-0">{stats?.totalVehicles || 0}</h3>
              </div>
            </div>
          </Card>
        </Col>
        <Col xl={3} md={6}>
          <Card className="card-stats">
            <div className="d-flex align-items-center">
              <div className="icon icon-success me-3">
                <FaCheckCircle />
              </div>
              <div>
                <h6 className="text-muted mb-1">Active Vehicles</h6>
                <h3 className="mb-0">{stats?.activeVehicles || 0}</h3>
              </div>
            </div>
          </Card>
        </Col>
        <Col xl={3} md={6}>
          <Card className="card-stats">
            <div className="d-flex align-items-center">
              <div className="icon icon-warning me-3">
                <FaExclamationTriangle />
              </div>
              <div>
                <h6 className="text-muted mb-1">Inactive Vehicles</h6>
                <h3 className="mb-0">{stats?.inactiveVehicles || 0}</h3>
              </div>
            </div>
          </Card>
        </Col>
        <Col xl={3} md={6}>
          <Card className="card-stats">
            <div className="d-flex align-items-center">
              <div className="icon icon-info me-3">
                <FaChartLine />
              </div>
              <div>
                <h6 className="text-muted mb-1">Recently Added</h6>
                <h3 className="mb-0">{stats?.recentlyAdded || 0}</h3>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Header className="bg-white">
              <h5 className="mb-0">Performance Overview</h5>
            </Card.Header>
            <Card.Body>
              <Line data={chartData} options={chartOptions} />
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4}>
          <Card className="mb-4">
            <Card.Header className="bg-white">
              <h5 className="mb-0">Recent Activity</h5>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="list-group list-group-flush">
                <div className="list-group-item py-3">
                  <div className="d-flex w-100 justify-content-between">
                    <h6 className="mb-1">Vehicle Added</h6>
                    <small className="text-muted">3 days ago</small>
                  </div>
                  <p className="mb-1">Added new Semi-Truck: Freightliner Cascadia</p>
                </div>
                <div className="list-group-item py-3">
                  <div className="d-flex w-100 justify-content-between">
                    <h6 className="mb-1">Trip Completed</h6>
                    <small className="text-muted">5 days ago</small>
                  </div>
                  <p className="mb-1">Trip #1234 from Los Angeles to San Francisco completed</p>
                </div>
                <div className="list-group-item py-3">
                  <div className="d-flex w-100 justify-content-between">
                    <h6 className="mb-1">Maintenance Scheduled</h6>
                    <small className="text-muted">1 week ago</small>
                  </div>
                  <p className="mb-1">Scheduled maintenance for Peterbilt 579</p>
                </div>
                <div className="list-group-item py-3">
                  <div className="d-flex w-100 justify-content-between">
                    <h6 className="mb-1">New Load Booked</h6>
                    <small className="text-muted">1 week ago</small>
                  </div>
                  <p className="mb-1">New load booked for Seattle to Portland</p>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;