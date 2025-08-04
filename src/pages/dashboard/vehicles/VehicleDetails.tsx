import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Card, Row, Col, Button, Badge } from 'react-bootstrap';
import { FaEdit, FaTrash, FaArrowLeft, FaCalendarAlt, FaFileInvoice } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { getVehicleById, deleteVehicle } from '../../../services/vehicleService';
import { Vehicle } from '../../../types';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const VehicleDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState<boolean>(false);

  useEffect(() => {
    if (id) {
      fetchVehicleDetails(parseInt(id));
    }
  }, [id]);

  const fetchVehicleDetails = async (vehicleId: number) => {
    try {
      setLoading(true);
      const response = await getVehicleById(vehicleId);
      setVehicle(response.data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load vehicle details');
      toast.error('Failed to load vehicle details');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteVehicle = async () => {
    if (!vehicle) return;
    
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      try {
        setDeleteLoading(true);
        await deleteVehicle(vehicle.id);
        toast.success('Vehicle deleted successfully');
        navigate('/dashboard/vehicles');
      } catch (err: any) {
        toast.error(err.message || 'Failed to delete vehicle');
      } finally {
        setDeleteLoading(false);
      }
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge bg="success">Active</Badge>;
      case 'maintenance':
        return <Badge bg="warning">Maintenance</Badge>;
      case 'inactive':
        return <Badge bg="danger">Inactive</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  if (error || !vehicle) {
    return (
      <div className="text-center py-5">
        <h3 className="text-danger">Error Loading Vehicle</h3>
        <p>{error || 'Vehicle not found'}</p>
        <Button variant="primary" onClick={() => navigate('/dashboard/vehicles')}>
          Back to Vehicles
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center">
          <Button
            variant="outline-secondary"
            className="me-3"
            onClick={() => navigate('/dashboard/vehicles')}
          >
            <FaArrowLeft />
          </Button>
          <h1 className="mb-0">Vehicle Details</h1>
        </div>
        <div className="d-flex gap-2">
          <Link to={`/dashboard/vehicles/${vehicle.id}/edit`} className="btn btn-primary">
            <FaEdit className="me-2" /> Edit
          </Link>
          <Button variant="danger" onClick={handleDeleteVehicle} disabled={deleteLoading}>
            {deleteLoading ? <LoadingSpinner size="sm" /> : <><FaTrash className="me-2" /> Delete</>}
          </Button>
        </div>
      </div>

      <Row>
        <Col lg={4} className="mb-4">
          <Card>
            <Card.Body className="text-center">
              {vehicle.imageUrl ? (
                <img
                  src={vehicle.imageUrl}
                  alt={`${vehicle.make} ${vehicle.model}`}
                  className="img-fluid rounded mb-3"
                  style={{ maxHeight: '250px', objectFit: 'cover' }}
                />
              ) : (
                <div className="vehicle-placeholder mb-3">
                  <FaCalendarAlt size={64} className="text-muted" />
                </div>
              )}
              <h3>{vehicle.make} {vehicle.model}</h3>
              <p className="text-muted mb-2">{vehicle.year} • {vehicle.type}</p>
              <div className="mb-3">{getStatusBadge(vehicle.status)}</div>
              <p className="mb-0">
                <strong>License Plate:</strong> {vehicle.licensePlate}
              </p>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Vehicle Information</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6} className="mb-3">
                  <p className="mb-1 text-muted">Vehicle Type</p>
                  <p className="mb-0 fw-bold">{vehicle.type}</p>
                </Col>
                <Col md={6} className="mb-3">
                  <p className="mb-1 text-muted">Make</p>
                  <p className="mb-0 fw-bold">{vehicle.make}</p>
                </Col>
                <Col md={6} className="mb-3">
                  <p className="mb-1 text-muted">Model</p>
                  <p className="mb-0 fw-bold">{vehicle.model}</p>
                </Col>
                <Col md={6} className="mb-3">
                  <p className="mb-1 text-muted">Year</p>
                  <p className="mb-0 fw-bold">{vehicle.year}</p>
                </Col>
                <Col md={6} className="mb-3">
                  <p className="mb-1 text-muted">License Plate</p>
                  <p className="mb-0 fw-bold">{vehicle.licensePlate}</p>
                </Col>
                <Col md={6} className="mb-3">
                  <p className="mb-1 text-muted">VIN</p>
                  <p className="mb-0 fw-bold">{vehicle.vin}</p>
                </Col>
                <Col md={6} className="mb-3">
                  <p className="mb-1 text-muted">Capacity</p>
                  <p className="mb-0 fw-bold">{vehicle.capacity} tons</p>
                </Col>
                <Col md={6} className="mb-3">
                  <p className="mb-1 text-muted">Status</p>
                  <p className="mb-0">{getStatusBadge(vehicle.status)}</p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
          
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Recent Trips</h5>
              <Button variant="outline-primary" size="sm">
                View All Trips
              </Button>
            </Card.Header>
            <Card.Body>
              <div className="list-group">
                <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="mb-1">Los Angeles to San Francisco</h6>
                    <p className="mb-0 text-muted small">
                      <FaCalendarAlt className="me-1" /> July 15, 2025 - July 16, 2025
                    </p>
                  </div>
                  <Badge bg="success">Completed</Badge>
                </div>
                <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="mb-1">San Francisco to Seattle</h6>
                    <p className="mb-0 text-muted small">
                      <FaCalendarAlt className="me-1" /> July 10, 2025 - July 12, 2025
                    </p>
                  </div>
                  <Badge bg="success">Completed</Badge>
                </div>
                <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="mb-1">Seattle to Portland</h6>
                    <p className="mb-0 text-muted small">
                      <FaCalendarAlt className="me-1" /> July 5, 2025 - July 6, 2025
                    </p>
                  </div>
                  <Badge bg="success">Completed</Badge>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default VehicleDetails;