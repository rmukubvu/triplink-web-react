import React, { useState, useEffect } from 'react';
import { Card, Button, Table, Badge, Form, InputGroup, Row, Col, Modal, Alert } from 'react-bootstrap';
import { FaSearch, FaTrash, FaDesktop, FaMobileAlt, FaTabletAlt, FaGlobe, FaChrome, FaFirefox, FaSafari, FaEdge, FaSignOutAlt, FaBroom } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { 
  getSessions, 
  terminateSession, 
  terminateUserSessions,
  cleanupInactiveSessions,
  getSessionStats,
  SessionFilters,
  UserSession,
  SessionStats,
  formatSessionDuration,
  getDeviceIcon,
  getBrowserIcon
} from '../../../services/sessionService';
import { PaginatedResponse } from '../../../types';
import { ProtectedRoute } from '../../../contexts/PermissionContext';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const SessionManagement: React.FC = () => {
  const [sessions, setSessions] = useState<UserSession[]>([]);
  const [stats, setStats] = useState<SessionStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [filters, setFilters] = useState<SessionFilters>({});
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [showCleanupModal, setShowCleanupModal] = useState<boolean>(false);
  const [actionLoading, setActionLoading] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    fetchData();
  }, [currentPage, filters]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [sessionsResponse, statsResponse] = await Promise.all([
        getSessions(currentPage, 20, filters),
        getSessionStats()
      ]);
      
      setSessions(sessionsResponse.data.items);
      setTotalPages(sessionsResponse.data.totalPages);
      setTotalItems(sessionsResponse.data.total);
      setStats(statsResponse.data);
    } catch (error: any) {
      toast.error('Failed to load session data');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchData();
  };

  const handleFilterChange = (key: keyof SessionFilters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value || undefined
    }));
    setCurrentPage(1);
  };

  const handleTerminateSession = async (sessionId: string) => {
    if (window.confirm('Are you sure you want to terminate this session?')) {
      try {
        setActionLoading({ ...actionLoading, [sessionId]: true });
        await terminateSession(sessionId);
        toast.success('Session terminated successfully');
        fetchData();
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Failed to terminate session');
      } finally {
        setActionLoading({ ...actionLoading, [sessionId]: false });
      }
    }
  };

  const handleTerminateUserSessions = async (userId: number, userName: string) => {
    if (window.confirm(`Are you sure you want to terminate all sessions for ${userName}?`)) {
      try {
        setActionLoading({ ...actionLoading, [`user_${userId}`]: true });
        await terminateUserSessions(userId);
        toast.success('User sessions terminated successfully');
        fetchData();
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Failed to terminate user sessions');
      } finally {
        setActionLoading({ ...actionLoading, [`user_${userId}`]: false });
      }
    }
  };

  const handleCleanupInactiveSessions = async () => {
    try {
      setActionLoading({ ...actionLoading, cleanup: true });
      const response = await cleanupInactiveSessions();
      toast.success(`Cleaned up ${response.data.terminated} inactive sessions`);
      setShowCleanupModal(false);
      fetchData();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to cleanup sessions');
    } finally {
      setActionLoading({ ...actionLoading, cleanup: false });
    }
  };

  const getDeviceIconComponent = (device: string) => {
    const iconClass = getDeviceIcon(device);
    switch (iconClass) {
      case 'fa-mobile-alt': return <FaMobileAlt />;
      case 'fa-tablet-alt': return <FaTabletAlt />;
      default: return <FaDesktop />;
    }
  };

  const getBrowserIconComponent = (browser: string) => {
    const iconClass = getBrowserIcon(browser);
    switch (iconClass) {
      case 'fa-chrome': return <FaChrome />;
      case 'fa-firefox': return <FaFirefox />;
      case 'fa-safari': return <FaSafari />;
      case 'fa-edge': return <FaEdge />;
      default: return <FaGlobe />;
    }
  };

  const getStatusBadge = (session: UserSession) => {
    if (session.isCurrent) {
      return <Badge bg="success">Current</Badge>;
    }
    if (session.isActive) {
      return <Badge bg="primary">Active</Badge>;
    }
    return <Badge bg="secondary">Inactive</Badge>;
  };

  if (loading && sessions.length === 0) {
    return <LoadingSpinner fullPage />;
  }

  return (
    <ProtectedRoute requiredPermission="users.manage">
      <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Session Management</h1>
          <Button 
            variant="warning" 
            onClick={() => setShowCleanupModal(true)}
            disabled={actionLoading.cleanup}
          >
            <FaBroom className="me-2" /> Cleanup Inactive Sessions
          </Button>
        </div>

        {/* Statistics Cards */}
        {stats && (
          <Row className="mb-4">
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-primary">{stats.totalSessions}</h3>
                  <p className="mb-0">Total Sessions</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-success">{stats.activeSessions}</h3>
                  <p className="mb-0">Active Sessions</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-info">{stats.uniqueUsers}</h3>
                  <p className="mb-0">Unique Users</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-warning">{Math.round(stats.averageSessionDuration)}m</h3>
                  <p className="mb-0">Avg Duration</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}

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
                        placeholder="Search users, IP, device..."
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
                      value={filters.isActive?.toString() || ''}
                      onChange={(e) => handleFilterChange('isActive', e.target.value)}
                    >
                      <option value="">All Sessions</option>
                      <option value="true">Active Only</option>
                      <option value="false">Inactive Only</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={2}>
                  <Form.Group>
                    <Form.Label>Device</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Filter by device..."
                      value={filters.device || ''}
                      onChange={(e) => handleFilterChange('device', e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>IP Address</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Filter by IP..."
                      value={filters.ipAddress || ''}
                      onChange={(e) => handleFilterChange('ipAddress', e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={2} className="text-end">
                  <span className="text-muted">
                    Showing {sessions.length} of {totalItems} sessions
                  </span>
                </Col>
              </Row>
            </Form>
          </Card.Body>
        </Card>

        {/* Sessions Table */}
        <Card>
          <Card.Body>
            <div className="table-responsive">
              <Table hover>
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Device & Browser</th>
                    <th>IP Address</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Duration</th>
                    <th>Last Activity</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.length > 0 ? (
                    sessions.map((session) => (
                      <tr key={session.id}>
                        <td>
                          <div>
                            <strong>{session.userName}</strong>
                            <br />
                            <small className="text-muted">{session.userEmail}</small>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <span className="me-2">{getDeviceIconComponent(session.device)}</span>
                            <div>
                              <div>{session.device}</div>
                              <small className="text-muted d-flex align-items-center">
                                <span className="me-1">{getBrowserIconComponent(session.browser)}</span>
                                {session.browser}
                              </small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <code>{session.ipAddress}</code>
                        </td>
                        <td>{session.location || 'Unknown'}</td>
                        <td>{getStatusBadge(session)}</td>
                        <td>{formatSessionDuration(session.createdAt, session.lastActivity)}</td>
                        <td>
                          <small>{new Date(session.lastActivity).toLocaleString()}</small>
                        </td>
                        <td>
                          <div className="d-flex gap-1">
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleTerminateSession(session.id)}
                              disabled={actionLoading[session.id] || session.isCurrent}
                              title={session.isCurrent ? 'Cannot terminate current session' : 'Terminate session'}
                            >
                              {actionLoading[session.id] ? <LoadingSpinner size="sm" /> : <FaSignOutAlt />}
                            </Button>
                            <Button
                              variant="outline-warning"
                              size="sm"
                              onClick={() => handleTerminateUserSessions(session.userId, session.userName)}
                              disabled={actionLoading[`user_${session.userId}`]}
                              title="Terminate all user sessions"
                            >
                              {actionLoading[`user_${session.userId}`] ? <LoadingSpinner size="sm" /> : <FaTrash />}
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="text-center py-4">
                        {loading ? <LoadingSpinner /> : 'No sessions found'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          </Card.Body>
        </Card>

        {/* Cleanup Confirmation Modal */}
        <Modal show={showCleanupModal} onHide={() => setShowCleanupModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Cleanup Inactive Sessions</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Alert variant="warning">
              <strong>Warning:</strong> This action will terminate all inactive sessions. 
              Users will need to log in again if they try to access the system.
            </Alert>
            <p>Are you sure you want to cleanup all inactive sessions?</p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowCleanupModal(false)}>
              Cancel
            </Button>
            <Button 
              variant="warning" 
              onClick={handleCleanupInactiveSessions}
              disabled={actionLoading.cleanup}
            >
              {actionLoading.cleanup ? <LoadingSpinner size="sm" /> : 'Cleanup Sessions'}
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </ProtectedRoute>
  );
};

export default SessionManagement;