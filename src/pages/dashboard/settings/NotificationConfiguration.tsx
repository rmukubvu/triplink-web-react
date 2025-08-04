import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Button, Form, Badge, Tab, Tabs, Table, Modal, Alert } from 'react-bootstrap';
import { FaBell, FaEnvelope, FaSms, FaLink, FaSlack, FaPlus, FaEdit, FaTrash, FaPlay, FaEye, FaChartBar } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { Formik, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import {
  getNotificationChannels,
  getNotificationTemplates,
  getNotificationRules,
  getNotificationStats,
  createNotificationChannel,
  updateNotificationChannel,
  deleteNotificationChannel,
  testNotificationChannel,
  createNotificationTemplate,
  updateNotificationTemplate,
  deleteNotificationTemplate,
  createNotificationRule,
  updateNotificationRule,
  deleteNotificationRule,
  NotificationChannel,
  NotificationTemplate,
  NotificationRule,
  NotificationStats,
  getChannelIcon,
  getStatusColor,
  getPriorityColor
} from '../../../services/notificationService';
import { ProtectedRoute } from '../../../contexts/PermissionContext';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const channelValidationSchema = Yup.object().shape({
  name: Yup.string().required('Channel name is required'),
  type: Yup.string().required('Channel type is required'),
  configuration: Yup.object().required('Configuration is required')
});

const templateValidationSchema = Yup.object().shape({
  name: Yup.string().required('Template name is required'),
  subject: Yup.string().required('Subject is required'),
  content: Yup.string().required('Content is required'),
  type: Yup.string().required('Type is required'),
  category: Yup.string().required('Category is required')
});

const ruleValidationSchema = Yup.object().shape({
  name: Yup.string().required('Rule name is required'),
  event: Yup.string().required('Event is required'),
  channels: Yup.array().min(1, 'At least one channel is required'),
  template: Yup.string().required('Template is required')
});

const NotificationConfiguration: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('channels');
  const [loading, setLoading] = useState<boolean>(true);
  
  // Data states
  const [channels, setChannels] = useState<NotificationChannel[]>([]);
  const [templates, setTemplates] = useState<NotificationTemplate[]>([]);
  const [rules, setRules] = useState<NotificationRule[]>([]);
  const [stats, setStats] = useState<NotificationStats | null>(null);
  
  // Modal states
  const [showChannelModal, setShowChannelModal] = useState<boolean>(false);
  const [showTemplateModal, setShowTemplateModal] = useState<boolean>(false);
  const [showRuleModal, setShowRuleModal] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [channelsRes, templatesRes, rulesRes, statsRes] = await Promise.all([
        getNotificationChannels(),
        getNotificationTemplates(),
        getNotificationRules(),
        getNotificationStats()
      ]);
      
      setChannels(channelsRes.data);
      setTemplates(templatesRes.data);
      setRules(rulesRes.data);
      setStats(statsRes.data);
    } catch (error: any) {
      toast.error('Failed to load notification configuration');
    } finally {
      setLoading(false);
    }
  };

  // Channel Management
  const handleCreateChannel = () => {
    setEditingItem(null);
    setShowChannelModal(true);
  };

  const handleEditChannel = (channel: NotificationChannel) => {
    setEditingItem(channel);
    setShowChannelModal(true);
  };

  const handleDeleteChannel = async (channel: NotificationChannel) => {
    if (window.confirm(`Are you sure you want to delete the channel "${channel.name}"?`)) {
      try {
        await deleteNotificationChannel(channel.id);
        toast.success('Channel deleted successfully');
        fetchAllData();
      } catch (error: any) {
        toast.error('Failed to delete channel');
      }
    }
  };

  const handleTestChannel = async (channel: NotificationChannel) => {
    try {
      await testNotificationChannel(channel.id, {
        recipient: 'test@example.com',
        message: 'This is a test notification from TripLink'
      });
      toast.success('Test notification sent successfully');
    } catch (error: any) {
      toast.error('Failed to send test notification');
    }
  };

  const handleChannelSubmit = async (values: any) => {
    try {
      setIsSubmitting(true);
      if (editingItem) {
        await updateNotificationChannel(editingItem.id, values);
        toast.success('Channel updated successfully');
      } else {
        await createNotificationChannel(values);
        toast.success('Channel created successfully');
      }
      setShowChannelModal(false);
      fetchAllData();
    } catch (error: any) {
      toast.error('Failed to save channel');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Template Management
  const handleCreateTemplate = () => {
    setEditingItem(null);
    setShowTemplateModal(true);
  };

  const handleEditTemplate = (template: NotificationTemplate) => {
    setEditingItem(template);
    setShowTemplateModal(true);
  };

  const handleDeleteTemplate = async (template: NotificationTemplate) => {
    if (window.confirm(`Are you sure you want to delete the template "${template.name}"?`)) {
      try {
        await deleteNotificationTemplate(template.id);
        toast.success('Template deleted successfully');
        fetchAllData();
      } catch (error: any) {
        toast.error('Failed to delete template');
      }
    }
  };

  const handleTemplateSubmit = async (values: any) => {
    try {
      setIsSubmitting(true);
      if (editingItem) {
        await updateNotificationTemplate(editingItem.id, values);
        toast.success('Template updated successfully');
      } else {
        await createNotificationTemplate(values);
        toast.success('Template created successfully');
      }
      setShowTemplateModal(false);
      fetchAllData();
    } catch (error: any) {
      toast.error('Failed to save template');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Rule Management
  const handleCreateRule = () => {
    setEditingItem(null);
    setShowRuleModal(true);
  };

  const handleEditRule = (rule: NotificationRule) => {
    setEditingItem(rule);
    setShowRuleModal(true);
  };

  const handleDeleteRule = async (rule: NotificationRule) => {
    if (window.confirm(`Are you sure you want to delete the rule "${rule.name}"?`)) {
      try {
        await deleteNotificationRule(rule.id);
        toast.success('Rule deleted successfully');
        fetchAllData();
      } catch (error: any) {
        toast.error('Failed to delete rule');
      }
    }
  };

  const handleRuleSubmit = async (values: any) => {
    try {
      setIsSubmitting(true);
      if (editingItem) {
        await updateNotificationRule(editingItem.id, values);
        toast.success('Rule updated successfully');
      } else {
        await createNotificationRule(values);
        toast.success('Rule created successfully');
      }
      setShowRuleModal(false);
      fetchAllData();
    } catch (error: any) {
      toast.error('Failed to save rule');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getChannelIconComponent = (type: string) => {
    switch (type) {
      case 'email': return <FaEnvelope />;
      case 'sms': return <FaSms />;
      case 'push': return <FaBell />;
      case 'webhook': return <FaLink />;
      case 'slack': return <FaSlack />;
      default: return <FaBell />;
    }
  };

  const renderChannelsTab = () => (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5>Notification Channels</h5>
        <Button variant="primary" onClick={handleCreateChannel}>
          <FaPlus className="me-2" /> Add Channel
        </Button>
      </div>

      <Row>
        {channels.map((channel) => (
          <Col md={6} lg={4} key={channel.id} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="d-flex align-items-center">
                    <span className="me-2 text-primary" style={{ fontSize: '1.5rem' }}>
                      {getChannelIconComponent(channel.type)}
                    </span>
                    <div>
                      <h6 className="mb-0">{channel.name}</h6>
                      <small className="text-muted text-capitalize">{channel.type}</small>
                    </div>
                  </div>
                  <Badge bg={channel.isEnabled ? 'success' : 'secondary'}>
                    {channel.isEnabled ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                
                {channel.description && (
                  <p className="text-muted small mb-3">{channel.description}</p>
                )}
                
                <div className="d-flex gap-2">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => handleEditChannel(channel)}
                  >
                    <FaEdit />
                  </Button>
                  <Button
                    variant="outline-success"
                    size="sm"
                    onClick={() => handleTestChannel(channel)}
                    disabled={!channel.isEnabled}
                  >
                    <FaPlay />
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDeleteChannel(channel)}
                  >
                    <FaTrash />
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );

  const renderTemplatesTab = () => (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5>Notification Templates</h5>
        <Button variant="primary" onClick={handleCreateTemplate}>
          <FaPlus className="me-2" /> Add Template
        </Button>
      </div>

      <Table responsive hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Category</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {templates.map((template) => (
            <tr key={template.id}>
              <td><strong>{template.name}</strong></td>
              <td>
                <Badge bg="info" className="text-capitalize">
                  {template.type}
                </Badge>
              </td>
              <td>{template.category}</td>
              <td>{template.subject}</td>
              <td>
                <Badge bg={template.isActive ? 'success' : 'secondary'}>
                  {template.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </td>
              <td>
                <div className="d-flex gap-2">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => handleEditTemplate(template)}
                  >
                    <FaEdit />
                  </Button>
                  <Button variant="outline-info" size="sm">
                    <FaEye />
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDeleteTemplate(template)}
                  >
                    <FaTrash />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );

  const renderRulesTab = () => (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5>Notification Rules</h5>
        <Button variant="primary" onClick={handleCreateRule}>
          <FaPlus className="me-2" /> Add Rule
        </Button>
      </div>

      <Table responsive hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>Event</th>
            <th>Channels</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rules.map((rule) => (
            <tr key={rule.id}>
              <td>
                <strong>{rule.name}</strong>
                {rule.description && (
                  <div className="text-muted small">{rule.description}</div>
                )}
              </td>
              <td><code>{rule.event}</code></td>
              <td>
                {rule.channels.map((channelId, index) => {
                  const channel = channels.find(c => c.id === channelId);
                  return channel ? (
                    <Badge key={index} bg="secondary" className="me-1">
                      {channel.name}
                    </Badge>
                  ) : null;
                })}
              </td>
              <td>
                <Badge bg={getPriorityColor(rule.priority)} className="text-capitalize">
                  {rule.priority}
                </Badge>
              </td>
              <td>
                <Badge bg={rule.isActive ? 'success' : 'secondary'}>
                  {rule.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </td>
              <td>
                <div className="d-flex gap-2">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => handleEditRule(rule)}
                  >
                    <FaEdit />
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDeleteRule(rule)}
                  >
                    <FaTrash />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );

  const renderStatsTab = () => (
    <div>
      <h5 className="mb-4">Notification Statistics</h5>
      
      {stats && (
        <Row>
          <Col md={3} className="mb-4">
            <Card className="text-center">
              <Card.Body>
                <h3 className="text-primary">{stats.totalSent.toLocaleString()}</h3>
                <p className="mb-0">Total Sent</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-4">
            <Card className="text-center">
              <Card.Body>
                <h3 className="text-success">{stats.totalDelivered.toLocaleString()}</h3>
                <p className="mb-0">Delivered</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-4">
            <Card className="text-center">
              <Card.Body>
                <h3 className="text-danger">{stats.totalFailed.toLocaleString()}</h3>
                <p className="mb-0">Failed</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-4">
            <Card className="text-center">
              <Card.Body>
                <h3 className="text-info">{stats.deliveryRate.toFixed(1)}%</h3>
                <p className="mb-0">Delivery Rate</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </div>
  );

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  return (
    <ProtectedRoute requiredPermission="settings.update">
      <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Notification Configuration</h1>
          <Button variant="outline-primary">
            <FaChartBar className="me-2" /> View Analytics
          </Button>
        </div>

        <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k || 'channels')} className="mb-4">
          <Tab eventKey="channels" title="Channels">
            {renderChannelsTab()}
          </Tab>
          <Tab eventKey="templates" title="Templates">
            {renderTemplatesTab()}
          </Tab>
          <Tab eventKey="rules" title="Rules">
            {renderRulesTab()}
          </Tab>
          <Tab eventKey="stats" title="Statistics">
            {renderStatsTab()}
          </Tab>
        </Tabs>

        {/* Channel Modal */}
        <Modal show={showChannelModal} onHide={() => setShowChannelModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>{editingItem ? 'Edit Channel' : 'Create Channel'}</Modal.Title>
          </Modal.Header>
          <Formik
            initialValues={{
              name: editingItem?.name || '',
              type: editingItem?.type || 'email',
              description: editingItem?.description || '',
              isEnabled: editingItem?.isEnabled ?? true,
              configuration: editingItem?.configuration || {}
            }}
            validationSchema={channelValidationSchema}
            onSubmit={handleChannelSubmit}
            enableReinitialize
          >
            {({ handleSubmit, values, setFieldValue, touched, errors }) => (
              <Form onSubmit={handleSubmit}>
                <Modal.Body>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Channel Name</Form.Label>
                        <Field
                          type="text"
                          name="name"
                          className={`form-control ${touched.name && errors.name ? 'is-invalid' : ''}`}
                          placeholder="Enter channel name"
                        />
                        <ErrorMessage name="name" component="div" className="form-error" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Channel Type</Form.Label>
                        <Field as="select" name="type" className="form-control">
                          <option value="email">Email</option>
                          <option value="sms">SMS</option>
                          <option value="push">Push Notification</option>
                          <option value="webhook">Webhook</option>
                          <option value="slack">Slack</option>
                        </Field>
                      </Form.Group>
                    </Col>
                  </Row>
                  
                  <Form.Group className="mb-3">
                    <Form.Label>Description</Form.Label>
                    <Field
                      as="textarea"
                      rows={2}
                      name="description"
                      className="form-control"
                      placeholder="Optional description"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Check
                      type="checkbox"
                      label="Enable this channel"
                      checked={values.isEnabled}
                      onChange={(e) => setFieldValue('isEnabled', e.target.checked)}
                    />
                  </Form.Group>

                  <Alert variant="info">
                    <small>Channel configuration settings will be implemented based on the selected type.</small>
                  </Alert>
                </Modal.Body>
                <Modal.Footer>
                  <Button variant="secondary" onClick={() => setShowChannelModal(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? <LoadingSpinner size="sm" /> : (editingItem ? 'Update' : 'Create')}
                  </Button>
                </Modal.Footer>
              </Form>
            )}
          </Formik>
        </Modal>

        {/* Template Modal */}
        <Modal show={showTemplateModal} onHide={() => setShowTemplateModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>{editingItem ? 'Edit Template' : 'Create Template'}</Modal.Title>
          </Modal.Header>
          <Formik
            initialValues={{
              name: editingItem?.name || '',
              subject: editingItem?.subject || '',
              content: editingItem?.content || '',
              type: editingItem?.type || 'email',
              category: editingItem?.category || 'general',
              isActive: editingItem?.isActive ?? true
            }}
            validationSchema={templateValidationSchema}
            onSubmit={handleTemplateSubmit}
            enableReinitialize
          >
            {({ handleSubmit, values, setFieldValue, touched, errors }) => (
              <Form onSubmit={handleSubmit}>
                <Modal.Body>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Template Name</Form.Label>
                        <Field
                          type="text"
                          name="name"
                          className={`form-control ${touched.name && errors.name ? 'is-invalid' : ''}`}
                          placeholder="Enter template name"
                        />
                        <ErrorMessage name="name" component="div" className="form-error" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Type</Form.Label>
                        <Field as="select" name="type" className="form-control">
                          <option value="email">Email</option>
                          <option value="sms">SMS</option>
                          <option value="push">Push Notification</option>
                        </Field>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Category</Form.Label>
                        <Field
                          type="text"
                          name="category"
                          className={`form-control ${touched.category && errors.category ? 'is-invalid' : ''}`}
                          placeholder="e.g., trip, user, system"
                        />
                        <ErrorMessage name="category" component="div" className="form-error" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Check
                          type="checkbox"
                          label="Active template"
                          checked={values.isActive}
                          onChange={(e) => setFieldValue('isActive', e.target.checked)}
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label>Subject</Form.Label>
                    <Field
                      type="text"
                      name="subject"
                      className={`form-control ${touched.subject && errors.subject ? 'is-invalid' : ''}`}
                      placeholder="Enter subject line"
                    />
                    <ErrorMessage name="subject" component="div" className="form-error" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Content</Form.Label>
                    <Field
                      as="textarea"
                      rows={6}
                      name="content"
                      className={`form-control ${touched.content && errors.content ? 'is-invalid' : ''}`}
                      placeholder="Enter template content. Use {{variable}} for dynamic content."
                    />
                    <ErrorMessage name="content" component="div" className="form-error" />
                    <Form.Text className="text-muted">
                      Use variables like {{userName}}, {{tripId}}, {{date}} for dynamic content.
                    </Form.Text>
                  </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                  <Button variant="secondary" onClick={() => setShowTemplateModal(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? <LoadingSpinner size="sm" /> : (editingItem ? 'Update' : 'Create')}
                  </Button>
                </Modal.Footer>
              </Form>
            )}
          </Formik>
        </Modal>
      </div>
    </ProtectedRoute>
  );
};

export default NotificationConfiguration;