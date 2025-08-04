import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Tab, Tabs, Alert, Badge, ProgressBar } from 'react-bootstrap';
import { FaUpload, FaRoute, FaEdit, FaDollarSign, FaFileAlt, FaHistory, FaPlay, FaPause, FaStop, FaDownload, FaBoxes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  getBulkLoadOperations,
  getBulkLoadImports,
  formatBulkLoadOperationType,
  formatBulkOperationStatus,
  getBulkOperationStatusColor,
  calculateProgress
} from '../../../services/bulkLoadService';
import {
  BulkLoadOperationResult,
  BulkLoadImport,
  BulkLoadOperationType,
  BulkOperationStatus
} from '../../../types/bulkLoadOperations';
import { ProtectedRoute } from '../../../contexts/PermissionContext';
import BulkLoadImportWizard from '../../../components/loads/BulkLoadImportWizard';
import BulkLoadAssignmentWizard from '../../../components/loads/BulkLoadAssignmentWizard';
import BulkLoadUpdateWizard from '../../../components/loads/BulkLoadUpdateWizard';
import BulkLoadPricingWizard from '../../../components/loads/BulkLoadPricingWizard';
import BulkLoadDocumentationWizard from '../../../components/loads/BulkLoadDocumentationWizard';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const BulkLoadManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('operations');
  const [loading, setLoading] = useState<boolean>(false);
  
  // Data states
  const [operations, setOperations] = useState<BulkLoadOperationResult[]>([]);
  const [imports, setImports] = useState<BulkLoadImport[]>([]);
  
  // Modal states
  const [showImportWizard, setShowImportWizard] = useState<boolean>(false);
  const [showAssignmentWizard, setShowAssignmentWizard] = useState<boolean>(false);
  const [showUpdateWizard, setShowUpdateWizard] = useState<boolean>(false);
  const [showPricingWizard, setShowPricingWizard] = useState<boolean>(false);
  const [showDocumentationWizard, setShowDocumentationWizard] = useState<boolean>(false);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      setLoading(true);
      if (activeTab === 'operations') {
        const operationsRes = await getBulkLoadOperations(1, 20);
        setOperations(operationsRes.data.items);
      } else if (activeTab === 'imports') {
        const importsRes = await getBulkLoadImports(1, 20);
        setImports(importsRes.data.items);
      }
    } catch (error: any) {
      toast.error('Failed to load bulk load operations data');
    } finally {
      setLoading(false);
    }
  };

  const handleWizardSuccess = () => {
    fetchData();
    setShowImportWizard(false);
    setShowAssignmentWizard(false);
    setShowUpdateWizard(false);
    setShowPricingWizard(false);
    setShowDocumentationWizard(false);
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
                <FaUpload size={32} className="text-primary mb-2" />
                <h6>Import Loads</h6>
                <p className="small text-muted mb-3">Upload CSV/Excel file to add multiple loads</p>
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => setShowImportWizard(true)}
                >
                  Start Import
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={2} className="mb-3">
            <Card className="h-100 border text-center">
              <Card.Body className="d-flex flex-column justify-content-center">
                <FaRoute size={32} className="text-success mb-2" />
                <h6>Assign to Trips</h6>
                <p className="small text-muted mb-3">Assign multiple loads to trips</p>
                <Button 
                  variant="success" 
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
                <FaEdit size={32} className="text-info mb-2" />
                <h6>Bulk Update</h6>
                <p className="small text-muted mb-3">Update multiple load properties</p>
                <Button 
                  variant="info" 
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
                <FaDollarSign size={32} className="text-warning mb-2" />
                <h6>Update Pricing</h6>
                <p className="small text-muted mb-3">Update pricing for multiple loads</p>
                <Button 
                  variant="warning" 
                  size="sm"
                  onClick={() => setShowPricingWizard(true)}
                >
                  Update Pricing
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={2} className="mb-3">
            <Card className="h-100 border text-center">
              <Card.Body className="d-flex flex-column justify-content-center">
                <FaFileAlt size={32} className="text-danger mb-2" />
                <h6>Documentation</h6>
                <p className="small text-muted mb-3">Generate or update load documents</p>
                <Button 
                  variant="danger" 
                  size="sm"
                  onClick={() => setShowDocumentationWizard(true)}
                >
                  Manage Docs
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
            <p className="text-muted">Start your first bulk load operation using the quick actions above.</p>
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
                  <h6 className="mb-0">{formatBulkLoadOperationType(operation.operationType)}</h6>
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
                      <strong>Progress:</strong> {operation.processedItems} of {operation.totalItems} loads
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
                      <div>Total Value: ${operation.summary.financialImpact.totalValue.toLocaleString()}</div>
                      {operation.summary.financialImpact.pricingChanges !== 0 && (
                        <div>Pricing Changes: ${operation.summary.financialImpact.pricingChanges.toLocaleString()}</div>
                      )}
                      {operation.summary.financialImpact.additionalRevenue > 0 && (
                        <div>Additional Revenue: ${operation.summary.financialImpact.additionalRevenue.toLocaleString()}</div>
                      )}
                    </div>
                  </Alert>
                )}
                {operation.summary.operationalImpact && (
                  <Alert variant="success" className="mt-3 mb-0">
                    <strong>Operational Impact:</strong>
                    <div className="mt-2">
                      <div>Route Optimizations: {operation.summary.operationalImpact.routeOptimizations}</div>
                      <div>Consolidated Loads: {operation.summary.operationalImpact.consolidatedLoads}</div>
                      <div>Capacity Utilization: {operation.summary.operationalImpact.capacityUtilization.toFixed(1)}%</div>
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

  const renderImportsTab = () => (
    <div>
      {loading ? (
        <div className="text-center py-5">
          <LoadingSpinner />
        </div>
      ) : imports.length === 0 ? (
        <Card>
          <Card.Body className="text-center py-5">
            <FaUpload size={48} className="text-muted mb-3" />
            <h5>No Import History</h5>
            <p className="text-muted">Your load import history will appear here.</p>
            <Button variant="primary" onClick={() => setShowImportWizard(true)}>
              <FaUpload className="me-2" />
              Start Import
            </Button>
          </Card.Body>
        </Card>
      ) : (
        <div>
          {imports.map((importOp) => (
            <Card key={importOp.id} className="mb-3">
              <Card.Header className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="mb-0">{importOp.fileName}</h6>
                  <small className="text-muted">Uploaded {new Date(importOp.uploadedAt).toLocaleString()}</small>
                </div>
                <Badge bg={getBulkOperationStatusColor(importOp.status as BulkOperationStatus)}>
                  {formatBulkOperationStatus(importOp.status as BulkOperationStatus)}
                </Badge>
              </Card.Header>
              <Card.Body>
                <Row className="mb-3">
                  <Col md={8}>
                    <div className="mb-2">
                      <strong>Progress:</strong> {importOp.processedRecords} of {importOp.totalRecords} records
                    </div>
                    <ProgressBar 
                      now={calculateProgress(importOp.processedRecords, importOp.totalRecords)}
                      label={`${calculateProgress(importOp.processedRecords, importOp.totalRecords)}%`}
                      variant={importOp.status === 'completed' ? 'success' : 'primary'}
                    />
                  </Col>
                  <Col md={4}>
                    <div className="text-end">
                      <div className="small text-muted">Total Records</div>
                      <div className="fw-bold">{importOp.totalRecords}</div>
                      {importOp.completedAt && (
                        <>
                          <div className="small text-muted mt-2">Completed</div>
                          <div>{new Date(importOp.completedAt).toLocaleString()}</div>
                        </>
                      )}
                    </div>
                  </Col>
                </Row>
                <Row className="text-center">
                  <Col xs={4}>
                    <div className="text-success fw-bold">{importOp.successfulRecords}</div>
                    <div className="small text-muted">Successful</div>
                  </Col>
                  <Col xs={4}>
                    <div className="text-danger fw-bold">{importOp.failedRecords}</div>
                    <div className="small text-muted">Failed</div>
                  </Col>
                  <Col xs={4}>
                    <div className="text-warning fw-bold">{importOp.errors.length}</div>
                    <div className="small text-muted">Errors</div>
                  </Col>
                </Row>
                {importOp.errors.length > 0 && (
                  <Alert variant="warning" className="mt-3 mb-0">
                    <strong>Import Issues:</strong>
                    <ul className="mb-0 mt-2">
                      {importOp.errors.slice(0, 3).map((error, index) => (
                        <li key={index}>
                          {error.loadId ? `Load ${error.loadId}` : `Row ${error.row}`}: {error.error} ({error.field}: {error.value})
                        </li>
                      ))}
                      {importOp.errors.length > 3 && (
                        <li>... and {importOp.errors.length - 3} more issues</li>
                      )}
                    </ul>
                  </Alert>
                )}
              </Card.Body>
              {importOp.status === 'completed' && (
                <Card.Footer>
                  <div className="d-flex gap-2">
                    <Button variant="outline-primary" size="sm">
                      <FaDownload className="me-1" />
                      Download Results
                    </Button>
                    <Button variant="outline-secondary" size="sm">
                      <FaFileAlt className="me-1" />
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
          <h6 className="mb-0">Load Import Templates</h6>
          <Button variant="outline-primary" size="sm">
            <FaFileAlt className="me-1" />
            New Template
          </Button>
        </div>
      </Card.Header>
      <Card.Body>
        <Alert variant="info">
          Load import templates feature will be implemented here. This will allow users to create and manage reusable import configurations for different load types and customers.
        </Alert>
      </Card.Body>
    </Card>
  );

  const renderAnalyticsTab = () => (
    <Card>
      <Card.Header>
        <div className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">Load Operations Analytics</h6>
        </div>
      </Card.Header>
      <Card.Body>
        <Alert variant="info">
          Analytics dashboard will be implemented here. This will show load consolidation opportunities, capacity utilization, revenue optimization, and operational efficiency metrics.
        </Alert>
      </Card.Body>
    </Card>
  );

  return (
    <ProtectedRoute requiredPermission="loads.bulk">
      <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Bulk Load Management</h1>
          <div className="d-flex gap-2">
            <Button variant="outline-secondary">
              <FaDownload className="me-2" />
              Export Template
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
          <Tab eventKey="imports" title="Import History">
            {renderImportsTab()}
          </Tab>
          <Tab eventKey="templates" title="Templates">
            {renderTemplatesTab()}
          </Tab>
          <Tab eventKey="analytics" title="Analytics">
            {renderAnalyticsTab()}
          </Tab>
        </Tabs>

        {/* Wizards */}
        <BulkLoadImportWizard
          show={showImportWizard}
          onHide={() => setShowImportWizard(false)}
          onSuccess={handleWizardSuccess}
        />
        <BulkLoadAssignmentWizard
          show={showAssignmentWizard}
          onHide={() => setShowAssignmentWizard(false)}
          onSuccess={handleWizardSuccess}
        />
        <BulkLoadUpdateWizard
          show={showUpdateWizard}
          onHide={() => setShowUpdateWizard(false)}
          onSuccess={handleWizardSuccess}
        />
        <BulkLoadPricingWizard
          show={showPricingWizard}
          onHide={() => setShowPricingWizard(false)}
          onSuccess={handleWizardSuccess}
        />
        <BulkLoadDocumentationWizard
          show={showDocumentationWizard}
          onHide={() => setShowDocumentationWizard(false)}
          onSuccess={handleWizardSuccess}
        />
      </div>
    </ProtectedRoute>
  );
};

export default BulkLoadManagement;