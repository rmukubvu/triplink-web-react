import React, { useState, useEffect } from 'react';
import { 
  Row, 
  Col, 
  Card, 
  Button, 
  Table, 
  Form, 
  Modal, 
  Badge, 
  Dropdown, 
  InputGroup,
  Alert,
  ProgressBar,
  Tab,
  Tabs,
  ListGroup,
  Tooltip,
  OverlayTrigger
} from 'react-bootstrap';
import { 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaShare, 
  FaUsers,
  FaEye,
  FaLink,
  FaCopy,
  FaComment,
  FaHistory,
  FaGlobe,
  FaLock,
  FaExternalLinkAlt,
  FaCode,
  FaCalendarAlt,
  FaUserPlus,
  FaShieldAlt,
  FaDownload,
  FaSearch,
  FaFilter,
  FaTimes,
  FaCheck,
  FaClock,
  FaExclamationTriangle
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { format, parseISO, isValid } from 'date-fns';
import { customReportsService } from '../../services/customReportsService';
import {
  CustomReport,
  CustomDashboard,
  Permission,
  ReportCategory,
  DashboardCategory
} from '../../types/customReports';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

// Extended types for sharing and collaboration
interface SharedReport {
  id: string;
  reportId?: string;
  dashboardId?: string;
  itemType: 'report' | 'dashboard';
  name: string;
  category: string;
  description: string;
  sharedBy: number;
  sharedByName: string;
  sharedWith: SharedWith[];
  permissions: SharePermission[];
  shareLinks: ShareLink[];
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
  lastAccessed?: string;
  accessCount: number;
  comments: Comment[];
  collaborationEnabled: boolean;
  tags: string[];
}

interface SharedWith {
  id: string;
  type: 'user' | 'role' | 'group';
  targetId: number | string;
  name: string;
  email?: string;
  permissions: Permission[];
  addedAt: string;
  addedBy: number;
  lastAccessed?: string;
  status: 'active' | 'pending' | 'expired' | 'revoked';
}

interface SharePermission {
  userId?: number;
  role?: string;
  permissions: Permission[];
}

interface ShareLink {
  id: string;
  url: string;
  token: string;
  name: string;
  isPublic: boolean;
  password?: string;
  expiresAt?: string;
  downloadLimit?: number;
  accessCount: number;
  allowedDomains: string[];
  embedCode?: string;
  createdAt: string;
  lastAccessed?: string;
  isActive: boolean;
}

interface Comment {
  id: string;
  reportId: string;
  userId: number;
  userName: string;
  userEmail: string;
  content: string;
  annotationData?: AnnotationData;
  parentId?: string;
  createdAt: string;
  updatedAt: string;
  isResolved: boolean;
  mentions: string[];
}

interface AnnotationData {
  elementId: string;
  position: { x: number; y: number };
  type: 'point' | 'area' | 'highlight';
  coordinates?: { x1: number; y1: number; x2: number; y2: number };
}

interface ActivityLog {
  id: string;
  reportId: string;
  userId: number;
  userName: string;
  action: 'shared' | 'accessed' | 'edited' | 'commented' | 'exported' | 'link_created' | 'permission_changed';
  details: string;
  metadata?: Record<string, any>;
  timestamp: string;
  ipAddress?: string;
  userAgent?: string;
}

interface ShareFormData {
  reportId: string;
  itemType: 'report' | 'dashboard';
  shareWith: Array<{
    type: 'user' | 'role' | 'group';
    targetId: string;
    name: string;
    email?: string;
    permissions: Permission[];
  }>;
  isPublic: boolean;
  message: string;
  expiresAt?: string;
  permissions: Permission[];
  allowComments: boolean;
  allowAnnotations: boolean;
  emailNotification: boolean;
}

interface LinkFormData {
  name: string;
  expiresAt?: string;
  password?: string;
  downloadLimit?: number;
  allowedDomains: string[];
  enableEmbed: boolean;
  embedTheme: 'light' | 'dark' | 'auto';
  showHeader: boolean;
  showFilters: boolean;
}

const ReportSharing: React.FC = () => {
  // State management
  const [loading, setLoading] = useState<boolean>(true);
  const [sharedReports, setSharedReports] = useState<SharedReport[]>([]);
  const [availableReports, setAvailableReports] = useState<CustomReport[]>([]);
  const [availableDashboards, setAvailableDashboards] = useState<CustomDashboard[]>([]);
  const [availableUsers, setAvailableUsers] = useState<any[]>([]);
  const [selectedItem, setSelectedItem] = useState<SharedReport | null>(null);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  
  // Modal states
  const [showShareModal, setShowShareModal] = useState<boolean>(false);
  const [showLinkModal, setShowLinkModal] = useState<boolean>(false);
  const [showCommentsModal, setShowCommentsModal] = useState<boolean>(false);
  const [showActivityModal, setShowActivityModal] = useState<boolean>(false);
  const [showEmbedModal, setShowEmbedModal] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  
  // Form states
  const [shareFormData, setShareFormData] = useState<ShareFormData>({
    reportId: '',
    itemType: 'report',
    shareWith: [],
    isPublic: false,
    message: '',
    expiresAt: '',
    permissions: [Permission.VIEW],
    allowComments: true,
    allowAnnotations: false,
    emailNotification: true
  });

  const [linkFormData, setLinkFormData] = useState<LinkFormData>({
    name: '',
    expiresAt: '',
    password: '',
    downloadLimit: undefined,
    allowedDomains: [],
    enableEmbed: false,
    embedTheme: 'light',
    showHeader: true,
    showFilters: true
  });

  // Filter and search states
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterSharedBy, setFilterSharedBy] = useState<string>('all');
  const [filterPermission, setFilterPermission] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<string>('shared-with-me');

  // Load data on component mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [reportsData, dashboardsData] = await Promise.all([
        customReportsService.getReports(),
        customReportsService.getDashboards()
      ]);
      
      setAvailableReports(reportsData);
      setAvailableDashboards(dashboardsData);
      
      // Load shared reports (mock data for now)
      const mockSharedReports = await getMockSharedReports();
      setSharedReports(mockSharedReports);
      
      // Load available users (mock data)
      setAvailableUsers(await getMockUsers());
    } catch (error: any) {
      console.error('Error loading data:', error);
      toast.error('Failed to load sharing data');
    } finally {
      setLoading(false);
    }
  };

  const getMockSharedReports = async (): Promise<SharedReport[]> => {
    // Mock data for development
    return [
      {
        id: 'share-001',
        reportId: 'rpt-001',
        itemType: 'report',
        name: 'Monthly Revenue Report',
        category: 'Financial',
        description: 'Comprehensive monthly revenue analysis',
        sharedBy: 1,
        sharedByName: 'John Admin',
        sharedWith: [
          {
            id: 'sw-001',
            type: 'user',
            targetId: 2,
            name: 'Jane Manager',
            email: 'jane@triplink.com',
            permissions: [Permission.VIEW, Permission.EXPORT],
            addedAt: '2024-03-01T10:00:00Z',
            addedBy: 1,
            lastAccessed: '2024-03-15T14:30:00Z',
            status: 'active'
          },
          {
            id: 'sw-002',
            type: 'role',
            targetId: 'finance',
            name: 'Finance Team',
            permissions: [Permission.VIEW, Permission.EDIT],
            addedAt: '2024-03-01T10:00:00Z',
            addedBy: 1,
            status: 'active'
          }
        ],
        permissions: [],
        shareLinks: [
          {
            id: 'link-001',
            url: 'https://triplink.com/shared/abc123',
            token: 'abc123',
            name: 'Public Link',
            isPublic: true,
            expiresAt: '2024-04-01T00:00:00Z',
            accessCount: 25,
            allowedDomains: [],
            embedCode: '<iframe src="https://triplink.com/embed/abc123" width="800" height="600"></iframe>',
            createdAt: '2024-03-01T10:00:00Z',
            lastAccessed: '2024-03-15T14:30:00Z',
            isActive: true
          }
        ],
        isPublic: false,
        createdAt: '2024-03-01T10:00:00Z',
        updatedAt: '2024-03-15T14:30:00Z',
        lastAccessed: '2024-03-15T14:30:00Z',
        accessCount: 45,
        comments: [],
        collaborationEnabled: true,
        tags: ['revenue', 'monthly', 'financial']
      },
      {
        id: 'share-002',
        dashboardId: 'dash-001',
        itemType: 'dashboard',
        name: 'Executive Dashboard',
        category: 'Executive',
        description: 'High-level KPIs and metrics',
        sharedBy: 2,
        sharedByName: 'Jane Manager',
        sharedWith: [
          {
            id: 'sw-003',
            type: 'role',
            targetId: 'executive',
            name: 'Executive Team',
            permissions: [Permission.VIEW],
            addedAt: '2024-03-05T09:00:00Z',
            addedBy: 2,
            status: 'active'
          }
        ],
        permissions: [],
        shareLinks: [],
        isPublic: true,
        createdAt: '2024-03-05T09:00:00Z',
        updatedAt: '2024-03-10T16:45:00Z',
        accessCount: 120,
        comments: [],
        collaborationEnabled: false,
        tags: ['executive', 'kpi', 'overview']
      }
    ];
  };

  const getMockUsers = async () => {
    return [
      { id: 1, name: 'John Admin', email: 'john@triplink.com', role: 'admin' },
      { id: 2, name: 'Jane Manager', email: 'jane@triplink.com', role: 'manager' },
      { id: 3, name: 'Bob Driver', email: 'bob@triplink.com', role: 'driver' },
      { id: 4, name: 'Alice Finance', email: 'alice@triplink.com', role: 'finance' }
    ];
  };

  const getMockActivityLogs = async (reportId: string): Promise<ActivityLog[]> => {
    return [
      {
        id: 'act-001',
        reportId,
        userId: 2,
        userName: 'Jane Manager',
        action: 'accessed',
        details: 'Viewed the report',
        timestamp: '2024-03-15T14:30:00Z',
        ipAddress: '192.168.1.100'
      },
      {
        id: 'act-002',
        reportId,
        userId: 1,
        userName: 'John Admin',
        action: 'shared',
        details: 'Shared with Finance Team',
        timestamp: '2024-03-01T10:00:00Z',
        ipAddress: '192.168.1.101'
      }
    ];
  };

  const getMockComments = async (reportId: string): Promise<Comment[]> => {
    return [
      {
        id: 'comm-001',
        reportId,
        userId: 2,
        userName: 'Jane Manager',
        userEmail: 'jane@triplink.com',
        content: 'The revenue numbers look great this month! Can we get a breakdown by region?',
        createdAt: '2024-03-10T15:30:00Z',
        updatedAt: '2024-03-10T15:30:00Z',
        isResolved: false,
        mentions: []
      },
      {
        id: 'comm-002',
        reportId,
        userId: 4,
        userName: 'Alice Finance',
        userEmail: 'alice@triplink.com',
        content: 'I can provide the regional breakdown. Will update the report tomorrow.',
        parentId: 'comm-001',
        createdAt: '2024-03-11T09:15:00Z',
        updatedAt: '2024-03-11T09:15:00Z',
        isResolved: false,
        mentions: ['Jane Manager']
      }
    ];
  };

  const handleShareReport = () => {
    setShareFormData({
      reportId: '',
      itemType: 'report',
      shareWith: [],
      isPublic: false,
      message: '',
      expiresAt: '',
      permissions: [Permission.VIEW],
      allowComments: true,
      allowAnnotations: false,
      emailNotification: true
    });
    setShowShareModal(true);
  };

  const handleCreateLink = (item: SharedReport) => {
    setSelectedItem(item);
    setLinkFormData({
      name: `${item.name} - Public Link`,
      expiresAt: '',
      password: '',
      downloadLimit: undefined,
      allowedDomains: [],
      enableEmbed: false,
      embedTheme: 'light',
      showHeader: true,
      showFilters: true
    });
    setShowLinkModal(true);
  };

  const handleViewComments = async (item: SharedReport) => {
    setSelectedItem(item);
    const itemId = item.reportId || item.dashboardId || '';
    const commentsData = await getMockComments(itemId);
    setComments(commentsData);
    setShowCommentsModal(true);
  };

  const handleViewActivity = async (item: SharedReport) => {
    setSelectedItem(item);
    const itemId = item.reportId || item.dashboardId || '';
    const activityData = await getMockActivityLogs(itemId);
    setActivityLogs(activityData);
    setShowActivityModal(true);
  };

  const handleViewEmbed = (item: SharedReport) => {
    setSelectedItem(item);
    setShowEmbedModal(true);
  };

  const handleDeleteShare = (item: SharedReport) => {
    setSelectedItem(item);
    setShowDeleteModal(true);
  };

  const handleSubmitShare = async () => {
    try {
      // Mock API call
      toast.success('Report shared successfully');
      setShowShareModal(false);
      await loadData();
    } catch (error: any) {
      toast.error('Failed to share report');
    }
  };

  const handleSubmitLink = async () => {
    try {
      // Mock API call
      toast.success('Share link created successfully');
      setShowLinkModal(false);
      await loadData();
    } catch (error: any) {
      toast.error('Failed to create share link');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedItem) return;
    
    try {
      // Mock API call
      toast.success('Share removed successfully');
      setShowDeleteModal(false);
      setSelectedItem(null);
      await loadData();
    } catch (error: any) {
      toast.error('Failed to remove share');
    }
  };

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url).then(() => {
      toast.success('Link copied to clipboard');
    }).catch(() => {
      toast.error('Failed to copy link');
    });
  };

  const handleCopyEmbedCode = (embedCode: string) => {
    navigator.clipboard.writeText(embedCode).then(() => {
      toast.success('Embed code copied to clipboard');
    }).catch(() => {
      toast.error('Failed to copy embed code');
    });
  };

  const addShareTarget = () => {
    setShareFormData({
      ...shareFormData,
      shareWith: [
        ...shareFormData.shareWith,
        {
          type: 'user',
          targetId: '',
          name: '',
          email: '',
          permissions: [Permission.VIEW]
        }
      ]
    });
  };

  const removeShareTarget = (index: number) => {
    const newShareWith = shareFormData.shareWith.filter((_, i) => i !== index);
    setShareFormData({ ...shareFormData, shareWith: newShareWith });
  };

  const updateShareTarget = (index: number, field: string, value: any) => {
    const newShareWith = [...shareFormData.shareWith];
    newShareWith[index] = { ...newShareWith[index], [field]: value };
    setShareFormData({ ...shareFormData, shareWith: newShareWith });
  };

  const getPermissionBadge = (permission: Permission) => {
    const badgeVariants = {
      [Permission.VIEW]: 'secondary',
      [Permission.EDIT]: 'primary',
      [Permission.DELETE]: 'danger',
      [Permission.SHARE]: 'warning',
      [Permission.EXPORT]: 'info',
      [Permission.SCHEDULE]: 'success'
    };
    
    return (
      <Badge bg={badgeVariants[permission]} className="me-1">
        {permission.charAt(0).toUpperCase() + permission.slice(1)}
      </Badge>
    );
  };

  const getStatusBadge = (status: string) => {
    const badgeVariants = {
      active: 'success',
      pending: 'warning',
      expired: 'secondary',
      revoked: 'danger'
    };
    
    return <Badge bg={badgeVariants[status as keyof typeof badgeVariants]}>{status}</Badge>;
  };

  const formatDateTime = (dateString: string) => {
    try {
      const date = parseISO(dateString);
      return isValid(date) ? format(date, 'MMM dd, yyyy HH:mm') : 'Invalid Date';
    } catch {
      return 'Invalid Date';
    }
  };

  const filteredReports = sharedReports.filter(report => {
    const matchesSearch = searchTerm === '' || 
      report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = filterType === 'all' || report.itemType === filterType;
    const matchesSharedBy = filterSharedBy === 'all' || report.sharedByName === filterSharedBy;
    
    // Filter by tab
    if (activeTab === 'shared-by-me') {
      return matchesSearch && matchesType && report.sharedBy === 1; // Current user ID
    } else if (activeTab === 'shared-with-me') {
      return matchesSearch && matchesType && (
        report.sharedWith.some(sw => sw.targetId === 1) || // Shared directly with user
        report.isPublic
      );
    } else if (activeTab === 'public') {
      return matchesSearch && matchesType && report.isPublic;
    }
    
    return matchesSearch && matchesType && matchesSharedBy;
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="report-sharing">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2>Report Sharing & Collaboration</h2>
              <p className="text-muted">Manage report sharing, permissions, and collaboration features</p>
            </div>
            <Button variant="primary" onClick={handleShareReport}>
              <FaShare className="me-2" />
              Share Report
            </Button>
          </div>
        </Col>
      </Row>

      {/* Filters */}
      <Card className="mb-4">
        <Card.Body>
          <Row>
            <Col md={3}>
              <Form.Group>
                <Form.Label>Type</Form.Label>
                <Form.Select 
                  value={filterType} 
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  <option value="all">All Types</option>
                  <option value="report">Reports</option>
                  <option value="dashboard">Dashboards</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>Shared By</Form.Label>
                <Form.Select 
                  value={filterSharedBy} 
                  onChange={(e) => setFilterSharedBy(e.target.value)}
                >
                  <option value="all">All Users</option>
                  <option value="John Admin">John Admin</option>
                  <option value="Jane Manager">Jane Manager</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Search</Form.Label>
                <InputGroup>
                  <InputGroup.Text>
                    <FaSearch />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Search by name, description, or tags..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </InputGroup>
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Shared Reports List */}
      <Card>
        <Card.Header>
          <Tabs 
            activeKey={activeTab} 
            onSelect={(key) => setActiveTab(key || 'shared-with-me')}
            className="border-0"
          >
            <Tab eventKey="shared-with-me" title={
              <span>
                <FaUsers className="me-2" />
                Shared with Me ({filteredReports.filter(r => r.sharedWith.some(sw => sw.targetId === 1) || r.isPublic).length})
              </span>
            } />
            <Tab eventKey="shared-by-me" title={
              <span>
                <FaShare className="me-2" />
                Shared by Me ({filteredReports.filter(r => r.sharedBy === 1).length})
              </span>
            } />
            <Tab eventKey="public" title={
              <span>
                <FaGlobe className="me-2" />
                Public ({filteredReports.filter(r => r.isPublic).length})
              </span>
            } />
          </Tabs>
        </Card.Header>
        <Card.Body>
          {filteredReports.length === 0 ? (
            <Alert variant="info">
              <div className="text-center py-4">
                <FaShare size={48} className="text-muted mb-3" />
                <h5>No Shared Reports</h5>
                <p className="text-muted">
                  {activeTab === 'shared-by-me' 
                    ? "You haven't shared any reports yet."
                    : activeTab === 'public'
                    ? "No public reports available."
                    : "No reports have been shared with you yet."
                  }
                </p>
                {activeTab === 'shared-by-me' && (
                  <Button variant="primary" onClick={handleShareReport}>
                    <FaShare className="me-2" />
                    Share Your First Report
                  </Button>
                )}
              </div>
            </Alert>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Shared By</th>
                  <th>Shared With</th>
                  <th>Access</th>
                  <th>Last Activity</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReports.map((report) => (
                  <tr key={report.id}>
                    <td>
                      <div>
                        <div className="d-flex align-items-center">
                          <strong>{report.name}</strong>
                          {report.isPublic && (
                            <FaGlobe className="ms-2 text-success" title="Public" />
                          )}
                          {report.collaborationEnabled && (
                            <FaComment className="ms-2 text-primary" title="Comments Enabled" />
                          )}
                        </div>
                        <small className="text-muted">
                          {report.description}
                        </small>
                        <div className="mt-1">
                          {report.tags.map((tag, idx) => (
                            <Badge key={idx} bg="outline-secondary" className="me-1 small">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </td>
                    <td>
                      <Badge bg={report.itemType === 'report' ? 'primary' : 'info'}>
                        {report.itemType === 'report' ? 'Report' : 'Dashboard'}
                      </Badge>
                      <br />
                      <small className="text-muted">{report.category}</small>
                    </td>
                    <td>
                      <div>
                        <strong>{report.sharedByName}</strong>
                        <br />
                        <small className="text-muted">
                          {formatDateTime(report.createdAt)}
                        </small>
                      </div>
                    </td>
                    <td>
                      <div>
                        {report.sharedWith.slice(0, 2).map((sw, idx) => (
                          <div key={idx} className="mb-1">
                            <span className="d-flex align-items-center">
                              {sw.type === 'user' ? <FaUsers className="me-1" /> : <FaShieldAlt className="me-1" />}
                              <small>{sw.name}</small>
                            </span>
                            <div>
                              {sw.permissions.map(permission => getPermissionBadge(permission))}
                            </div>
                          </div>
                        ))}
                        {report.sharedWith.length > 2 && (
                          <small className="text-muted">
                            +{report.sharedWith.length - 2} more
                          </small>
                        )}
                        {report.shareLinks.length > 0 && (
                          <div className="mt-1">
                            <FaLink className="me-1" />
                            <small className="text-muted">{report.shareLinks.length} public link(s)</small>
                          </div>
                        )}
                      </div>
                    </td>
                    <td>
                      <div>
                        <strong>{report.accessCount}</strong> views
                        <br />
                        {report.lastAccessed && (
                          <small className="text-muted">
                            Last: {formatDateTime(report.lastAccessed)}
                          </small>
                        )}
                      </div>
                    </td>
                    <td>
                      <small className="text-muted">
                        {formatDateTime(report.updatedAt)}
                      </small>
                    </td>
                    <td>
                      <Dropdown>
                        <Dropdown.Toggle variant="outline-secondary" size="sm">
                          Actions
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item onClick={() => window.open(`/reports/${report.reportId || report.dashboardId}`, '_blank')}>
                            <FaEye className="me-2" />
                            View
                          </Dropdown.Item>
                          <Dropdown.Item onClick={() => handleCreateLink(report)}>
                            <FaLink className="me-2" />
                            Create Link
                          </Dropdown.Item>
                          <Dropdown.Item onClick={() => handleViewEmbed(report)}>
                            <FaCode className="me-2" />
                            Embed Code
                          </Dropdown.Item>
                          <Dropdown.Divider />
                          {report.collaborationEnabled && (
                            <Dropdown.Item onClick={() => handleViewComments(report)}>
                              <FaComment className="me-2" />
                              Comments ({report.comments.length})
                            </Dropdown.Item>
                          )}
                          <Dropdown.Item onClick={() => handleViewActivity(report)}>
                            <FaHistory className="me-2" />
                            Activity Log
                          </Dropdown.Item>
                          <Dropdown.Divider />
                          <Dropdown.Item 
                            className="text-danger" 
                            onClick={() => handleDeleteShare(report)}
                          >
                            <FaTrash className="me-2" />
                            Remove Share
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      {/* Share Report Modal */}
      <Modal 
        show={showShareModal} 
        onHide={() => setShowShareModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Share Report or Dashboard</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Tabs defaultActiveKey="basic" className="mb-3">
            <Tab eventKey="basic" title="Basic Settings">
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Type</Form.Label>
                      <Form.Select
                        value={shareFormData.itemType}
                        onChange={(e) => setShareFormData({ 
                          ...shareFormData, 
                          itemType: e.target.value as 'report' | 'dashboard',
                          reportId: '' 
                        })}
                      >
                        <option value="report">Report</option>
                        <option value="dashboard">Dashboard</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>
                        {shareFormData.itemType === 'report' ? 'Report' : 'Dashboard'}
                      </Form.Label>
                      <Form.Select
                        value={shareFormData.reportId}
                        onChange={(e) => setShareFormData({ ...shareFormData, reportId: e.target.value })}
                        required
                      >
                        <option value="">Select a {shareFormData.itemType}...</option>
                        {(shareFormData.itemType === 'report' ? availableReports : availableDashboards).map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name} - {item.category}
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Check
                    type="switch"
                    id="public-switch"
                    label="Make this public (anyone with the link can access)"
                    checked={shareFormData.isPublic}
                    onChange={(e) => setShareFormData({ ...shareFormData, isPublic: e.target.checked })}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Default Permissions</Form.Label>
                  <div>
                    {Object.values(Permission).map((permission) => (
                      <Form.Check
                        key={permission}
                        inline
                        type="checkbox"
                        id={`permission-${permission}`}
                        label={permission.charAt(0).toUpperCase() + permission.slice(1)}
                        checked={shareFormData.permissions.includes(permission)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setShareFormData({
                              ...shareFormData,
                              permissions: [...shareFormData.permissions, permission]
                            });
                          } else {
                            setShareFormData({
                              ...shareFormData,
                              permissions: shareFormData.permissions.filter(p => p !== permission)
                            });
                          }
                        }}
                      />
                    ))}
                  </div>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Expiration Date (Optional)</Form.Label>
                  <Form.Control
                    type="datetime-local"
                    value={shareFormData.expiresAt}
                    onChange={(e) => setShareFormData({ ...shareFormData, expiresAt: e.target.value })}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Message (Optional)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={shareFormData.message}
                    onChange={(e) => setShareFormData({ ...shareFormData, message: e.target.value })}
                    placeholder="Add a message to share recipients..."
                  />
                </Form.Group>
              </Form>
            </Tab>

            <Tab eventKey="recipients" title="Recipients">
              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <Form.Label>Share With</Form.Label>
                  <Button variant="outline-primary" size="sm" onClick={addShareTarget}>
                    <FaUserPlus className="me-1" />
                    Add Recipient
                  </Button>
                </div>
                {shareFormData.shareWith.map((target, index) => (
                  <Row key={index} className="mb-2 align-items-end">
                    <Col md={2}>
                      <Form.Select
                        value={target.type}
                        onChange={(e) => updateShareTarget(index, 'type', e.target.value)}
                      >
                        <option value="user">User</option>
                        <option value="role">Role</option>
                        <option value="group">Group</option>
                      </Form.Select>
                    </Col>
                    <Col md={3}>
                      <Form.Select
                        value={target.targetId}
                        onChange={(e) => {
                          const selectedUser = availableUsers.find(u => u.id.toString() === e.target.value);
                          updateShareTarget(index, 'targetId', e.target.value);
                          updateShareTarget(index, 'name', selectedUser?.name || '');
                          updateShareTarget(index, 'email', selectedUser?.email || '');
                        }}
                      >
                        <option value="">Select {target.type}...</option>
                        {target.type === 'user' && availableUsers.map((user) => (
                          <option key={user.id} value={user.id}>
                            {user.name}
                          </option>
                        ))}
                        {target.type === 'role' && (
                          <>
                            <option value="admin">Admin</option>
                            <option value="manager">Manager</option>
                            <option value="finance">Finance</option>
                            <option value="driver">Driver</option>
                          </>
                        )}
                      </Form.Select>
                    </Col>
                    <Col md={4}>
                      <div>
                        {Object.values(Permission).map((permission) => (
                          <Form.Check
                            key={permission}
                            inline
                            type="checkbox"
                            id={`target-${index}-permission-${permission}`}
                            label={permission}
                            checked={target.permissions.includes(permission)}
                            onChange={(e) => {
                              const newPermissions = e.target.checked
                                ? [...target.permissions, permission]
                                : target.permissions.filter(p => p !== permission);
                              updateShareTarget(index, 'permissions', newPermissions);
                            }}
                          />
                        ))}
                      </div>
                    </Col>
                    <Col md={2}>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => removeShareTarget(index)}
                        disabled={shareFormData.shareWith.length === 1}
                      >
                        <FaTrash />
                      </Button>
                    </Col>
                  </Row>
                ))}
              </div>
            </Tab>

            <Tab eventKey="collaboration" title="Collaboration">
              <Form>
                <Form.Group className="mb-3">
                  <Form.Check
                    type="switch"
                    id="comments-switch"
                    label="Allow comments and discussions"
                    checked={shareFormData.allowComments}
                    onChange={(e) => setShareFormData({ ...shareFormData, allowComments: e.target.checked })}
                  />
                  <Form.Text className="text-muted">
                    Recipients can add comments and participate in discussions
                  </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Check
                    type="switch"
                    id="annotations-switch"
                    label="Allow annotations and highlights"
                    checked={shareFormData.allowAnnotations}
                    onChange={(e) => setShareFormData({ ...shareFormData, allowAnnotations: e.target.checked })}
                  />
                  <Form.Text className="text-muted">
                    Recipients can add annotations and highlights to specific parts of the report
                  </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Check
                    type="switch"
                    id="notification-switch"
                    label="Send email notifications"
                    checked={shareFormData.emailNotification}
                    onChange={(e) => setShareFormData({ ...shareFormData, emailNotification: e.target.checked })}
                  />
                  <Form.Text className="text-muted">
                    Send email notifications to recipients when the report is shared
                  </Form.Text>
                </Form.Group>
              </Form>
            </Tab>
          </Tabs>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowShareModal(false)}>
            Cancel
          </Button>
          <Button 
            variant="primary" 
            onClick={handleSubmitShare}
            disabled={!shareFormData.reportId}
          >
            Share {shareFormData.itemType}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Create Link Modal */}
      <Modal 
        show={showLinkModal} 
        onHide={() => setShowLinkModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Create Public Share Link</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Link Name</Form.Label>
              <Form.Control
                type="text"
                value={linkFormData.name}
                onChange={(e) => setLinkFormData({ ...linkFormData, name: e.target.value })}
                placeholder="Enter a descriptive name for this link"
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Expiration Date (Optional)</Form.Label>
                  <Form.Control
                    type="datetime-local"
                    value={linkFormData.expiresAt}
                    onChange={(e) => setLinkFormData({ ...linkFormData, expiresAt: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Download Limit (Optional)</Form.Label>
                  <Form.Control
                    type="number"
                    value={linkFormData.downloadLimit || ''}
                    onChange={(e) => setLinkFormData({ 
                      ...linkFormData, 
                      downloadLimit: e.target.value ? parseInt(e.target.value) : undefined 
                    })}
                    placeholder="Unlimited"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Password Protection (Optional)</Form.Label>
              <Form.Control
                type="password"
                value={linkFormData.password}
                onChange={(e) => setLinkFormData({ ...linkFormData, password: e.target.value })}
                placeholder="Leave empty for no password"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Check
                type="switch"
                id="embed-switch"
                label="Enable embedding in external websites"
                checked={linkFormData.enableEmbed}
                onChange={(e) => setLinkFormData({ ...linkFormData, enableEmbed: e.target.checked })}
              />
            </Form.Group>

            {linkFormData.enableEmbed && (
              <>
                <Row>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Embed Theme</Form.Label>
                      <Form.Select
                        value={linkFormData.embedTheme}
                        onChange={(e) => setLinkFormData({ 
                          ...linkFormData, 
                          embedTheme: e.target.value as 'light' | 'dark' | 'auto' 
                        })}
                      >
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>
                        <option value="auto">Auto</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Check
                        type="switch"
                        id="embed-header-switch"
                        label="Show header"
                        checked={linkFormData.showHeader}
                        onChange={(e) => setLinkFormData({ ...linkFormData, showHeader: e.target.checked })}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Check
                        type="switch"
                        id="embed-filters-switch"
                        label="Show filters"
                        checked={linkFormData.showFilters}
                        onChange={(e) => setLinkFormData({ ...linkFormData, showFilters: e.target.checked })}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Allowed Domains (Optional)</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="example.com, another-site.com (comma separated)"
                    onChange={(e) => setLinkFormData({ 
                      ...linkFormData, 
                      allowedDomains: e.target.value.split(',').map(d => d.trim()).filter(d => d)
                    })}
                  />
                  <Form.Text className="text-muted">
                    Leave empty to allow embedding on any domain
                  </Form.Text>
                </Form.Group>
              </>
            )}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowLinkModal(false)}>
            Cancel
          </Button>
          <Button 
            variant="primary" 
            onClick={handleSubmitLink}
            disabled={!linkFormData.name}
          >
            Create Link
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Comments Modal */}
      <Modal 
        show={showCommentsModal} 
        onHide={() => setShowCommentsModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <FaComment className="me-2" />
            Comments - {selectedItem?.name}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: '500px', overflowY: 'auto' }}>
          {comments.length === 0 ? (
            <Alert variant="info">No comments yet. Be the first to start a discussion!</Alert>
          ) : (
            <ListGroup variant="flush">
              {comments.map((comment) => (
                <ListGroup.Item key={comment.id} className="border-0 px-0">
                  <div className="d-flex align-items-start">
                    <div className="flex-grow-1">
                      <div className="d-flex align-items-center mb-2">
                        <strong>{comment.userName}</strong>
                        <small className="text-muted ms-2">
                          {formatDateTime(comment.createdAt)}
                        </small>
                        {!comment.isResolved && (
                          <Badge bg="warning" className="ms-2">Open</Badge>
                        )}
                      </div>
                      <p className="mb-2">{comment.content}</p>
                      {comment.mentions.length > 0 && (
                        <div className="mb-2">
                          <small className="text-muted">Mentions: </small>
                          {comment.mentions.map((mention, idx) => (
                            <Badge key={idx} bg="secondary" className="me-1">
                              @{mention}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <Button variant="outline-success" size="sm">
                      <FaCheck />
                    </Button>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}

          {/* Add Comment Form */}
          <div className="mt-3 pt-3 border-top">
            <Form>
              <Form.Group>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Add a comment..."
                />
              </Form.Group>
              <div className="d-flex justify-content-end mt-2">
                <Button variant="primary" size="sm">
                  <FaComment className="me-1" />
                  Add Comment
                </Button>
              </div>
            </Form>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCommentsModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Activity Log Modal */}
      <Modal 
        show={showActivityModal} 
        onHide={() => setShowActivityModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <FaHistory className="me-2" />
            Activity Log - {selectedItem?.name}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Table responsive hover>
            <thead>
              <tr>
                <th>Time</th>
                <th>User</th>
                <th>Action</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {activityLogs.map((log) => (
                <tr key={log.id}>
                  <td>{formatDateTime(log.timestamp)}</td>
                  <td>{log.userName}</td>
                  <td>
                    <Badge bg={
                      log.action === 'shared' ? 'primary' :
                      log.action === 'accessed' ? 'success' :
                      log.action === 'commented' ? 'info' :
                      'secondary'
                    }>
                      {log.action}
                    </Badge>
                  </td>
                  <td>{log.details}</td>
                </tr>
              ))}
            </tbody>
          </Table>
          {activityLogs.length === 0 && (
            <Alert variant="info">No activity recorded yet</Alert>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowActivityModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Embed Code Modal */}
      <Modal 
        show={showEmbedModal} 
        onHide={() => setShowEmbedModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <FaCode className="me-2" />
            Embed Code - {selectedItem?.name}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedItem?.shareLinks.length === 0 ? (
            <Alert variant="warning">
              <FaExclamationTriangle className="me-2" />
              No public links available. Create a public link first to generate embed code.
            </Alert>
          ) : (
            <div>
              <p>Copy and paste this code into your website to embed the report:</p>
              {selectedItem?.shareLinks.map((link) => (
                <div key={link.id} className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <strong>{link.name}</strong>
                    <Button 
                      variant="outline-primary" 
                      size="sm"
                      onClick={() => handleCopyEmbedCode(link.embedCode || '')}
                    >
                      <FaCopy className="me-1" />
                      Copy Code
                    </Button>
                  </div>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={link.embedCode || ''}
                    readOnly
                    className="font-monospace"
                  />
                </div>
              ))}
              
              <Alert variant="info">
                <strong>Embedding Tips:</strong>
                <ul className="mb-0 mt-2">
                  <li>The embedded report will automatically adjust to your container size</li>
                  <li>Users will see a read-only version of the report</li>
                  <li>Embedded reports inherit the same permissions as the public link</li>
                  <li>Consider the theme and layout options when creating the public link</li>
                </ul>
              </Alert>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEmbedModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Remove Share</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>
            Are you sure you want to remove sharing for "{selectedItem?.name}"?
          </p>
          <p className="text-muted">
            This will revoke access for all shared users and deactivate any public links. 
            This action cannot be undone.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteConfirm}>
            Remove Share
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ReportSharing;