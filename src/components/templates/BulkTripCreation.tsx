import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, Row, Col, Card, Alert, Table, Badge } from 'react-bootstrap';
import { FaCalendarAlt, FaPlay, FaEye, FaDownload } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  getTemplates,
  createBulkTrips,
  previewBulkTrips
} from '../../services/templateService';
import {
  TripTemplate,
  BulkTripCreation as BulkTripCreationData
} from '../../types/template';
import LoadingSpinner from '../ui/LoadingSpinner';

interface BulkTripCreationProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkTripCreation: React.FC<BulkTripCreationProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [previewLoading, setPreviewLoading] = useState<boolean>(false);
  const [templates, setTemplates] = useState<TripTemplate[]>([]);
  const [preview, setPreview] = useState<any[]>([]);
  const [showPreview, setShowPreview] = useState<boolean>(false);
  
  const [bulkData, setBulkData] = useState<BulkTripCreationData>({
    templateId: '',
    count: 1,
    startDate: new Date().toISOString().split('T')[0],
    frequency: 'daily',
    assignmentStrategy: 'auto'
  });

  useEffect(() => {
    if (show) {
      fetchTemplates();
    }
  }, [show]);

  const fetchTemplates = async () => {
    try {
      const response = await getTemplates(1, 100, { isActive: true });
      setTemplates(response.data.items);
    } catch (error: any) {
      toast.error('Failed to load templates');
    }
  };

  const handleInputChange = (field: keyof BulkTripCreationData, value: any) => {
    setBulkData(prev => ({ ...prev, [field]: value }));
    setShowPreview(false); // Reset preview when data changes
  };

  const handlePreview = async () => {
    if (!bulkData.templateId) {
      toast.error('Please select a template');
      return;
    }

    try {
      setPreviewLoading(true);
      const response = await previewBulkTrips(bulkData);
      setPreview(response.data);
      setShowPreview(true);
    } catch (error: any) {
      toast.error('Failed to generate preview');
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!bulkData.templateId) {
      toast.error('Please select a template');
      return;
    }

    try {
      setLoading(true);
      const response = await createBulkTrips(bulkData);
      toast.success(`Successfully created ${response.data.created} trips`);
      
      if (response.data.failed > 0) {
        toast.warning(`${response.data.failed} trips failed to create`);
      }
      
      onSuccess();
      onHide();
      
      // Reset form
      setBulkData({
        templateId: '',
        count: 1,
        startDate: new Date().toISOString().split('T')[0],
        frequency: 'daily',
        assignmentStrategy: 'auto'
      });
      setPreview([]);
      setShowPreview(false);
    } catch (error: any) {
      toast.error('Failed to create bulk trips');
    } finally {
      setLoading(false);
    }
  };

  const selectedTemplate = templates.find(t => t.id === bulkData.templateId);

  const calculateEndDate = (): string => {
    if (!bulkData.startDate || bulkData.count <= 1) return bulkData.startDate;
    
    const start = new Date(bulkData.startDate);
    const end = new Date(start);
    
    switch (bulkData.frequency) {
      case 'daily':
        end.setDate(start.getDate() + bulkData.count - 1);
        break;
      case 'weekly':
        end.setDate(start.getDate() + (bulkData.count - 1) * 7);
        break;
      case 'monthly':
        end.setMonth(start.getMonth() + bulkData.count - 1);
        break;
    }
    
    return end.toISOString().split('T')[0];
  };

  const getFrequencyLabel = (frequency: string): string => {
    switch (frequency) {
      case 'daily': return 'Daily';
      case 'weekly': return 'Weekly';
      case 'monthly': return 'Monthly';
      default: return frequency;
    }
  };

  const getAssignmentStrategyLabel = (strategy: string): string => {
    switch (strategy) {
      case 'auto': return 'Automatic Assignment';
      case 'manual': return 'Manual Assignment';
      case 'round_robin': return 'Round Robin';
      default: return strategy;
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="xl">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaCalendarAlt className="me-2" />
          Bulk Trip Creation
        </Modal.Title>
      </Modal.Header>
      
      <Modal.Body>
        <Row>
          <Col lg={6}>
            {/* Configuration Form */}
            <Card className="mb-4">
              <Card.Header>
                <h6 className="mb-0">Trip Configuration</h6>
              </Card.Header>
              <Card.Body>
                <Form.Group className="mb-3">
                  <Form.Label>Select Template *</Form.Label>
                  <Form.Select
                    value={bulkData.templateId}
                    onChange={(e) => handleInputChange('templateId', e.target.value)}
                  >
                    <option value="">Choose a template...</option>
                    {templates.map(template => (
                      <option key={template.id} value={template.id}>
                        {template.name} ({template.category})
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Number of Trips *</Form.Label>
                      <Form.Control
                        type="number"
                        min="1"
                        max="100"
                        value={bulkData.count}
                        onChange={(e) => handleInputChange('count', parseInt(e.target.value) || 1)}
                      />
                      <Form.Text className="text-muted">
                        Maximum 100 trips per batch
                      </Form.Text>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Frequency *</Form.Label>
                      <Form.Select
                        value={bulkData.frequency}
                        onChange={(e) => handleInputChange('frequency', e.target.value as any)}
                      >
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Start Date *</Form.Label>
                      <Form.Control
                        type="date"
                        value={bulkData.startDate}
                        onChange={(e) => handleInputChange('startDate', e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>End Date (Calculated)</Form.Label>
                      <Form.Control
                        type="date"
                        value={calculateEndDate()}
                        disabled
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Assignment Strategy</Form.Label>
                  <Form.Select
                    value={bulkData.assignmentStrategy}
                    onChange={(e) => handleInputChange('assignmentStrategy', e.target.value as any)}
                  >
                    <option value="auto">Automatic Assignment</option>
                    <option value="manual">Manual Assignment</option>
                    <option value="round_robin">Round Robin</option>
                  </Form.Select>
                  <Form.Text className="text-muted">
                    How vehicles and drivers should be assigned to trips
                  </Form.Text>
                </Form.Group>

                <div className="d-flex gap-2">
                  <Button 
                    variant="outline-primary" 
                    onClick={handlePreview}
                    disabled={!bulkData.templateId || previewLoading}
                  >
                    {previewLoading ? (
                      <>
                        <LoadingSpinner size="sm" className="me-2" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <FaEye className="me-2" />
                        Preview
                      </>
                    )}
                  </Button>
                </div>
              </Card.Body>
            </Card>

            {/* Template Details */}
            {selectedTemplate && (
              <Card>
                <Card.Header>
                  <h6 className="mb-0">Template Details</h6>
                </Card.Header>
                <Card.Body>
                  <div className="mb-2">
                    <strong>{selectedTemplate.name}</strong>
                    <Badge bg="secondary" className="ms-2">
                      {selectedTemplate.category}
                    </Badge>
                  </div>
                  
                  {selectedTemplate.description && (
                    <p className="text-muted small mb-3">{selectedTemplate.description}</p>
                  )}
                  
                  <Row className="text-center">
                    <Col xs={4}>
                      <div className="small text-muted">Loads</div>
                      <div className="fw-bold">{selectedTemplate.templateData.loads.length}</div>
                    </Col>
                    <Col xs={4}>
                      <div className="small text-muted">Waypoints</div>
                      <div className="fw-bold">{selectedTemplate.templateData.locations.waypoints.length + 2}</div>
                    </Col>
                    <Col xs={4}>
                      <div className="small text-muted">Used</div>
                      <div className="fw-bold">{selectedTemplate.usageCount}x</div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            )}
          </Col>

          <Col lg={6}>
            {/* Preview Section */}
            <Card>
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Trip Preview</h6>
                {showPreview && preview.length > 0 && (
                  <Button variant="outline-secondary" size="sm">
                    <FaDownload className="me-1" />
                    Export
                  </Button>
                )}
              </Card.Header>
              <Card.Body>
                {!showPreview ? (
                  <div className="text-center py-5 text-muted">
                    <FaEye size={48} className="mb-3" />
                    <p>Click "Preview" to see the trips that will be created</p>
                  </div>
                ) : preview.length === 0 ? (
                  <Alert variant="warning">
                    No trips will be created with the current configuration.
                  </Alert>
                ) : (
                  <div>
                    <Alert variant="info" className="mb-3">
                      <strong>{preview.length} trips</strong> will be created from{' '}
                      <strong>{bulkData.startDate}</strong> to{' '}
                      <strong>{calculateEndDate()}</strong> ({getFrequencyLabel(bulkData.frequency)})
                    </Alert>

                    <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                      <Table size="sm" hover>
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>Date</th>
                            <th>Route</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {preview.map((trip, index) => (
                            <tr key={index}>
                              <td>{index + 1}</td>
                              <td>{new Date(trip.scheduledDate).toLocaleDateString()}</td>
                              <td className="small">
                                {trip.origin} → {trip.destination}
                                {trip.waypoints > 0 && (
                                  <Badge bg="light" text="dark" className="ms-1">
                                    +{trip.waypoints}
                                  </Badge>
                                )}
                              </td>
                              <td>
                                <Badge bg={trip.canCreate ? 'success' : 'warning'}>
                                  {trip.canCreate ? 'Ready' : 'Conflict'}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </div>

                    {/* Summary */}
                    <div className="mt-3 pt-3 border-top">
                      <Row className="text-center">
                        <Col xs={4}>
                          <div className="text-success fw-bold">
                            {preview.filter(t => t.canCreate).length}
                          </div>
                          <div className="small text-muted">Ready</div>
                        </Col>
                        <Col xs={4}>
                          <div className="text-warning fw-bold">
                            {preview.filter(t => !t.canCreate).length}
                          </div>
                          <div className="small text-muted">Conflicts</div>
                        </Col>
                        <Col xs={4}>
                          <div className="text-primary fw-bold">
                            {preview.length}
                          </div>
                          <div className="small text-muted">Total</div>
                        </Col>
                      </Row>
                    </div>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Modal.Body>
      
      <Modal.Footer>
        <div className="d-flex justify-content-between w-100">
          <div>
            {showPreview && preview.length > 0 && (
              <small className="text-muted">
                {preview.filter(t => t.canCreate).length} of {preview.length} trips ready to create
              </small>
            )}
          </div>
          
          <div className="d-flex gap-2">
            <Button variant="secondary" onClick={onHide}>
              Cancel
            </Button>
            
            <Button 
              variant="success" 
              onClick={handleCreate}
              disabled={!showPreview || preview.length === 0 || loading}
            >
              {loading ? (
                <>
                  <LoadingSpinner size="sm" className="me-2" />
                  Creating Trips...
                </>
              ) : (
                <>
                  <FaPlay className="me-2" />
                  Create {preview.filter(t => t.canCreate).length} Trips
                </>
              )}
            </Button>
          </div>
        </div>
      </Modal.Footer>
    </Modal>
  );
};

export default BulkTripCreation;