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
  Tabs
} from 'react-bootstrap';
import { 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaClock, 
  FaPlay, 
  FaPause, 
  FaEye,
  FaDownload,
  FaEnvelope,
  FaCog,
  FaHistory,
  FaCalendarAlt,
  FaFileExport,
  FaUsers,
  FaCopy
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { format, parseISO, isValid } from 'date-fns';
import { customReportsService } from '../../services/customReportsService';
import {
  CustomReport,
  ReportSchedule,
  ScheduleFrequency,
  ExportFormat,
  DeliveryMethod,
  RecipientType,
  ScheduleRecipient,
  ReportCategory
} from '../../types/customReports';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import './ScheduledReports.css';

// Additional types for scheduled reports management
interface ScheduledReport {
  id: string;
  reportId: string;
  reportName: string;
  reportCategory: ReportCategory;
  schedule: ReportSchedule;
  lastRun?: string;
  nextRun: string;
  status: 'active' | 'paused' | 'error';
  createdBy: number;
  createdAt: string;
  updatedAt: string;
}

interface ScheduleExecution {
  id: string;
  scheduleId: string;
  executedAt: string;
  status: 'success' | 'failed' | 'running';
  duration: number;
  recordCount?: number;
  fileSize?: number;
  errorMessage?: string;
}

interface ScheduleFormData {
  reportId: string;
  enabled: boolean;
  frequency: ScheduleFrequency;
  cronExpression?: string;
  timezone: string;
  startDate: string;
  endDate?: string;
  recipients: ScheduleRecipient[];
  format: ExportFormat;
  deliveryMethod: DeliveryMethod;
  emailSubject: string;
  emailBody: string;
  parameters?: Record<string, any>;
}

const ScheduledReports: React.FC = () => {
  // State management
  const [loading, setLoading] = useState<boolean>(true);
  const [scheduledReports, setScheduledReports] = useState<ScheduledReport[]>([]);
  const [availableReports, setAvailableReports] = useState<CustomReport[]>([]);
  const [executions, setExecutions] = useState<ScheduleExecution[]>([]);
  const [selectedSchedule, setSelectedSchedule] = useState<ScheduledReport | null>(null);
  
  // Modal states
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [showExecutionModal, setShowExecutionModal] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  
  // Form state
  const [formData, setFormData] = useState<ScheduleFormData>({
    reportId: '',
    enabled: true,
    frequency: ScheduleFrequency.WEEKLY,
    cronExpression: '',
    timezone: 'America/New_York',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    recipients: [{ type: RecipientType.EMAIL, address: '', name: '' }],
    format: ExportFormat.PDF,
    deliveryMethod: DeliveryMethod.EMAIL,
    emailSubject: 'Scheduled Report - {{reportName}}',
    emailBody: 'Please find the attached scheduled report.',
    parameters: {}
  });

  // Filter states
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [frequencyFilter, setFrequencyFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Load data on component mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [scheduledReportsData, reportsData] = await Promise.all([
        customReportsService.getScheduledReports(),
        customReportsService.getReports()
      ]);
      
      // Map the API response to our interface
      const mappedScheduledReports: ScheduledReport[] = scheduledReportsData.map((item: any) => ({
        id: item.id,
        reportId: item.reportId,
        reportName: item.reportName || item.report?.name || 'Unknown Report',
        reportCategory: item.report?.category || ReportCategory.CUSTOM,
        schedule: item.schedule || item,
        lastRun: item.lastRun,
        nextRun: item.nextRun || calculateNextRun(item.schedule || item),
        status: item.enabled ? (item.lastExecutionStatus === 'failed' ? 'error' : 'active') : 'paused',
        createdBy: item.createdBy || 1,
        createdAt: item.createdAt || new Date().toISOString(),
        updatedAt: item.updatedAt || new Date().toISOString()
      }));

      setScheduledReports(mappedScheduledReports);
      setAvailableReports(reportsData);
    } catch (error: any) {
      console.error('Error loading data:', error);
      toast.error('Failed to load scheduled reports');
    } finally {
      setLoading(false);
    }
  };

  const calculateNextRun = (schedule: ReportSchedule): string => {
    // Simple next run calculation - in a real app this would be more sophisticated
    const now = new Date();
    const nextRun = new Date(now);
    
    switch (schedule.frequency) {
      case ScheduleFrequency.DAILY:
        nextRun.setDate(now.getDate() + 1);
        break;
      case ScheduleFrequency.WEEKLY:
        nextRun.setDate(now.getDate() + 7);
        break;
      case ScheduleFrequency.MONTHLY:
        nextRun.setMonth(now.getMonth() + 1);
        break;
      default:
        nextRun.setDate(now.getDate() + 1);
    }
    
    return nextRun.toISOString();
  };

  const loadExecutionHistory = async (scheduleId: string) => {
    try {
      // Mock execution history - in real app this would be an API call
      const mockExecutions: ScheduleExecution[] = [
        {
          id: 'exec-1',
          scheduleId,
          executedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          status: 'success',
          duration: 2300,
          recordCount: 156,
          fileSize: 2048
        },
        {
          id: 'exec-2',
          scheduleId,
          executedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'success',
          duration: 1800,
          recordCount: 142,
          fileSize: 1920
        },
        {
          id: 'exec-3',
          scheduleId,
          executedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'failed',
          duration: 500,
          errorMessage: 'Database connection timeout'
        }
      ];
      setExecutions(mockExecutions);
    } catch (error: any) {
      toast.error('Failed to load execution history');
    }
  };

  const handleCreateSchedule = () => {
    setFormData({
      reportId: '',
      enabled: true,
      frequency: ScheduleFrequency.WEEKLY,
      cronExpression: '',
      timezone: 'America/New_York',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      recipients: [{ type: RecipientType.EMAIL, address: '', name: '' }],
      format: ExportFormat.PDF,
      deliveryMethod: DeliveryMethod.EMAIL,
      emailSubject: 'Scheduled Report - {{reportName}}',
      emailBody: 'Please find the attached scheduled report.',
      parameters: {}
    });
    setShowCreateModal(true);
  };

  const handleEditSchedule = (schedule: ScheduledReport) => {
    setSelectedSchedule(schedule);
    setFormData({
      reportId: schedule.reportId,
      enabled: schedule.schedule.enabled,
      frequency: schedule.schedule.frequency,
      cronExpression: schedule.schedule.cronExpression || '',
      timezone: schedule.schedule.timezone,
      startDate: schedule.schedule.startDate.split('T')[0],
      endDate: schedule.schedule.endDate?.split('T')[0] || '',
      recipients: schedule.schedule.recipients,
      format: schedule.schedule.format,
      deliveryMethod: schedule.schedule.deliveryMethod,
      emailSubject: schedule.schedule.parameters?.emailSubject || 'Scheduled Report - {{reportName}}',
      emailBody: schedule.schedule.parameters?.emailBody || 'Please find the attached scheduled report.',
      parameters: schedule.schedule.parameters || {}
    });
    setShowEditModal(true);
  };

  const handleViewExecutions = (schedule: ScheduledReport) => {
    setSelectedSchedule(schedule);
    loadExecutionHistory(schedule.id);
    setShowExecutionModal(true);
  };

  const handleDeleteSchedule = (schedule: ScheduledReport) => {
    setSelectedSchedule(schedule);
    setShowDeleteModal(true);
  };

  const handleToggleStatus = async (schedule: ScheduledReport) => {
    try {
      const updatedSchedule = {
        ...schedule.schedule,
        enabled: !schedule.schedule.enabled
      };
      
      await customReportsService.updateSchedule(schedule.id, updatedSchedule);
      await loadData();
      toast.success(`Schedule ${updatedSchedule.enabled ? 'enabled' : 'disabled'} successfully`);
    } catch (error: any) {
      toast.error('Failed to update schedule status');
    }
  };

  const handleRunNow = async (schedule: ScheduledReport) => {
    try {
      // Mock immediate execution - in real app this would trigger the report
      toast.info('Report execution started...');
      // Simulate execution delay
      setTimeout(() => {
        toast.success('Report executed successfully');
        loadData();
      }, 2000);
    } catch (error: any) {
      toast.error('Failed to execute report');
    }
  };

  const handleSubmitForm = async () => {
    try {
      const scheduleData = {
        reportId: formData.reportId,
        schedule: {
          id: selectedSchedule?.id || '',
          enabled: formData.enabled,
          frequency: formData.frequency,
          cronExpression: formData.cronExpression,
          timezone: formData.timezone,
          startDate: formData.startDate + 'T09:00:00Z',
          endDate: formData.endDate ? formData.endDate + 'T23:59:59Z' : undefined,
          recipients: formData.recipients.filter(r => r.address.trim() !== ''),
          format: formData.format,
          deliveryMethod: formData.deliveryMethod,
          parameters: {
            ...formData.parameters,
            emailSubject: formData.emailSubject,
            emailBody: formData.emailBody
          }
        }
      };

      if (selectedSchedule) {
        await customReportsService.updateSchedule(selectedSchedule.id, scheduleData.schedule);
        toast.success('Schedule updated successfully');
      } else {
        await customReportsService.scheduleReport(formData.reportId, scheduleData.schedule);
        toast.success('Schedule created successfully');
      }

      setShowCreateModal(false);
      setShowEditModal(false);
      setSelectedSchedule(null);
      await loadData();
    } catch (error: any) {
      toast.error('Failed to save schedule');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedSchedule) return;

    try {
      await customReportsService.deleteSchedule(selectedSchedule.id);
      toast.success('Schedule deleted successfully');
      setShowDeleteModal(false);
      setSelectedSchedule(null);
      await loadData();
    } catch (error: any) {
      toast.error('Failed to delete schedule');
    }
  };

  const addRecipient = () => {
    setFormData({
      ...formData,
      recipients: [...formData.recipients, { type: RecipientType.EMAIL, address: '', name: '' }]
    });
  };

  const removeRecipient = (index: number) => {
    const newRecipients = formData.recipients.filter((_, i) => i !== index);
    setFormData({ ...formData, recipients: newRecipients });
  };

  const updateRecipient = (index: number, field: string, value: string) => {
    const newRecipients = [...formData.recipients];
    newRecipients[index] = { ...newRecipients[index], [field]: value };
    setFormData({ ...formData, recipients: newRecipients });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge bg="success">Active</Badge>;
      case 'paused':
        return <Badge bg="secondary">Paused</Badge>;
      case 'error':
        return <Badge bg="danger">Error</Badge>;
      default:
        return <Badge bg="secondary">Unknown</Badge>;
    }
  };

  const getFrequencyLabel = (frequency: ScheduleFrequency) => {
    switch (frequency) {
      case ScheduleFrequency.DAILY:
        return 'Daily';
      case ScheduleFrequency.WEEKLY:
        return 'Weekly';
      case ScheduleFrequency.MONTHLY:
        return 'Monthly';
      case ScheduleFrequency.QUARTERLY:
        return 'Quarterly';
      case ScheduleFrequency.YEARLY:
        return 'Yearly';
      case ScheduleFrequency.CUSTOM:
        return 'Custom';
      default:
        return frequency;
    }
  };

  const formatDateTime = (dateString: string) => {
    try {
      const date = parseISO(dateString);
      return isValid(date) ? format(date, 'MMM dd, yyyy HH:mm') : 'Invalid Date';
    } catch {
      return 'Invalid Date';
    }
  };

  const filteredSchedules = scheduledReports.filter(schedule => {
    const matchesStatus = statusFilter === 'all' || schedule.status === statusFilter;
    const matchesFrequency = frequencyFilter === 'all' || schedule.schedule.frequency === frequencyFilter;
    const matchesSearch = searchTerm === '' || 
      schedule.reportName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      schedule.schedule.recipients.some(r => r.address.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesStatus && matchesFrequency && matchesSearch;
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="scheduled-reports">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2>Scheduled Reports</h2>
              <p className="text-muted">Manage automated report generation and delivery</p>
            </div>
            <Button variant="primary" onClick={handleCreateSchedule}>
              <FaPlus className="me-2" />
              Schedule Report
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
                <Form.Label>Status</Form.Label>
                <Form.Select 
                  value={statusFilter} 
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                  <option value="error">Error</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>Frequency</Form.Label>
                <Form.Select 
                  value={frequencyFilter} 
                  onChange={(e) => setFrequencyFilter(e.target.value)}
                >
                  <option value="all">All Frequencies</option>
                  <option value={ScheduleFrequency.DAILY}>Daily</option>
                  <option value={ScheduleFrequency.WEEKLY}>Weekly</option>
                  <option value={ScheduleFrequency.MONTHLY}>Monthly</option>
                  <option value={ScheduleFrequency.QUARTERLY}>Quarterly</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Search</Form.Label>
                <InputGroup>
                  <InputGroup.Text>
                    <FaUsers />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Search by report name or recipient..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </InputGroup>
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Scheduled Reports List */}
      <Card>
        <Card.Header>
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Scheduled Reports ({filteredSchedules.length})</h5>
          </div>
        </Card.Header>
        <Card.Body>
          {filteredSchedules.length === 0 ? (
            <Alert variant="info">
              <div className="text-center py-4">
                <FaClock size={48} className="text-muted mb-3" />
                <h5>No Scheduled Reports</h5>
                <p className="text-muted">Create your first scheduled report to automate report delivery.</p>
                <Button variant="primary" onClick={handleCreateSchedule}>
                  <FaPlus className="me-2" />
                  Schedule Report
                </Button>
              </div>
            </Alert>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Report Name</th>
                  <th>Status</th>
                  <th>Frequency</th>
                  <th>Next Run</th>
                  <th>Recipients</th>
                  <th>Format</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSchedules.map((schedule) => (
                  <tr key={schedule.id}>
                    <td>
                      <div>
                        <strong>{schedule.reportName}</strong>
                        <br />
                        <small className="text-muted">
                          {schedule.reportCategory} • Created {formatDateTime(schedule.createdAt)}
                        </small>
                      </div>
                    </td>
                    <td>{getStatusBadge(schedule.status)}</td>
                    <td>
                      <Badge bg="outline-primary">
                        {getFrequencyLabel(schedule.schedule.frequency)}
                      </Badge>
                    </td>
                    <td>
                      <div>
                        <FaCalendarAlt className="me-1" />
                        {formatDateTime(schedule.nextRun)}
                      </div>
                    </td>
                    <td>
                      <div>
                        {schedule.schedule.recipients.slice(0, 2).map((recipient, idx) => (
                          <div key={idx} className="small">
                            <FaEnvelope className="me-1" />
                            {recipient.name || recipient.address}
                          </div>
                        ))}
                        {schedule.schedule.recipients.length > 2 && (
                          <small className="text-muted">
                            +{schedule.schedule.recipients.length - 2} more
                          </small>
                        )}
                      </div>
                    </td>
                    <td>
                      <Badge bg="outline-secondary">
                        {schedule.schedule.format.toUpperCase()}
                      </Badge>
                    </td>
                    <td>
                      <Dropdown>
                        <Dropdown.Toggle variant="outline-secondary" size="sm">
                          Actions
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item onClick={() => handleRunNow(schedule)}>
                            <FaPlay className="me-2" />
                            Run Now
                          </Dropdown.Item>
                          <Dropdown.Item onClick={() => handleToggleStatus(schedule)}>
                            {schedule.schedule.enabled ? (
                              <>
                                <FaPause className="me-2" />
                                Pause
                              </>
                            ) : (
                              <>
                                <FaPlay className="me-2" />
                                Resume
                              </>
                            )}
                          </Dropdown.Item>
                          <Dropdown.Divider />
                          <Dropdown.Item onClick={() => handleEditSchedule(schedule)}>
                            <FaEdit className="me-2" />
                            Edit
                          </Dropdown.Item>
                          <Dropdown.Item onClick={() => handleViewExecutions(schedule)}>
                            <FaHistory className="me-2" />
                            View History
                          </Dropdown.Item>
                          <Dropdown.Divider />
                          <Dropdown.Item 
                            className="text-danger" 
                            onClick={() => handleDeleteSchedule(schedule)}
                          >
                            <FaTrash className="me-2" />
                            Delete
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

      {/* Create/Edit Schedule Modal */}
      <Modal 
        show={showCreateModal || showEditModal} 
        onHide={() => {
          setShowCreateModal(false);
          setShowEditModal(false);
          setSelectedSchedule(null);
        }}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {selectedSchedule ? 'Edit Schedule' : 'Create Schedule'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Tabs defaultActiveKey="basic" className="mb-3">
            <Tab eventKey="basic" title="Basic Settings">
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Report</Form.Label>
                      <Form.Select
                        value={formData.reportId}
                        onChange={(e) => setFormData({ ...formData, reportId: e.target.value })}
                        required
                      >
                        <option value="">Select a report...</option>
                        {availableReports.map((report) => (
                          <option key={report.id} value={report.id}>
                            {report.name} - {report.category}
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Status</Form.Label>
                      <Form.Check
                        type="switch"
                        id="enabled-switch"
                        label={formData.enabled ? "Enabled" : "Disabled"}
                        checked={formData.enabled}
                        onChange={(e) => setFormData({ ...formData, enabled: e.target.checked })}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Frequency</Form.Label>
                      <Form.Select
                        value={formData.frequency}
                        onChange={(e) => setFormData({ ...formData, frequency: e.target.value as ScheduleFrequency })}
                      >
                        <option value={ScheduleFrequency.DAILY}>Daily</option>
                        <option value={ScheduleFrequency.WEEKLY}>Weekly</option>
                        <option value={ScheduleFrequency.MONTHLY}>Monthly</option>
                        <option value={ScheduleFrequency.QUARTERLY}>Quarterly</option>
                        <option value={ScheduleFrequency.YEARLY}>Yearly</option>
                        <option value={ScheduleFrequency.CUSTOM}>Custom (Cron)</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Timezone</Form.Label>
                      <Form.Select
                        value={formData.timezone}
                        onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                      >
                        <option value="America/New_York">Eastern Time</option>
                        <option value="America/Chicago">Central Time</option>
                        <option value="America/Denver">Mountain Time</option>
                        <option value="America/Los_Angeles">Pacific Time</option>
                        <option value="UTC">UTC</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                {formData.frequency === ScheduleFrequency.CUSTOM && (
                  <Form.Group className="mb-3">
                    <Form.Label>Cron Expression</Form.Label>
                    <Form.Control
                      type="text"
                      value={formData.cronExpression}
                      onChange={(e) => setFormData({ ...formData, cronExpression: e.target.value })}
                      placeholder="0 9 * * 1 (Every Monday at 9 AM)"
                    />
                    <Form.Text className="text-muted">
                      Use cron syntax: minute hour day month weekday
                    </Form.Text>
                  </Form.Group>
                )}

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Start Date</Form.Label>
                      <Form.Control
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>End Date (Optional)</Form.Label>
                      <Form.Control
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </Form>
            </Tab>

            <Tab eventKey="delivery" title="Delivery Settings">
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Export Format</Form.Label>
                      <Form.Select
                        value={formData.format}
                        onChange={(e) => setFormData({ ...formData, format: e.target.value as ExportFormat })}
                      >
                        <option value={ExportFormat.PDF}>PDF</option>
                        <option value={ExportFormat.EXCEL}>Excel</option>
                        <option value={ExportFormat.CSV}>CSV</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Delivery Method</Form.Label>
                      <Form.Select
                        value={formData.deliveryMethod}
                        onChange={(e) => setFormData({ ...formData, deliveryMethod: e.target.value as DeliveryMethod })}
                      >
                        <option value={DeliveryMethod.EMAIL}>Email</option>
                        <option value={DeliveryMethod.DOWNLOAD}>Download Link</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <div className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <Form.Label>Recipients</Form.Label>
                    <Button variant="outline-primary" size="sm" onClick={addRecipient}>
                      <FaPlus className="me-1" />
                      Add Recipient
                    </Button>
                  </div>
                  {formData.recipients.map((recipient, index) => (
                    <Row key={index} className="mb-2">
                      <Col md={5}>
                        <Form.Control
                          type="email"
                          placeholder="Email address"
                          value={recipient.address}
                          onChange={(e) => updateRecipient(index, 'address', e.target.value)}
                        />
                      </Col>
                      <Col md={4}>
                        <Form.Control
                          type="text"
                          placeholder="Name (optional)"
                          value={recipient.name || ''}
                          onChange={(e) => updateRecipient(index, 'name', e.target.value)}
                        />
                      </Col>
                      <Col md={3}>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => removeRecipient(index)}
                          disabled={formData.recipients.length === 1}
                        >
                          <FaTrash />
                        </Button>
                      </Col>
                    </Row>
                  ))}
                </div>

                {formData.deliveryMethod === DeliveryMethod.EMAIL && (
                  <>
                    <Form.Group className="mb-3">
                      <Form.Label>Email Subject</Form.Label>
                      <Form.Control
                        type="text"
                        value={formData.emailSubject}
                        onChange={(e) => setFormData({ ...formData, emailSubject: e.target.value })}
                        placeholder="Scheduled Report - {{reportName}}"
                      />
                      <Form.Text className="text-muted">
                        Use {`{{reportName}}`} for dynamic report name
                      </Form.Text>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Email Body</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        value={formData.emailBody}
                        onChange={(e) => setFormData({ ...formData, emailBody: e.target.value })}
                        placeholder="Please find the attached scheduled report."
                      />
                    </Form.Group>
                  </>
                )}
              </Form>
            </Tab>
          </Tabs>
        </Modal.Body>
        <Modal.Footer>
          <Button 
            variant="secondary" 
            onClick={() => {
              setShowCreateModal(false);
              setShowEditModal(false);
              setSelectedSchedule(null);
            }}
          >
            Cancel
          </Button>
          <Button 
            variant="primary" 
            onClick={handleSubmitForm}
            disabled={!formData.reportId || formData.recipients.every(r => !r.address.trim())}
          >
            {selectedSchedule ? 'Update Schedule' : 'Create Schedule'}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Execution History Modal */}
      <Modal 
        show={showExecutionModal} 
        onHide={() => setShowExecutionModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <FaHistory className="me-2" />
            Execution History - {selectedSchedule?.reportName}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Table responsive hover>
            <thead>
              <tr>
                <th>Executed At</th>
                <th>Status</th>
                <th>Duration</th>
                <th>Records</th>
                <th>File Size</th>
                <th>Error</th>
              </tr>
            </thead>
            <tbody>
              {executions.map((execution) => (
                <tr key={execution.id}>
                  <td>{formatDateTime(execution.executedAt)}</td>
                  <td>
                    <Badge bg={execution.status === 'success' ? 'success' : execution.status === 'failed' ? 'danger' : 'warning'}>
                      {execution.status}
                    </Badge>
                  </td>
                  <td>{(execution.duration / 1000).toFixed(1)}s</td>
                  <td>{execution.recordCount || '-'}</td>
                  <td>{execution.fileSize ? `${(execution.fileSize / 1024).toFixed(1)} KB` : '-'}</td>
                  <td>
                    {execution.errorMessage && (
                      <span className="text-danger" title={execution.errorMessage}>
                        {execution.errorMessage.substring(0, 30)}...
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          {executions.length === 0 && (
            <Alert variant="info">No execution history available</Alert>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowExecutionModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>
            Are you sure you want to delete the schedule for "{selectedSchedule?.reportName}"?
          </p>
          <p className="text-muted">
            This action cannot be undone. The scheduled report will stop running and all history will be removed.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteConfirm}>
            Delete Schedule
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ScheduledReports;