import React, { useState, useEffect } from 'react';
import { Card, Button, Table, Badge, Alert, Modal, Form, Row, Col } from 'react-bootstrap';
import { FaClock, FaPlay, FaPause, FaStop, FaEdit, FaCalendarAlt, FaHistory } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  getRecurringTrips,
  pauseRecurringTrips,
  resumeRecurringTrips,
  stopRecurringTrips,
  calculateNextOccurrence,
  getRecurringFrequencyLabel
} from '../../services/templateService';
import { TripTemplate } from '../../types/template';
import LoadingSpinner from '../ui/LoadingSpinner';

interface RecurringTripsManagerProps {
  template: TripTemplate;
  onUpdate: () => void;
}

interface RecurringTrip {
  id: string;
  templateId: string;
  scheduledDate: string;
  status: 'scheduled' | 'created' | 'failed' | 'skipped';
  tripId?: string;
  error?: string;
  createdAt: string;
}

const RecurringTripsManager: React.FC<RecurringTripsManagerProps> = ({
  template,
  onUpdate
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [recurringTrips, setRecurringTrips] = useState<RecurringTrip[]>([]);
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [showHistoryModal, setShowHistoryModal] = useState<boolean>(false);

  useEffect(() => {
    if (template.recurringSettings?.isRecurring) {
      fetchRecurringTrips();
    }
  }, [template.id]);

  const fetchRecurringTrips = async () => {
    try {
      setLoading(true);
      const response = await getRecurringTrips(template.id);
      setRecurringTrips(response.data);
    } catch (error: any) {
      toast.error('Failed to load recurring trips');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (action: 'pause' | 'resume' | 'stop') => {
    try {
      setLoading(true);
      
      switch (action) {
        case 'pause':
          await pauseRecurringTrips(template.id);
          toast.success('Recurring trips paused');
          break;
        case 'resume':
          await resumeRecurringTrips(template.id);
          toast.success('Recurring trips resumed');
          break;
        case 'stop':
          await stopRecurringTrips(template.id);
          toast.success('Recurring trips stopped');
          break;
      }
      
      onUpdate();
      fetchRecurringTrips();
    } catch (error: any) {
      toast.error(`Failed to ${action} recurring trips`);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'scheduled':
        return <Badge bg="info">Scheduled</Badge>;
      case 'created':
        return <Badge bg="success">Created</Badge>;
      case 'failed':
        return <Badge bg="danger">Failed</Badge>;
      case 'skipped':
        return <Badge bg="warning">Skipped</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const getNextOccurrence = () => {
    if (!template.recurringSettings) return null;
    return calculateNextOccurrence(template.recurringSettings);
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (dateString: string): string => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!template.recurringSettings?.isRecurring) {
    return (
      <Alert variant="info">
        This template is not configured for recurring trips.
      </Alert>
    );
  }

  const nextOccurrence = getNextOccurrence();
  const upcomingTrips = recurringTrips.filter(trip => 
    trip.status === 'scheduled' && new Date(trip.scheduledDate) > new Date()
  ).slice(0, 5);

  return (
    <div>
      {/* Recurring Settings Overview */}
      <Card className="mb-4">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">
            <FaClock className="me-2" />
            Recurring Schedule
          </h6>
          <div className="d-flex gap-2">
            <Button variant="outline-secondary" size="sm" onClick={() => setShowEditModal(true)}>
              <FaEdit className="me-1" />
              Edit
            </Button>
            <Button variant="outline-info" size="sm" onClick={() => setShowHistoryModal(true)}>
              <FaHistory className="me-1" />
              History
            </Button>
          </div>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <div className="mb-3">
                <strong>Frequency:</strong> {getRecurringFrequencyLabel(template.recurringSettings.frequency)}
                {template.recurringSettings.interval > 1 && (
                  <span> (Every {template.recurringSettings.interval})</span>
                )}
              </div>
              
              <div className="mb-3">
                <strong>Start Date:</strong> {formatDate(template.recurringSettings.startDate)}
              </div>
              
              {template.recurringSettings.endDate && (
                <div className="mb-3">
                  <strong>End Date:</strong> {formatDate(template.recurringSettings.endDate)}
                </div>
              )}
            </Col>
            
            <Col md={6}>
              {nextOccurrence && (
                <div className="mb-3">
                  <strong>Next Occurrence:</strong>
                  <div className="text-primary">
                    {formatDate(nextOccurrence.toISOString())} at {formatTime(nextOccurrence.toISOString())}
                  </div>
                </div>
              )}
              
              <div className="mb-3">
                <strong>Auto Assignment:</strong> {template.recurringSettings.autoAssign ? 'Enabled' : 'Disabled'}
              </div>
              
              <div className="mb-3">
                <strong>Skip Holidays:</strong> {template.recurringSettings.skipHolidays ? 'Yes' : 'No'}
              </div>
            </Col>
          </Row>
          
          {/* Action Buttons */}
          <div className="d-flex gap-2 mt-3">
            <Button 
              variant="success" 
              size="sm"
              onClick={() => handleAction('resume')}
              disabled={loading}
            >
              <FaPlay className="me-1" />
              Resume
            </Button>
            <Button 
              variant="warning" 
              size="sm"
              onClick={() => handleAction('pause')}
              disabled={loading}
            >
              <FaPause className="me-1" />
              Pause
            </Button>
            <Button 
              variant="danger" 
              size="sm"
              onClick={() => handleAction('stop')}
              disabled={loading}
            >
              <FaStop className="me-1" />
              Stop
            </Button>
          </div>
        </Card.Body>
      </Card>

      {/* Upcoming Trips */}
      <Card className="mb-4">
        <Card.Header>
          <h6 className="mb-0">
            <FaCalendarAlt className="me-2" />
            Upcoming Trips ({upcomingTrips.length})
          </h6>
        </Card.Header>
        <Card.Body>
          {loading ? (
            <div className="text-center py-3">
              <LoadingSpinner />
            </div>
          ) : upcomingTrips.length === 0 ? (
            <Alert variant="info" className="mb-0">
              No upcoming trips scheduled.
            </Alert>
          ) : (
            <Table responsive size="sm">
              <thead>
                <tr>
                  <th>Scheduled Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {upcomingTrips.map((trip) => (
                  <tr key={trip.id}>
                    <td>{formatDate(trip.scheduledDate)}</td>
                    <td>{formatTime(trip.scheduledDate)}</td>
                    <td>{getStatusBadge(trip.status)}</td>
                    <td>
                      <Button variant="outline-primary" size="sm">
                        View Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      {/* Statistics */}
      <Card>
        <Card.Header>
          <h6 className="mb-0">Statistics</h6>
        </Card.Header>
        <Card.Body>
          <Row className="text-center">
            <Col xs={3}>
              <div className="text-primary fw-bold fs-4">
                {recurringTrips.length}
              </div>
              <div className="small text-muted">Total Scheduled</div>
            </Col>
            <Col xs={3}>
              <div className="text-success fw-bold fs-4">
                {recurringTrips.filter(t => t.status === 'created').length}
              </div>
              <div className="small text-muted">Created</div>
            </Col>
            <Col xs={3}>
              <div className="text-warning fw-bold fs-4">
                {recurringTrips.filter(t => t.status === 'scheduled').length}
              </div>
              <div className="small text-muted">Pending</div>
            </Col>
            <Col xs={3}>
              <div className="text-danger fw-bold fs-4">
                {recurringTrips.filter(t => t.status === 'failed').length}
              </div>
              <div className="small text-muted">Failed</div>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Edit Recurring Settings Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Edit Recurring Settings</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Alert variant="info">
            Recurring settings editor will be implemented here.
          </Alert>
          
          <Form>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Frequency</Form.Label>
                  <Form.Select value={template.recurringSettings.frequency} disabled>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Interval</Form.Label>
                  <Form.Control 
                    type="number" 
                    value={template.recurringSettings.interval} 
                    disabled 
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Start Date</Form.Label>
                  <Form.Control 
                    type="date" 
                    value={template.recurringSettings.startDate.split('T')[0]} 
                    disabled 
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>End Date</Form.Label>
                  <Form.Control 
                    type="date" 
                    value={template.recurringSettings.endDate?.split('T')[0] || ''} 
                    disabled 
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Form.Check
              type="checkbox"
              label="Auto-assign vehicles and drivers"
              checked={template.recurringSettings.autoAssign}
              disabled
              className="mb-2"
            />
            
            <Form.Check
              type="checkbox"
              label="Skip holidays"
              checked={template.recurringSettings.skipHolidays}
              disabled
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            Close
          </Button>
          <Button variant="primary" disabled>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      {/* History Modal */}
      <Modal show={showHistoryModal} onHide={() => setShowHistoryModal(false)} size="xl">
        <Modal.Header closeButton>
          <Modal.Title>Recurring Trips History</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Scheduled Date</th>
                  <th>Status</th>
                  <th>Trip ID</th>
                  <th>Created At</th>
                  <th>Error</th>
                </tr>
              </thead>
              <tbody>
                {recurringTrips.map((trip) => (
                  <tr key={trip.id}>
                    <td>{formatDate(trip.scheduledDate)}</td>
                    <td>{getStatusBadge(trip.status)}</td>
                    <td>
                      {trip.tripId ? (
                        <Button variant="link" size="sm" className="p-0">
                          {trip.tripId}
                        </Button>
                      ) : (
                        <span className="text-muted">-</span>
                      )}
                    </td>
                    <td>{formatDate(trip.createdAt)}</td>
                    <td>
                      {trip.error ? (
                        <span className="text-danger small">{trip.error}</span>
                      ) : (
                        <span className="text-muted">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowHistoryModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default RecurringTripsManager;