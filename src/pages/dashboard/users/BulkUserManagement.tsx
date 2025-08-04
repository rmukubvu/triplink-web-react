import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Tab, Tabs, Alert, Badge, ProgressBar } from 'react-bootstrap';
import { FaUpload, FaDownload, FaUserCog, FaUserCheck, FaBell, FaShieldAlt, FaHistory, FaPlay, FaPause, FaStop, FaUsers } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  getBulkUserOperations,
  getBulkUserImports,
  formatBulkUserOperationType,
  formatBulkOperationStatus,
  getBulkOperationStatusColor,
  calculateProgress
} from '../../../services/bulkUserService';
import {
  BulkUserOperationResult,
  BulkUserImport,
  BulkUserOperationType,
  BulkOperationStatus
} from '../../../types/bulkUserOperations';
import { ProtectedRoute } from '../../../contexts/PermissionContext';
import BulkUserImportWizard from '../../../components/users/BulkUserImportWizard';
import BulkUserRoleAssignmentWizard from '../../../components/users/BulkUserRoleAssignmentWizard';
import BulkUserStatusUpdateWizard from '../../../components/users/BulkUserStatusUpdateWizard';
import BulkNotificationSendingWizard from '../../../components/users/BulkNotificationSendingWizard';
import BulkUserPermissionUpdateWizard from '../../../components/users/BulkUserPermissionUpdateWizard';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const BulkUserManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('operations');
  const [loading, setLoading] = useState<boolean>(false);
  
  // Data states
  const [operations, setOperations] = useState<BulkUserOperationResult[]>([]);
  const [imports, setImports] = useState<BulkUserImport[]>([]);
  
  // Modal states
  const [showImportWizard, setShowImportWizard] = useState<boolean>(false);
  const [showRoleAssignmentWizard, setShowRoleAssignmentWizard] = useState<boolean>(false);
  const [showStatusUpdateWizard, setShowStatusUpdateWizard] = useState<boolean>(false);
  const [showNotificationWizard, setShowNotificationWizard] = useState<boolean>(false);
  const [showPermissionWizard, setShowPermissionWizard] = useState<boolean>(false);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      setLoading(true);
      if (activeTab === 'operations') {
        const operationsRes = await getBulkUserOperations(1, 20);
        setOperations(operationsRes.data.items);
      } else if (activeTab === 'imports') {
        const importsRes = await getBulkUserImports(1, 20);
        setImports(importsRes.data.items);
      }
    } catch (error: any) {
      toast.error('Failed to load bulk user operations data');
    } finally {
      setLoading(false);
    }
  };

  const handleWizardSuccess = () => {
    fetchData();
    setShowImportWizard(false);
    setShowRoleAssignmentWizard(false);
    setShowStatusUpdateWizard(false);
    setShowNotificationWizard(false);
    setShowPermissionWizard(false);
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
                <h6>Import Users</h6>
                <p className="small text-muted mb-3">Upload CSV/Excel file to add multiple users</p>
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
                <FaUserCog size={32} className="text-success mb-2" />
                <h6>Assign Roles</h6>
                <p className="small text-muted mb-3">Assign roles to multiple users</p>
                <Button 
                  variant="success" 
                  size="sm"
                  onClick={() => setShowRoleAssignmentWizard(true)}
                >
                  Assign Roles
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={2} className="mb-3">
            <Card className="h-100 border text-center">
              <Card.Body className="d-flex flex-column justify-content-center">
                <FaUserCheck size={32} className="text-info mb-2" />
                <h6>Update Status</h6>
                <p className="small text-muted mb-3">Activate, deactivate, or suspend users</p>
                <Button 
                  variant="info" 
                  size="sm"
                  onClick={() => setShowStatusUpdateWizard(true)}
                >
                  Update Status
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={2} className="mb-3">
            <Card className="h-100 border text-center">
              <Card.Body className="d-flex flex-column justify-content-center">
                <FaBell size={32} className="text-warning mb-2" />
                <h6>Send Notifications</h6>
                <p className="small text-muted mb-3">Send bulk notifications to users</p>
                <Button 
                  variant="warning" 
                  size="sm"
                  onClick={() => setShowNotificationWizard(true)}
                >
                  Send Notifications
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={2} className="mb-3">
            <Card className="h-100 border text-center">
              <Card.Body className="d-flex flex-column justify-content-center">
                <FaShieldAlt size={32} className="text-danger mb-2" />
                <h6>Update Permissions</h6>
                <p className="small text-muted mb-3">Grant or revoke user permissions</p>
                <Button 
                  variant="danger" 
                  size="sm"
                  onClick={() => setShowPermissionWizard(true)}
                >
                  Update Permissions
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
            <p className="text-muted">Start your first bulk user operation using the quick actions above.</p>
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
                  <h6 className="mb-0">{formatBulkUserOperationType(operation.operationType)}</h6>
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
                      <strong>Progress:</strong> {operation.processedItems} of {operation.totalItems} users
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
                {operation.summary.securityImpact && (
                  <Alert variant="warning" className="mt-3 mb-0">
                    <strong>Security Impact:</strong>
                    <div className="mt-2">
                      <div>Permission Changes: {operation.summary.securityImpact.permissionChanges}</div>
                      <div>Role Elevations: {operation.summary.securityImpact.roleElevations}</div>
                      <div>Access Revocations: {operation.summary.securityImpact.accessRevocations}</div>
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
            <p className="text-muted">Your user import history will appear here.</p>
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
                          {error.userId ? `User ${error.userId}` : `Row ${error.row}`}: {error.error} ({error.field}: {error.value})
                        </li>
                      ))}
                      {importOp.errors.length > 3 && (
                        <li>... and {importOp.errors.length - 3} more issues</li>
                      )}
                    </ul>
                  </Alert>
                )}
              </Card.Body>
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
          <h6 className="mb-0">User Import Templates</h6>
          <Button variant="outline-primary" size="sm">
            <FaUsers className="me-1" />
            New Template
          </Button>
        </div>
      </Card.Header>
      <Card.Body>
        <Alert variant="info">
          User import templates feature will be implemented here. This will allow administrators to create and manage reusable import configurations for different user types and departments.
        </Alert>
      </Card.Body>
    </Card>
  );

  const renderSecurityTab = () => (
    <Card>
      <Card.Header>
        <div className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">Security & Compliance</h6>
        </div>
      </Card.Header>
      <Card.Body>
        <Alert variant="warning">
          Security and compliance dashboard will be implemented here. This will show audit logs, permission changes, role assignments, and security impact analysis for all bulk user operations.
        </Alert>
      </Card.Body>
    </Card>
  );

  return (
    <ProtectedRoute requiredPermission="users.bulk">
      <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Bulk User Management</h1>
          <div className="d-flex gap-2">
            <Button variant="outline-secondary">
              <FaDownload className="me-2" />
              Export Users
            </Button>
            <Button variant="outline-info">
              <FaHistory className="me-2" />
              View Audit Log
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
          <Tab eventKey="security" title="Security & Compliance">
            {renderSecurityTab()}
          </Tab>
        </Tabs>

        {/* Wizards */}
        <BulkUserImportWizard
          show={showImportWizard}
          onHide={() => setShowImportWizard(false)}
          onSuccess={handleWizardSuccess}
        />
        <BulkUserRoleAssignmentWizard
          show={showRoleAssignmentWizard}
          onHide={() => setShowRoleAssignmentWizard(false)}
          onSuccess={handleWizardSuccess}
        />
        <BulkUserStatusUpdateWizard
          show={showStatusUpdateWizard}
          onHide={() => setShowStatusUpdateWizard(false)}
          onSuccess={handleWizardSuccess}
        />
        <BulkNotificationSendingWizard
          show={showNotificationWizard}
          onHide={() => setShowNotificationWizard(false)}
          onSuccess={handleWizardSuccess}
        />
        <BulkUserPermissionUpdateWizard
          show={showPermissionWizard}
          onHide={() => setShowPermissionWizard(false)}
          onSuccess={handleWizardSuccess}
        />
      </div>
    </ProtectedRoute>
  );
};

export default BulkUserManagement;