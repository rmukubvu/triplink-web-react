import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Form, InputGroup, Badge, Dropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaPlus, FaSearch, FaEdit, FaEye, FaRoute, FaEllipsisV, FaPlay, FaPause, FaStop } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { getTrips, updateTrip, TripPlanningFilters } from '../../../services/tripService';
import { Trip, TripStatus, TripPriority } from '../../../types/trip';
import { PaginatedResponse } from '../../../types';
import { DEFAULT_PAGE_SIZE } from '../../../config';
import { ProtectedRoute } from '../../../contexts/PermissionContext';
import TripPlanningWizard from '../../../components/trip-planning/TripPlanningWizard';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const TripList: React.FC = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<TripPlanningFilters>({});
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [showPlanningWizard, setShowPlanningWizard] = useState<boolean>(false);
  const [actionLoading, setActionLoading] = useState<{ [key: number]: boolean }>({});

  useEffect(() => {
    fetchTrips();
  }, [currentPage, filters]);

  const fetchTrips = async () => {
    try {
      setLoading(true);
      const response: PaginatedResponse<Trip> = await getTrips(currentPage, DEFAULT_PAGE_SIZE, filters);
      setTrips(response.data.items);
      setTotalPages(response.data.totalPages);
      setTotalItems(response.data.total);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load trips');
      toast.error('Failed to load trips');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchTrips();
  };

  const handleFilterChange = (key: keyof TripPlanningFilters, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value || undefined
    }));
    setCurrentPage(1);
  };

  const handleStatusUpdate = async (tripId: number, newStatus: TripStatus) => {
    try {
      setActionLoading({ ...actionLoading, [tripId]: true });
      await updateTrip(tripId, { status: newStatus });
      toast.success('Trip status updated successfully');
      fetchTrips();
    } catch (error: any) {
      toast.error('Failed to update trip status');
    } finally {
      setActionLoading({ ...actionLoading, [tripId]: false });
    }
  };

  const handleTripCreated = (trip: Trip) => {
    toast.success('Trip created successfully!');
    fetchTrips();
  };

  const getStatusColor = (status: TripStatus): string => {
    switch (status) {
      case TripStatus.DRAFT: return 'secondary';
      case TripStatus.PLANNED: return 'info';
      case TripStatus.ASSIGNED: return 'primary';
      case TripStatus.IN_PROGRESS: return 'warning';
      case TripStatus.COMPLETED: return 'success';
      case TripStatus.CANCELLED: return 'danger';
      case TripStatus.DELAYED: return 'warning';
      default: return 'secondary';
    }
  };

  const getPriorityColor = (priority: TripPriority): string => {
    switch (priority) {
      case TripPriority.LOW: return 'secondary';
      case TripPriority.MEDIUM: return 'info';
      case TripPriority.HIGH: return 'warning';
      case TripPriority.URGENT: return 'danger';
      default: return 'secondary';
    }
  };

  const formatDuration = (minutes: number): string => {
    if (minutes < 60) return `${Math.round(minutes)}m`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = Math.round(minutes % 60);
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
  };

  const getStatusActions = (trip: Trip) => {
    switch (trip.status) {
      case TripStatus.PLANNED:
        return (
          <Dropdown.Item onClick={() => handleStatusUpdate(trip.id, TripStatus.IN_PROGRESS)}>
            <FaPlay className="me-2" /> Start Trip
          </Dropdown.Item>
        );
      case TripStatus.IN_PROGRESS:
        return (
          <>
            <Dropdown.Item onClick={() => handleStatusUpdate(trip.id, TripStatus.COMPLETED)}>
              <FaStop className="me-2" /> Complete Trip
            </Dropdown.Item>
            <Dropdown.Item onClick={() => handleStatusUpdate(trip.id, TripStatus.DELAYED)}>
              <FaPause className="me-2" /> Mark as Delayed
            </Dropdown.Item>
          </>
        );
      default:
        return null;
    }
  };

  if (loading && trips.length === 0) {
    return <LoadingSpinner fullPage />;
  }

  return (
    <ProtectedRoute requiredPermission="trips.read">
      <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Trip Management</h1>
          <Button variant="primary" onClick={() => setShowPlanningWizard(true)}>
            <FaPlus className="me-2" /> Plan New Trip
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-4">
          <Card.Body>
            <Form onSubmit={handleSearch}>
              <Row className="align-items-end">
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>Search</Form.Label>
                    <InputGroup>
                      <Form.Control
                        type="text"
                        placeholder="Search trips..."
                        value={filters.search || ''}
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                      />
                      <Button variant="primary" type="submit">
                        <FaSearch />
                      </Button>
                    </InputGroup>
                  </Form.Group>
                </Col>
                <Col md={2}>
                  <Form.Group>
                    <Form.Label>Status</Form.Label>
                    <Form.Select
                      value={filters.status?.[0] || ''}
                      onChange={(e) => handleFilterChange('status', e.target.value ? [e.target.value as TripStatus] : undefined)}
                    >
                      <option value="">All Status</option>
                      <option value={TripStatus.DRAFT}>Draft</option>
                      <option value={TripStatus.PLANNED}>Planned</option>
                      <option value={TripStatus.ASSIGNED}>Assigned</option>
                      <option value={TripStatus.IN_PROGRESS}>In Progress</option>
                      <option value={TripStatus.COMPLETED}>Completed</option>
                      <option value={TripStatus.CANCELLED}>Cancelled</option>
                      <option value={TripStatus.DELAYED}>Delayed</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={2}>
                  <Form.Group>
                    <Form.Label>Priority</Form.Label>
                    <Form.Select
                      value={filters.priority?.[0] || ''}
                      onChange={(e) => handleFilterChange('priority', e.target.value ? [e.target.value as TripPriority] : undefined)}
                    >
                      <option value="">All Priorities</option>
                      <option value={TripPriority.LOW}>Low</option>
                      <option value={TripPriority.MEDIUM}>Medium</option>
                      <option value={TripPriority.HIGH}>High</option>
                      <option value={TripPriority.URGENT}>Urgent</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={2}>
                  <Form.Group>
                    <Form.Label>Date From</Form.Label>
                    <Form.Control
                      type="date"
                      value={filters.dateFrom || ''}
                      onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={2}>
                  <Form.Group>
                    <Form.Label>Date To</Form.Label>
                    <Form.Control
                      type="date"
                      value={filters.dateTo || ''}
                      onChange={(e) => handleFilterChange('dateTo', e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={1} className="text-end">
                  <span className="text-muted small">
                    {totalItems} trips
                  </span>
                </Col>
              </Row>
            </Form>
          </Card.Body>
        </Card>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {/* Trip Cards */}
        <Row>
          {trips.length > 0 ? (
            trips.map((trip) => (
              <Col lg={6} xl={4} key={trip.id} className="mb-4">
                <Card className="h-100">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h6 className="mb-1">{trip.name}</h6>
                        <div className="d-flex gap-2">
                          <Badge bg={getStatusColor(trip.status)} className="text-capitalize">
                            {trip.status.replace('_', ' ')}
                          </Badge>
                          <Badge bg={getPriorityColor(trip.priority)} className="text-capitalize">
                            {trip.priority}
                          </Badge>
                        </div>
                      </div>
                      <Dropdown>
                        <Dropdown.Toggle variant="light" size="sm">
                          <FaEllipsisV />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item as={Link} to={`/dashboard/trips/${trip.id}`}>
                            <FaEye className="me-2" /> View Details
                          </Dropdown.Item>
                          <Dropdown.Item as={Link} to={`/dashboard/trips/${trip.id}/edit`}>
                            <FaEdit className="me-2" /> Edit Trip
                          </Dropdown.Item>
                          <Dropdown.Divider />
                          {getStatusActions(trip)}
                        </Dropdown.Menu>
                      </Dropdown>
                    </div>

                    <div className="mb-3">
                      <div className="d-flex align-items-center mb-1">
                        <FaRoute className="text-muted me-2" size={14} />
                        <small className="text-muted">Route</small>
                      </div>
                      <div className="small">
                        <strong>From:</strong> {trip.origin.name || trip.origin.address}
                      </div>
                      <div className="small">
                        <strong>To:</strong> {trip.destination.name || trip.destination.address}
                      </div>
                      {trip.waypoints.length > 0 && (
                        <div className="small text-muted">
                          +{trip.waypoints.length} waypoint{trip.waypoints.length !== 1 ? 's' : ''}
                        </div>
                      )}
                    </div>

                    <div className="mb-3">
                      <Row className="text-center">
                        <Col xs={4}>
                          <div className="small text-muted">Distance</div>
                          <div className="fw-bold">{trip.distance.toFixed(1)} km</div>
                        </Col>
                        <Col xs={4}>
                          <div className="small text-muted">Duration</div>
                          <div className="fw-bold">{formatDuration(trip.estimatedDuration)}</div>
                        </Col>
                        <Col xs={4}>
                          <div className="small text-muted">Loads</div>
                          <div className="fw-bold">{trip.loads.length}</div>
                        </Col>
                      </Row>
                    </div>

                    <div className="mb-3">
                      <div className="small text-muted">Scheduled Start</div>
                      <div className="fw-bold">
                        {new Date(trip.scheduledStartTime).toLocaleDateString()} at{' '}
                        {new Date(trip.scheduledStartTime).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </div>
                    </div>

                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        {trip.assignedVehicleId && (
                          <Badge bg="outline-primary" className="me-1">
                            Vehicle Assigned
                          </Badge>
                        )}
                        {trip.assignedDriverId && (
                          <Badge bg="outline-success">
                            Driver Assigned
                          </Badge>
                        )}
                      </div>
                      <Link to={`/dashboard/trips/${trip.id}`} className="btn btn-outline-primary btn-sm">
                        View Details
                      </Link>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col xs={12}>
              <div className="text-center py-5">
                {loading ? (
                  <LoadingSpinner />
                ) : (
                  <div>
                    <FaRoute size={48} className="text-muted mb-3" />
                    <h4>No trips found</h4>
                    <p className="text-muted mb-4">
                      {filters.search || filters.status || filters.priority 
                        ? 'No trips match your current filters.' 
                        : 'Start by planning your first trip.'}
                    </p>
                    <Button variant="primary" onClick={() => setShowPlanningWizard(true)}>
                      <FaPlus className="me-2" /> Plan Your First Trip
                    </Button>
                  </div>
                )}
              </div>
            </Col>
          )}
        </Row>

        {/* Trip Planning Wizard */}
        <TripPlanningWizard
          show={showPlanningWizard}
          onHide={() => setShowPlanningWizard(false)}
          onTripCreated={handleTripCreated}
        />
      </div>
    </ProtectedRoute>
  );
};

export default TripList;