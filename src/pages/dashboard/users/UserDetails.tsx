import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Card, Row, Col, Button, Badge, Tab, Tabs } from 'react-bootstrap';
import { FaEdit, FaTrash, FaArrowLeft, FaKey, FaToggleOn, FaToggleOff, FaUser } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { 
  getUserById, 
  deleteUser, 
  toggleUserStatus, 
  resetUserPassword,
  getUserActivityLogs 
} from '../../../services/userService';
import { UserWithRole, PaginatedResponse } from '../../../types';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const UserDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [user, setUser] = useState<UserWithRole | null>(null);
  const [activityLogs, setActivityLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activityLoading, setActivityLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<boolean>(false);

  useEffect(() => {
    if (id) {
      fetchUserDetails(parseInt(id));
      fetchActivityLogs(parseInt(id));
    }
  }, [id]);

  const fetchUserDetails = async (userId: number) => {
    try {
      setLoading(true);
      const response = await getUserById(userId);
      setUser(response.data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load user details');
      toast.error('Failed to load user details');
    } finally {
      setLoading(false);
    }
  };

  const fetchActivityLogs = async (userId: number) => {
    try {
      setActivityLoading(true);
      const response: PaginatedResponse<any> = await getUserActivityLogs(userId, 1, 10);
      setActivityLogs(response.data.items);
    } catch (err: any) {
      console.error('Failed to load activity logs:', err);
    } finally {
      setActivityLoading(false);
    }
  };

  const handleToggleUserStatus = async () => {
    if (!user) return;
    
    try {
      setActionLoading(true);
      await toggleUserStatus(user.id, !user.isActive);
      toast.success(`User ${!user.isActive ? 'activated' : 'deactivated'} successfully`);
      fetchUserDetails(user.id);
    } catch (err: any) {
      toast.error(err.message || 'Failed to update user status');
    } finally {
      setActionLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!user) return;
    
    if (window.confirm(`Are you sure you want to reset password for ${user.firstName} ${user.lastName}?`)) {
      try {
        setActionLoading(true);
        const response = await resetUserPassword(user.id);
        toast.success(`Password reset successfully. Temporary password: ${response.data.temporaryPassword}`);
      } catch (err: any) {
        toast.error(err.message || 'Failed to reset password');
      } finally {
        setActionLoading(false);
      }
    }
  };

  const handleDeleteUser = async () => {
    if (!user) return;
    
    if (window.confirm(`Are you sure you want to delete user ${user.firstName} ${user.lastName}?`)) {
      try {
        setActionLoading(true);
        await deleteUser(user.id);
        toast.success('User deleted successfully');
        navigate('/dashboard/users');
      } catch (err: any) {
        toast.error(err.message || 'Failed to delete user');
      } finally {
        setActionLoading(false);
      }
    }
  };

  const getStatusBadge = (isActive: boolean) => {
    return isActive ? (
      <Badge bg="success">Active</Badge>
    ) : (
      <Badge bg="danger">Inactive</Badge>
    );
  };

  const getRoleBadges = (roles: any[]) => {
    return roles.map(role => (
      <Badge key={role.id} bg="primary" className="me-1">
        {role.name}
      </Badge>
    ));
  };

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  if (error || !user) {
    return (
      <div className="text-center py-5">
        <h3 className="text-danger">Error Loading User</h3>
        <p>{error || 'User not found'}</p>
        <Button variant="primary" onClick={() => navigate('/dashboard/users')}>
          Back to Users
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
            onClick={() => navigate('/dashboard/users')}
          >
            <FaArrowLeft />
          </Button>
          <h1 className="mb-0">User Details</h1>
        </div>
        <div className="d-flex gap-2">
          <Button
            variant={user.isActive ? 'warning' : 'success'}
            onClick={handleToggleUserStatus}
            disabled={actionLoading}
          >
            {user.isActive ? (
              <><FaToggleOff className="me-2" /> Deactivate</>
            ) : (
              <><FaToggleOn className="me-2" /> Activate</>
            )}
          </Button>
          <Button variant="info" onClick={handleResetPassword} disabled={actionLoading}>
            <FaKey className="me-2" /> Reset Password
          </Button>
          <Link to={`/dashboard/users/${user.id}/edit`} className="btn btn-primary">
            <FaEdit className="me-2" /> Edit
          </Link>
          <Button variant="danger" onClick={handleDeleteUser} disabled={actionLoading}>
            {actionLoading ? <LoadingSpinner size="sm" /> : <><FaTrash className="me-2" /> Delete</>}
          </Button>
        </div>
      </div>

      <Row>
        <Col lg={4} className="mb-4">
          <Card>
            <Card.Body className="text-center">
              <div className="user-avatar mb-3">
                <FaUser size={64} className="text-muted" />
              </div>
              <h3>{user.firstName} {user.lastName}</h3>
              <p className="text-muted mb-2">{user.email}</p>
              <div className="mb-3">{getStatusBadge(user.isActive)}</div>
              <p className="mb-0">
                <strong>Company:</strong> {user.company}
              </p>
              <p className="mb-0">
                <strong>Phone:</strong> {user.phone}
              </p>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={8}>
          <Tabs defaultActiveKey="details" className="mb-3">
            <Tab eventKey="details" title="Details">
              <Card>
                <Card.Header>
                  <h5 className="mb-0">User Information</h5>
                </Card.Header>
                <Card.Body>
                  <Row>
                    <Col md={6} className="mb-3">
                      <p className="mb-1 text-muted">First Name</p>
                      <p className="mb-0 fw-bold">{user.firstName}</p>
                    </Col>
                    <Col md={6} className="mb-3">
                      <p className="mb-1 text-muted">Last Name</p>
                      <p className="mb-0 fw-bold">{user.lastName}</p>
                    </Col>
                    <Col md={6} className="mb-3">
                      <p className="mb-1 text-muted">Email</p>
                      <p className="mb-0 fw-bold">{user.email}</p>
                    </Col>
                    <Col md={6} className="mb-3">
                      <p className="mb-1 text-muted">Phone</p>
                      <p className="mb-0 fw-bold">{user.phone}</p>
                    </Col>
                    <Col md={6} className="mb-3">
                      <p className="mb-1 text-muted">Company</p>
                      <p className="mb-0 fw-bold">{user.company}</p>
                    </Col>
                    <Col md={6} className="mb-3">
                      <p className="mb-1 text-muted">Status</p>
                      <p className="mb-0">{getStatusBadge(user.isActive)}</p>
                    </Col>
                    <Col md={6} className="mb-3">
                      <p className="mb-1 text-muted">Roles</p>
                      <div>{getRoleBadges(user.roles)}</div>
                    </Col>
                    <Col md={6} className="mb-3">
                      <p className="mb-1 text-muted">Last Login</p>
                      <p className="mb-0 fw-bold">
                        {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'}
                      </p>
                    </Col>
                    <Col md={6} className="mb-3">
                      <p className="mb-1 text-muted">Created</p>
                      <p className="mb-0 fw-bold">{new Date(user.createdAt).toLocaleString()}</p>
                    </Col>
                    <Col md={6} className="mb-3">
                      <p className="mb-1 text-muted">Updated</p>
                      <p className="mb-0 fw-bold">{new Date(user.updatedAt).toLocaleString()}</p>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Tab>
            
            <Tab eventKey="permissions" title="Permissions">
              <Card>
                <Card.Header>
                  <h5 className="mb-0">Role Permissions</h5>
                </Card.Header>
                <Card.Body>
                  {user.roles.map(role => (
                    <div key={role.id} className="mb-4">
                      <h6 className="text-primary">{role.name}</h6>
                      <p className="text-muted small">{role.description}</p>
                      <div className="row">
                        {role.permissions.map(permission => (
                          <div key={permission.id} className="col-md-6 mb-2">
                            <div className="d-flex align-items-center">
                              <Badge bg="light" text="dark" className="me-2">
                                {permission.action}
                              </Badge>
                              <span className="small">{permission.resource}</span>
                            </div>
                            <small className="text-muted d-block">{permission.description}</small>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </Card.Body>
              </Card>
            </Tab>
            
            <Tab eventKey="activity" title="Activity Log">
              <Card>
                <Card.Header>
                  <h5 className="mb-0">Recent Activity</h5>
                </Card.Header>
                <Card.Body>
                  {activityLoading ? (
                    <div className="text-center py-3">
                      <LoadingSpinner />
                    </div>
                  ) : activityLogs.length > 0 ? (
                    <div className="list-group list-group-flush">
                      {activityLogs.map((log, index) => (
                        <div key={index} className="list-group-item px-0">
                          <div className="d-flex w-100 justify-content-between">
                            <h6 className="mb-1">{log.action}</h6>
                            <small className="text-muted">{new Date(log.timestamp).toLocaleString()}</small>
                          </div>
                          <p className="mb-1">{log.description}</p>
                          <small className="text-muted">IP: {log.ipAddress}</small>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted text-center py-3">No activity logs available</p>
                  )}
                </Card.Body>
              </Card>
            </Tab>
          </Tabs>
        </Col>
      </Row>
    </div>
  );
};

export default UserDetails;