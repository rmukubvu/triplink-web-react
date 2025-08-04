import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Form, Badge, Tab, Tabs, Alert, Modal, Dropdown } from 'react-bootstrap';
import { FaPlus, FaEdit, FaTrash, FaCopy, FaPlay, FaPause, FaStop, FaShare, FaDownload, FaUpload, FaFilter, FaSearch, FaClock, FaCalendarAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  getTemplates,
  getTemplateStats,
  getPopularTemplates,
  getRecentTemplates,
  deleteTemplate,
  duplicateTemplate,
  toggleTemplateStatus,
  createRecurringTrips,
  pauseRecurringTrips,
  resumeRecurringTrips,
  stopRecurringTrips,
  formatTemplateCategory,
  getTemplateCategoryIcon,
  getRecurringFrequencyLabel,
  estimateTemplateUsage
} from '../../../services/templateService';
import {
  TripTemplate,
  TemplateFilter,
  TemplateStats,
  TemplateCategory,
  RecurringFrequency
} from '../../../types/template';
import { ProtectedRoute } from '../../../contexts/PermissionContext';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const TripTemplatesDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('my-templates');
  const [loading, setLoading] = useState<boolean>(false);
  
  // Data states
  const [templates, setTemplates] = useState<TripTemplate[]>([]);
  const [popularTemplates, setPopularTemplates] = useState<TripTemplate[]>([]);
  const [recentTemplates, setRecentTemplates] = useState<TripTemplate[]>([]);
  const [stats, setStats] = useState<TemplateStats | null>(null);
  
  // Filter and search states
  const [filters, setFilters] = useState<TemplateFilter>({
    sortBy: 'updated',
    sortOrder: 'desc'
  });
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showFilters, setShowFilters] = useState<boolean>(false);
  
  // Modal states
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);
  const [showBulkModal, setShowBulkModal] = useState<boolean>(false);
  const [selectedTemplate, setSelectedTemplate] = useState<TripTemplate | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);

  useEffect(() => {
    fetchData();
  }, [activeTab, filters]);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      const [templatesRes, statsRes, popularRes, recentRes] = await Promise.all([
        getTemplates(1, 20, { ...filters, search: searchQuery }),
        getTemplateStats(),
        getPopularTemplates(5),
        getRecentTemplates(5)
      ]);
      
      setTemplates(templatesRes.data.items);
      setStats(statsRes.data);
      setPopularTemplates(popularRes.data);
      setRecentTemplates(recentRes.data);
    } catch (error: any) {
      toast.error('Failed to load templates');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setFilters(prev => ({ ...prev, search: query }));
  };

  const handleFilterChange = (key: keyof TemplateFilter, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleDeleteTemplate = async (template: TripTemplate) => {
    try {
      await deleteTemplate(template.id);
      toast.success('Template deleted successfully');
      fetchData();
      setShowDeleteModal(false);
      setSelectedTemplate(null);
    } catch (error: any) {
      toast.error('Failed to delete template');
    }
  };

  const handleDuplicateTemplate = async (template: TripTemplate) => {
    try {
      await duplicateTemplate(template.id, {
        name: `${template.name} (Copy)`,
        description: template.description
      });
      toast.success('Template duplicated successfully');
      fetchData();
    } catch (error: any) {
      toast.error('Failed to duplicate template');
    }
  };

  const handleToggleStatus = async (template: TripTemplate) => {
    try {
      await toggleTemplateStatus(template.id, !template.isActive);
      toast.success(`Template ${template.isActive ? 'deactivated' : 'activated'} successfully`);
      fetchData();
    } catch (error: any) {
      toast.error('Failed to update template status');
    }
  };

  const handleRecurringAction = async (template: TripTemplate, action: 'create' | 'pause' | 'resume' | 'stop') => {
    try {
      switch (action) {
        case 'create':
          await createRecurringTrips(template.id);
          toast.success('Recurring trips created successfully');
          break;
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
      fetchData();
    } catch (error: any) {
      toast.error(`Failed to ${action} recurring trips`);
    }
  };

  const renderTemplateCard = (template: TripTemplate) => {
    const usage = estimateTemplateUsage(template);
    
    return (
      <Col lg={6} xl={4} key={template.id} className="mb-4">
        <Card className="h-100">
          <Card.Header className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              <i className={`fas ${getTemplateCategoryIcon(template.category)} me-2 text-primary`} />
              <div>
                <h6 className="mb-0">{template.name}</h6>
                <small className="text-muted">{formatTemplateCategory(template.category)}</small>
              </div>
            </div>
            <div className="d-flex align-items-center gap-1">
              {template.recurringSettings?.isRecurring && (
                <Badge bg="info" className="me-1">
                  <FaClock className="me-1" />
                  Recurring
                </Badge>
              )}
              {!template.isActive && (
                <Badge bg="secondary">Inactive</Badge>
              )}
              <Dropdown>
                <Dropdown.Toggle variant="outline-secondary" size="sm">
                  <i className="fas fa-ellipsis-v" />
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => console.log('Edit template')}>
                    <FaEdit className="me-2" /> Edit
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => handleDuplicateTemplate(template)}>
                    <FaCopy className="me-2" /> Duplicate
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => handleToggleStatus(template)}>
                    {template.isActive ? (
                      <>
                        <FaPause className="me-2" /> Deactivate
                      </>
                    ) : (
                      <>
                        <FaPlay className="me-2" /> Activate
                      </>
                    )}
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={() => console.log('Share template')}>
                    <FaShare className="me-2" /> Share
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => console.log('Export template')}>
                    <FaDownload className="me-2" /> Export
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item 
                    className="text-danger"
                    onClick={() => {
                      setSelectedTemplate(template);
                      setShowDeleteModal(true);
                    }}
                  >
                    <FaTrash className="me-2" /> Delete
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </Card.Header>
          
          <Card.Body>
            {template.description && (
              <p className="text-muted small mb-3">{template.description}</p>
            )}
            
            {/* Route Info */}
            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="small fw-bold">Route</span>
                <Badge bg="outline-secondary">{template.templateData.locations.waypoints.length + 2} stops</Badge>
              </div>
              <div className="small text-muted">
                <div>From: {template.templateData.locations.origin.address}</div>
                <div>To: {template.templateData.locations.destination.address}</div>
              </div>
            </div>
            
            {/* Loads Info */}
            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="small fw-bold">Loads</span>
                <Badge bg="outline-secondary">{template.templateData.loads.length}</Badge>
              </div>
              <div className="small text-muted">
                {template.templateData.loads.slice(0, 2).map((load, index) => (
                  <div key={index}>{load.name} ({load.weight}kg)</div>
                ))}
                {template.templateData.loads.length > 2 && (
                  <div>+{template.templateData.loads.length - 2} more</div>
                )}
              </div>
            </div>
            
            {/* Estimates */}
            <Row className="text-center mb-3">
              <Col xs={4}>
                <div className="small text-muted">Distance</div>
                <div className="fw-bold">{usage.estimatedDistance}km</div>
              </Col>
              <Col xs={4}>
                <div className="small text-muted">Duration</div>
                <div className="fw-bold">{usage.estimatedDuration}h</div>
              </Col>
              <Col xs={4}>
                <div className="small text-muted">Cost</div>
                <div className="fw-bold">${usage.estimatedCost}</div>
              </Col>
            </Row>
            
            {/* Recurring Info */}
            {template.recurringSettings?.isRecurring && (
              <Alert variant="info" className="small mb-3">
                <div className="d-flex justify-content-between align-items-center">
                  <span>
                    <FaClock className="me-1" />
                    {getRecurringFrequencyLabel(template.recurringSettings.frequency)}
                  </span>
                  <div className="d-flex gap-1">
                    <Button 
                      variant="outline-success" 
                      size="sm"
                      onClick={() => handleRecurringAction(template, 'create')}
                    >
                      <FaPlay />
                    </Button>
                    <Button 
                      variant="outline-warning" 
                      size="sm"
                      onClick={() => handleRecurringAction(template, 'pause')}
                    >
                      <FaPause />
                    </Button>
                    <Button 
                      variant="outline-danger" 
                      size="sm"
                      onClick={() => handleRecurringAction(template, 'stop')}
                    >
                      <FaStop />
                    </Button>
                  </div>
                </div>
              </Alert>
            )}
            
            {/* Tags */}
            {template.tags.length > 0 && (
              <div className="mb-3">
                {template.tags.slice(0, 3).map((tag, index) => (
                  <Badge key={index} bg="light" text="dark" className="me-1 mb-1">
                    {tag}
                  </Badge>
                ))}
                {template.tags.length > 3 && (
                  <Badge bg="light" text="dark">+{template.tags.length - 3}</Badge>
                )}
              </div>
            )}
            
            {/* Usage Stats */}
            <div className="d-flex justify-content-between align-items-center text-muted small">
              <span>Used {template.usageCount} times</span>
              <span>Updated {new Date(template.updatedAt).toLocaleDateString()}</span>
            </div>
          </Card.Body>
          
          <Card.Footer>
            <div className="d-flex gap-2">
              <Button variant="primary" size="sm" className="flex-grow-1">
                Use Template
              </Button>
              <Button variant="outline-secondary" size="sm">
                <FaEdit />
              </Button>
            </div>
          </Card.Footer>
        </Card>
      </Col>
    );
  };

  const renderMyTemplatesTab = () => (
    <div>
      {/* Search and Filters */}
      <Card className="mb-4">
        <Card.Body>
          <Row className="align-items-end">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Search Templates</Form.Label>
                <div className="position-relative">
                  <Form.Control
                    type="text"
                    placeholder="Search by name, description, or tags..."
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                  />
                  <FaSearch className="position-absolute top-50 end-0 translate-middle-y me-3 text-muted" />
                </div>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>Category</Form.Label>
                <Form.Select
                  value={filters.category || ''}
                  onChange={(e) => handleFilterChange('category', e.target.value || undefined)}
                >
                  <option value="">All Categories</option>
                  {Object.values(TemplateCategory).map(category => (
                    <option key={category} value={category}>
                      {formatTemplateCategory(category)}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <div className="d-flex gap-2">
                <Button 
                  variant="outline-secondary" 
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <FaFilter className="me-2" />
                  Filters
                </Button>
                <Button variant="primary" onClick={() => setShowCreateModal(true)}>
                  <FaPlus className="me-2" />
                  New Template
                </Button>
              </div>
            </Col>
          </Row>
          
          {/* Advanced Filters */}
          {showFilters && (
            <Row className="mt-3 pt-3 border-top">
              <Col md={3}>
                <Form.Group>
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    value={filters.isActive?.toString() || ''}
                    onChange={(e) => handleFilterChange('isActive', e.target.value ? e.target.value === 'true' : undefined)}
                  >
                    <option value="">All</option>
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group>
                  <Form.Label>Recurring</Form.Label>
                  <Form.Select
                    value={filters.hasRecurring?.toString() || ''}
                    onChange={(e) => handleFilterChange('hasRecurring', e.target.value ? e.target.value === 'true' : undefined)}
                  >
                    <option value="">All</option>
                    <option value="true">Recurring</option>
                    <option value="false">One-time</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group>
                  <Form.Label>Sort By</Form.Label>
                  <Form.Select
                    value={filters.sortBy || 'updated'}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  >
                    <option value="name">Name</option>
                    <option value="created">Created Date</option>
                    <option value="updated">Updated Date</option>
                    <option value="usage">Usage Count</option>
                    <option value="category">Category</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group>
                  <Form.Label>Order</Form.Label>
                  <Form.Select
                    value={filters.sortOrder || 'desc'}
                    onChange={(e) => handleFilterChange('sortOrder', e.target.value as 'asc' | 'desc')}
                  >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
          )}
        </Card.Body>
      </Card>

      {/* Templates Grid */}
      {loading ? (
        <div className="text-center py-5">
          <LoadingSpinner />
        </div>
      ) : templates.length === 0 ? (
        <Card>
          <Card.Body className="text-center py-5">
            <i className="fas fa-file-alt fa-3x text-muted mb-3" />
            <h5>No Templates Found</h5>
            <p className="text-muted">Create your first trip template to get started.</p>
            <Button variant="primary" onClick={() => setShowCreateModal(true)}>
              <FaPlus className="me-2" />
              Create Template
            </Button>
          </Card.Body>
        </Card>
      ) : (
        <Row>
          {templates.map(renderTemplateCard)}
        </Row>
      )}
    </div>
  );

  const renderLibraryTab = () => (
    <div>
      {/* Popular Templates */}
      <Card className="mb-4">
        <Card.Header>
          <h6 className="mb-0">Popular Templates</h6>
        </Card.Header>
        <Card.Body>
          <Row>
            {popularTemplates.map(template => (
              <Col md={6} lg={4} key={template.id} className="mb-3">
                <Card className="h-100 border">
                  <Card.Body>
                    <div className="d-flex align-items-center mb-2">
                      <i className={`fas ${getTemplateCategoryIcon(template.category)} me-2 text-primary`} />
                      <div>
                        <h6 className="mb-0">{template.name}</h6>
                        <small className="text-muted">{formatTemplateCategory(template.category)}</small>
                      </div>
                    </div>
                    <p className="small text-muted mb-2">{template.description}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">Used {template.usageCount} times</small>
                      <Button variant="outline-primary" size="sm">
                        Use Template
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Card.Body>
      </Card>

      {/* Recent Templates */}
      <Card>
        <Card.Header>
          <h6 className="mb-0">Recently Added</h6>
        </Card.Header>
        <Card.Body>
          <Row>
            {recentTemplates.map(template => (
              <Col md={6} lg={4} key={template.id} className="mb-3">
                <Card className="h-100 border">
                  <Card.Body>
                    <div className="d-flex align-items-center mb-2">
                      <i className={`fas ${getTemplateCategoryIcon(template.category)} me-2 text-primary`} />
                      <div>
                        <h6 className="mb-0">{template.name}</h6>
                        <small className="text-muted">{formatTemplateCategory(template.category)}</small>
                      </div>
                    </div>
                    <p className="small text-muted mb-2">{template.description}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">Added {new Date(template.createdAt).toLocaleDateString()}</small>
                      <Button variant="outline-primary" size="sm">
                        Use Template
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Card.Body>
      </Card>
    </div>
  );

  const renderStatsTab = () => (
    <div>
      {stats && (
        <>
          {/* Overview Stats */}
          <Row className="mb-4">
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-primary">{stats.totalTemplates}</h3>
                  <p className="mb-0">Total Templates</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-success">{stats.activeTemplates}</h3>
                  <p className="mb-0">Active Templates</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-info">{stats.recurringTemplates}</h3>
                  <p className="mb-0">Recurring Templates</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-warning">{stats.totalUsage}</h3>
                  <p className="mb-0">Total Usage</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Category Breakdown */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">Templates by Category</h6>
            </Card.Header>
            <Card.Body>
              <Row>
                {stats.topCategories.map((item, index) => (
                  <Col md={6} lg={4} key={index} className="mb-3">
                    <div className="d-flex align-items-center">
                      <i className={`fas ${getTemplateCategoryIcon(item.category)} me-3 text-primary`} />
                      <div className="flex-grow-1">
                        <div className="fw-bold">{formatTemplateCategory(item.category)}</div>
                        <div className="text-muted small">{item.count} templates</div>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>

          {/* Recent Activity */}
          <Card>
            <Card.Header>
              <h6 className="mb-0">Recent Activity</h6>
            </Card.Header>
            <Card.Body>
              {stats.recentActivity.length === 0 ? (
                <div className="text-center py-3 text-muted">
                  No recent activity
                </div>
              ) : (
                <div>
                  {stats.recentActivity.map((activity, index) => (
                    <div key={index} className="d-flex align-items-center mb-3">
                      <div className="me-3">
                        {activity.type === 'created' && <i className="fas fa-plus-circle text-success" />}
                        {activity.type === 'updated' && <i className="fas fa-edit text-primary" />}
                        {activity.type === 'used' && <i className="fas fa-play text-info" />}
                        {activity.type === 'deleted' && <i className="fas fa-trash text-danger" />}
                        {activity.type === 'shared' && <i className="fas fa-share text-warning" />}
                      </div>
                      <div className="flex-grow-1">
                        <div className="fw-bold">{activity.templateName}</div>
                        <div className="text-muted small">
                          {activity.type} by {activity.userName} • {new Date(activity.timestamp).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>
        </>
      )}
    </div>
  );

  return (
    <ProtectedRoute requiredPermission="templates.read">
      <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Trip Templates</h1>
          <div className="d-flex gap-2">
            <Button variant="outline-secondary">
              <FaUpload className="me-2" />
              Import
            </Button>
            <Button variant="outline-info" onClick={() => setShowBulkModal(true)}>
              <FaCalendarAlt className="me-2" />
              Bulk Create
            </Button>
            <Button variant="primary" onClick={() => setShowCreateModal(true)}>
              <FaPlus className="me-2" />
              New Template
            </Button>
          </div>
        </div>

        <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k || 'my-templates')} className="mb-4">
          <Tab eventKey="my-templates" title="My Templates">
            {renderMyTemplatesTab()}
          </Tab>
          <Tab eventKey="library" title="Template Library">
            {renderLibraryTab()}
          </Tab>
          <Tab eventKey="stats" title="Statistics">
            {renderStatsTab()}
          </Tab>
        </Tabs>

        {/* Delete Confirmation Modal */}
        <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Delete Template</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Alert variant="warning">
              <strong>Warning:</strong> This action cannot be undone.
            </Alert>
            <p>Are you sure you want to delete the template "{selectedTemplate?.name}"?</p>
            {selectedTemplate?.usageCount && selectedTemplate.usageCount > 0 && (
              <Alert variant="info">
                This template has been used {selectedTemplate.usageCount} times.
              </Alert>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button 
              variant="danger" 
              onClick={() => selectedTemplate && handleDeleteTemplate(selectedTemplate)}
            >
              Delete Template
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Create Template Modal Placeholder */}
        <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Create New Template</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Alert variant="info">
              Template creation wizard will be implemented here.
            </Alert>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button variant="primary">
              Create Template
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Bulk Create Modal Placeholder */}
        <Modal show={showBulkModal} onHide={() => setShowBulkModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Bulk Trip Creation</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Alert variant="info">
              Bulk trip creation interface will be implemented here.
            </Alert>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowBulkModal(false)}>
              Cancel
            </Button>
            <Button variant="primary">
              Create Trips
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </ProtectedRoute>
  );
};

export default TripTemplatesDashboard;