import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Tab, Tabs, Alert, Badge, ProgressBar } from 'react-bootstrap';
import { FaPlus, FaEdit, FaCalendarAlt, FaTimes, FaHistory, FaPlay, FaPause, FaStop, FaDownload, FaRoute } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  getBulkTripOperations,
  getBulkTripCreations,
  formatBulkTripOperationType,
  formatBulkOperationStatus,
  getBulkOperationStatusColor,
  calculateProgress
} from '../../../services/bulkTripService';
import {
  BulkTripOperationResult,
  BulkTripCreation,
  BulkTripOperationType,
  BulkOperationStatus
} from '../../../types/bulkTripOperations';
import { ProtectedRoute } from '../../../contexts/PermissionContext';
import BulkTripCreationWizard from '../../../components/trips/BulkTripCreationWizard';
import BulkTripUpdateWizard from '../../../components/trips/BulkTripUpdateWizard';
import BulkTripAssignmentWizard from '../../../components/trips/BulkTripAssignmentWizard';
import BulkTripCancellationWizard from '../../../components/trips/BulkTripCancellationWizard';
import BulkTripReschedulingWizard from '../../../components/trips/BulkTripReschedulingWizard';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const BulkTripManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('operations');
  const [loading, setLoading] = useState<boolean>(false);
  
  // Data states
  const [operations, setOperations] = useState<BulkTripOperationResult[]>([]);
  const [creations, setCreations] = useState<BulkTripCreation[]>([]);
  
  // Modal states
  const [showCreationWizard, setShowCreationWizard] = useState<boolean>(false);
  const [showUpdateWizard, setShowUpdateWizard] = useState<boolean>(false);
  const [showAssignmentWizard, setShowAssignmentWizard] = useState<boolean>(false);
  const [showCancellationWizard, setShowCancellationWizard] = useState<boolean>(false);
  const [showReschedulingWizard, setShowReschedulingWizard] = useState<boolean>(false);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      setLoading(true);
      if (activeTab === 'operations') {
        const operationsRes = await getBulkTripOperations(1, 20);
        setOperations(operationsRes.data.items);
      } else if (activeTab === 'creations') {
        const creationsRes = await getBulkTripCreations(1, 20);
        setCreations(creationsRes.data.items);
      }
    } catch (error: any) {
      toast.error('Failed to load bulk trip operations data');
    } finally {
      setLoading(false);
    }
  };

  const handleWizardSuccess = () => {
    fetchData();
    setShowCreationWizard(false);
    setShowUpdateWizard(false);
    setShowAssignmentWizard(false);
    setShowCancellationWizard(false);
    setShowReschedulingWizard(false);
  };

  const renderQuickActions = () => (
    <Card className="mb-4">
      <Card.Header>
        <h6 className="mb-0">Quick Actions</h6>
      </Card.Header>
      <Card.Body>
        <Row>
          <Col md={2} className="mb-3">
            <Card className="h-100 border text-center">
              <Card.Body className="d-flex flex-column justify-content-center">
                <FaPlus size={32} className="text-primary mb-2" />
                <h6>Create Trips</h6>
                <p className="small text-muted mb-3">Create multiple trips at once</p>
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => setShowCreationWizard(true)}
                >
                  Start Creation
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={2} className="mb-3">
            <Card className="h-100 border text-center">
              <Card.Body className="d-flex flex-column justify-content-center">
                <FaEdit size={32} className="text-success mb-2" />
                <h6>Bulk Update</h6>
                <p className="small text-muted mb-3">Update multiple trip properties</p>
                <Button 
                  variant="success" 
                  size="sm"
                  onClick={() => setShowUpdateWizard(true)}
                >
                  Start Update
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={2} className="mb-3">
            <Card className="h-100 border text-center">
              <Card.Body className="d-flex flex-column justify-content-center">
                <FaRoute size={32} className="text-info mb-2" />
                <h6>Assign Resources</h6>
                <p className="small text-muted mb-3">Assign drivers and vehicles</p>
                <Button 
                  variant="info" 
                  size="sm"
                  onClick={() => setShowAssignmentWizard(true)}
                >
                  Start Assignment
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={2} className="mb-3">
            <Card className="h-100 border text-center">
              <Card.Body className="d-flex flex-column justify-content-center">
                <FaTimes size={32} className="text-danger mb-2" />
                <h6>Cancel Trips</h6>
                <p className="small text-muted mb-3">Cancel multiple trips with notifications</p>
                <Button 
                  variant="danger" 
                  size="sm"
                  onClick={() => setShowCancellationWizard(true)}
                >
                  Start Cancellation
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={2} className="mb-3">
            <Card className="h-100 border text-center">
              <Card.Body className="d-flex flex-column justify-content-center">
                <FaCalendarAlt size={32} className="text-warning mb-2" />
                <h6>Reschedule</h6>
                <p className="small text-muted mb-3">Reschedule multiple trips</p>
                <Button 
                  variant="warning" 
                  size="sm"
                  onClick={() => setShowReschedulingWizard(true)}
                >
                  Start Reschedule
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );

  const renderOperationsTab = () => (
    <div>
      {loading ? (
        <div className="text-center py-5">
          <LoadingSpinner />
        </div>
      ) : operations.length === 0 ? (
        <Card>
          <Card.Body className="text-center py-5">
            <FaHistory size={48} className="text-muted mb-3" />
            <h5>No Bulk Operations</h5>
            <p className="text-muted">Start your first bulk trip operation using the quick actions above.</p>
          </Card.Body>
        </Card>
      ) : (
        <div>
          {operations.map((operation) => (
            <Card key={operation.id} className="mb-3">
              <Card.Header className="d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center">
                  <Badge bg={getBulkOperationStatusColor(operation.status)} className="me-2">
                    {formatBulkOperationStatus(operation.status)}
                  </Badge>
                  <h6 className="mb-0">{formatBulkTripOperationType(operation.operationType)}</h6>
                </div>
                <div className="d-flex gap-2">
                  {operation.status === BulkOperationStatus.RUNNING && (
                    <Button variant="outline-warning" size="sm">
                      <FaPause />
                    </Button>
                  )}
                  {operation.status === BulkOperationStatus.PAUSED && (
                    <Button variant="outline-success" size="sm">
                      <FaPlay />
                    </Button>
                  )}
                  {(operation.status === BulkOperationStatus.RUNNING || operation.status === BulkOperationStatus.PAUSED) && (
                    <Button variant="outline-danger" size="sm">
                      <FaStop />
                    </Button>
                  )}
                  {operation.status === BulkOperationStatus.COMPLETED && (
                    <Button variant="outline-primary" size="sm">
                      <FaDownload />
                    </Button>
                  )}
                </div>
              </Card.Header>
              <Card.Body>
                <Row className="mb-3">
                  <Col md={8}>
                    <div className="mb-2">
                      <strong>Progress:</strong> {operation.processedItems} of {operation.totalItems} trips
                    </div>
                    <ProgressBar 
                      now={calculateProgress(operation.processedItems, operation.totalItems)}
                      label={`${calculateProgress(operation.processedItems, operation.totalItems)}%`}
                      variant={operation.status === BulkOperationStatus.COMPLETED ? 'success' : 'primary'}
                    />
                  </Col>
                  <Col md={4}>
                    <div className="text-end">
                      <div className="small text-muted">Started</div>
                      <div>{new Date(operation.startedAt).toLocaleString()}</div>
                      {operation.completedAt && (
                        <>
                          <div className="small text-muted mt-2">Completed</div>
                          <div>{new Date(operation.completedAt).toLocaleString()}</div>
                        </>
                      )}
                    </div>
                  </Col>
                </Row>
                <Row className="text-center">
                  <Col xs={3}>
                    <div className="text-success fw-bold">{operation.successfulItems}</div>
                    <div className="small text-muted">Successful</div>
                  </Col>
                  <Col xs={3}>
                    <div className="text-danger fw-bold">{operation.failedItems}</div>
                    <div className="small text-muted">Failed</div>
                  </Col>
                  <Col xs={3}>
                    <div className="text-warning fw-bold">{operation.totalItems - operation.processedItems}</div>
                    <div className="small text-muted">Pending</div>
                  </Col>
                  <Col xs={3}>
                    <div className="text-primary fw-bold">{operation.progress}%</div>
                    <div className="small text-muted">Complete</div>
                  </Col>
                </Row>
                {operation.errors.length > 0 && (
                  <Alert variant="danger" className="mt-3 mb-0">
                    <strong>{operation.errors.length} errors occurred:</strong>
                    <ul className="mb-0 mt-2">
                      {operation.errors.slice(0, 3).map((error, index) => (
                        <li key={index}>{error.error}</li>
                      ))}
                      {operation.errors.length > 3 && (
                        <li>... and {operation.errors.length - 3} more</li>
                      )}
                    </ul>
                  </Alert>
                )}
                {operation.summary.financialImpact && (
                  <Alert variant="info" className="mt-3 mb-0">
                    <strong>Financial Impact:</strong>
                    <div className="mt-2">
                      <div>Revenue Impact: ${operation.summary.financialImpact.totalRevenue.toLocaleString()}</div>
                      {operation.summary.financialImpact.refundsIssued > 0 && (
                        <div>Refunds Issued: ${operation.summary.financialImpact.refundsIssued.toLocaleString()}</div>
                      )}
                      {operation.summary.financialImpact.additionalCosts > 0 && (
                        <div>Additional Costs: ${operation.summary.financialImpact.additionalCosts.toLocaleString()}</div>
                      )}
                    </div>
                  </Alert>
                )}
              </Card.Body>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  const renderCreationsTab = () => (
    <div>
      {loading ? (
        <div className="text-center py-5">
          <LoadingSpinner />
        </div>
      ) : creations.length === 0 ? (
        <Card>
          <Card.Body className="text-center py-5">
            <FaPlus size={48} className="text-muted mb-3" />
            <h5>No Trip Creations</h5>
            <p className="text-muted">Your bulk trip creation history will appear here.</p>
            <Button variant="primary" onClick={() => setShowCreationWizard(true)}>
              <FaPlus className="me-2" />
              Create Trips
            </Button>
          </Card.Body>
        </Card>
      ) : (
        <div>
          {creations.map((creation) => (
            <Card key={creation.id} className="mb-3">
              <Card.Header className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="mb-0">{creation.name}</h6>
                  <small className="text-muted">Created {new Date(creation.createdAt).toLocaleString()}</small>
                </div>
                <Badge bg={getBulkOperationStatusColor(creation.status as BulkOperationStatus)}>
                  {formatBulkOperationStatus(creation.status as BulkOperationStatus)}
                </Badge>
              </Card.Header>
              <Card.Body>
                <Row className="mb-3">
                  <Col md={8}>
                    <div className="mb-2">
                      <strong>Progress:</strong> {creation.processedTrips} of {creation.totalTrips} trips
                    </div>
                    <ProgressBar 
                      now={calculateProgress(creation.processedTrips, creation.totalTrips)}
                      label={`${calculateProgress(creation.processedTrips, creation.totalTrips)}%`}
                      variant={creation.status === 'completed' ? 'success' : 'primary'}
                    />
                  </Col>
                  <Col md={4}>
                    <div className="text-end">
                      <div className="small text-muted">Total Trips</div>
                      <div className="fw-bold">{creation.totalTrips}</div>
                      {creation.completedAt && (
                        <>
                          <div className="small text-muted mt-2">Completed</div>
                          <div>{new Date(creation.completedAt).toLocaleString()}</div>
                        </>
                      )}
                    </div>
                  </Col>
                </Row>
                <Row className="text-center">
                  <Col xs={4}>
                    <div className="text-success fw-bold">{creation.successfulTrips}</div>
                    <div className="small text-muted">Successful</div>
                  </Col>
                  <Col xs={4}>
                    <div className="text-danger fw-bold">{creation.failedTrips}</div>
                    <div className="small text-muted">Failed</div>
                  </Col>
                  <Col xs={4}>
                    <div className="text-warning fw-bold">{creation.errors.length}</div>
                    <div className="small text-muted">Errors</div>
                  </Col>
                </Row>
                {creation.errors.length > 0 && (
                  <Alert variant="warning" className="mt-3 mb-0">
                    <strong>Creation Issues:</strong>
                    <ul className="mb-0 mt-2">
                      {creation.errors.slice(0, 3).map((error, index) => (
                        <li key={index}>
                          {error.tripId ? `Trip ${error.tripId}` : `Row ${error.row}`}: {error.error}
                        </li>
                      ))}
                      {creation.errors.length > 3 && (
                        <li>... and {creation.errors.length - 3} more issues</li>
                      )}
                    </ul>
                  </Alert>
                )}
              </Card.Body>
              {creation.status === 'completed' && (
                <Card.Footer>
                  <div className="d-flex gap-2">
                    <Button variant="outline-primary" size="sm">
                      <FaDownload className="me-1" />
                      Download Results
                    </Button>
                    <Button variant="outline-secondary" size="sm">
                      <FaHistory className="me-1" />
                      View Details
                    </Button>
                  </div>
                </Card.Footer>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  const renderTemplatesTab = () => (
    <Card>
      <Card.Header>
        <div className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">Trip Templates</h6>
          <Button variant="outline-primary" size="sm">
            <FaPlus className="me-1" />
            New Template
          </Button>
        </div>
      </Card.Header>
      <Card.Body>
        <Alert variant="info">
          Trip templates feature will be implemented here. This will allow users to create and manage reusable trip configurations.
        </Alert>
      </Card.Body>
    </Card>
  );

  const renderAnalyticsTab = () => (
    <Card>
      <Card.Header>
        <div className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">Bulk Operations Analytics</h6>
        </div>
      </Card.Header>
      <Card.Body>
        <Alert variant="info">
          Analytics dashboard will be implemented here. This will show performance metrics, success rates, and operational insights for bulk trip operations.
        </Alert>
      </Card.Body>
    </Card>
  );

  return (
    <ProtectedRoute requiredPermission="trips.bulk">
      <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Bulk Trip Management</h1>
          <div className="d-flex gap-2">
            <Button variant="outline-secondary">
              <FaDownload className="me-2" />
              Export Data
            </Button>
            <Button variant="outline-info">
              <FaHistory className="me-2" />
              View History
            </Button>
          </div>
        </div>

        {/* Quick Actions */}
        {renderQuickActions()}

        {/* Main Content Tabs */}
        <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k || 'operations')} className="mb-4">
          <Tab eventKey="operations" title="Operations">
            {renderOperationsTab()}
          </Tab>
          <Tab eventKey="creations" title="Trip Creations">
            {renderCreationsTab()}
          </Tab>
          <Tab eventKey="templates" title="Templates">
            {renderTemplatesTab()}
          </Tab>
          <Tab eventKey="analytics" title="Analytics">
            {renderAnalyticsTab()}
          </Tab>
        </Tabs>

        {/* Wizards */}
        <BulkTripCreationWizard
          show={showCreationWizard}
          onHide={() => setShowCreationWizard(false)}
          onSuccess={handleWizardSuccess}
        />
        <BulkTripUpdateWizard
          show={showUpdateWizard}
          onHide={() => setShowUpdateWizard(false)}
          onSuccess={handleWizardSuccess}
        />
        <BulkTripAssignmentWizard
          show={showAssignmentWizard}
          onHide={() => setShowAssignmentWizard(false)}
          onSuccess={handleWizardSuccess}
        />
        <BulkTripCancellationWizard
          show={showCancellationWizard}
          onHide={() => setShowCancellationWizard(false)}
          onSuccess={handleWizardSuccess}
        />
        <BulkTripReschedulingWizard
          show={showReschedulingWizard}
          onHide={() => setShowReschedulingWizard(false)}
          onSuccess={handleWizardSuccess}
        />
      </div>
    </ProtectedRoute>
  );
};

export default BulkTripManagement;