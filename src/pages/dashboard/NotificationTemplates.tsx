import React, { useState, useEffect } from 'react';
import {
  Bell,
  Plus,
  Edit3,
  Trash2,
  Copy,
  Eye,
  Send,
  RefreshCw,
  Search,
  Filter,
  Settings,
  User,
  Mail,
  MessageSquare,
  Smartphone,
  Globe,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  Tag,
  Code,
  FileText,
  Download,
  Upload,
  Save,
  X
} from 'lucide-react';

interface NotificationTemplate {
  id: string;
  name: string;
  description: string;
  type: 'email' | 'sms' | 'push' | 'in_app' | 'webhook';
  category: 'system' | 'user' | 'admin' | 'marketing' | 'alert';
  subject?: string;
  content: string;
  variables: string[];
  isActive: boolean;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  usageCount: number;
  lastUsed: string | null;
  language: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  tags: string[];
  metadata: {
    estimatedSize: number;
    wordCount: number;
    characterCount: number;
  };
}

interface TemplateVariable {
  name: string;
  description: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'object';
  required: boolean;
  defaultValue?: any;
  format?: string;
  example: string;
}

const NotificationTemplates: React.FC = () => {
  const [templates, setTemplates] = useState<NotificationTemplate[]>([]);
  const [availableVariables, setAvailableVariables] = useState<TemplateVariable[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showTestModal, setShowTestModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<NotificationTemplate | null>(null);
  const [previewData, setPreviewData] = useState<Record<string, any>>({});

  const [newTemplate, setNewTemplate] = useState({
    name: '',
    description: '',
    type: 'email' as NotificationTemplate['type'],
    category: 'user' as NotificationTemplate['category'],
    subject: '',
    content: '',
    language: 'en',
    priority: 'normal' as NotificationTemplate['priority'],
    tags: [] as string[],
    isActive: true
  });

  const [testData, setTestData] = useState({
    recipient: '',
    variables: {} as Record<string, any>
  });

  useEffect(() => {
    loadTemplates();
    loadAvailableVariables();
  }, []);

  const loadTemplates = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API call
      const mockTemplates: NotificationTemplate[] = [
        {
          id: '1',
          name: 'Trip Completion Notification',
          description: 'Notify users when their trip has been completed',
          type: 'email',
          category: 'user',
          subject: 'Trip {{tripId}} Completed Successfully',
          content: `Dear {{userName}},

Your trip from {{originCity}} to {{destinationCity}} has been completed successfully.

Trip Details:
- Trip ID: {{tripId}}
- Driver: {{driverName}}
- Completion Time: {{completionTime}}
- Total Distance: {{totalDistance}} miles
- Total Cost: ${{totalCost}}

Thank you for using TripLink!

Best regards,
The TripLink Team`,
          variables: ['userName', 'tripId', 'originCity', 'destinationCity', 'driverName', 'completionTime', 'totalDistance', 'totalCost'],
          isActive: true,
          isDefault: false,
          createdAt: '2024-01-15T10:00:00Z',
          updatedAt: '2024-03-10T14:30:00Z',
          createdBy: 'admin',
          usageCount: 1247,
          lastUsed: '2024-03-15T16:45:00Z',
          language: 'en',
          priority: 'normal',
          tags: ['trip', 'completion', 'user'],
          metadata: {
            estimatedSize: 512,
            wordCount: 85,
            characterCount: 489
          }
        },
        {
          id: '2',
          name: 'Driver Assignment Alert',
          description: 'Alert drivers when they are assigned to a new trip',
          type: 'push',
          category: 'alert',
          content: `New Trip Assignment!

You have been assigned to trip {{tripId}}.

Pickup: {{pickupLocation}}
Destination: {{dropoffLocation}}
Scheduled Time: {{scheduledTime}}
Customer: {{customerName}}

Please confirm your availability.`,
          variables: ['tripId', 'pickupLocation', 'dropoffLocation', 'scheduledTime', 'customerName'],
          isActive: true,
          isDefault: true,
          createdAt: '2024-01-20T09:15:00Z',
          updatedAt: '2024-03-05T11:20:00Z',
          createdBy: 'admin',
          usageCount: 892,
          lastUsed: '2024-03-15T12:30:00Z',
          language: 'en',
          priority: 'high',
          tags: ['driver', 'assignment', 'alert'],
          metadata: {
            estimatedSize: 256,
            wordCount: 42,
            characterCount: 238
          }
        },
        {
          id: '3',
          name: 'Maintenance Reminder',
          description: 'Remind fleet managers about upcoming vehicle maintenance',
          type: 'email',
          category: 'system',
          subject: 'Maintenance Required: {{vehiclePlate}}',
          content: `Vehicle Maintenance Alert

Vehicle {{vehiclePlate}} ({{vehicleModel}}) requires maintenance.

Maintenance Details:
- Type: {{maintenanceType}}
- Due Date: {{dueDate}}
- Current Mileage: {{currentMileage}}
- Last Service: {{lastServiceDate}}

Please schedule maintenance as soon as possible to avoid operational disruptions.

Fleet Management System`,
          variables: ['vehiclePlate', 'vehicleModel', 'maintenanceType', 'dueDate', 'currentMileage', 'lastServiceDate'],
          isActive: true,
          isDefault: false,
          createdAt: '2024-02-01T14:00:00Z',
          updatedAt: '2024-02-15T10:45:00Z',
          createdBy: 'fleet_manager',
          usageCount: 156,
          lastUsed: '2024-03-12T08:15:00Z',
          language: 'en',
          priority: 'urgent',
          tags: ['maintenance', 'vehicle', 'system'],
          metadata: {
            estimatedSize: 384,
            wordCount: 62,
            characterCount: 365
          }
        },
        {
          id: '4',
          name: 'Welcome SMS',
          description: 'Welcome message for new users',
          type: 'sms',
          category: 'user',
          content: `Welcome to TripLink, {{firstName}}! 🚗

Your account is now active. Use code WELCOME10 for 10% off your first trip.

Download our app: {{appDownloadLink}}

Need help? Reply HELP`,
          variables: ['firstName', 'appDownloadLink'],
          isActive: true,
          isDefault: true,
          createdAt: '2024-02-10T11:30:00Z',
          updatedAt: '2024-03-01T16:20:00Z',
          createdBy: 'marketing',
          usageCount: 3421,
          lastUsed: '2024-03-15T18:22:00Z',
          language: 'en',
          priority: 'normal',
          tags: ['welcome', 'new_user', 'marketing'],
          metadata: {
            estimatedSize: 128,
            wordCount: 28,
            characterCount: 143
          }
        },
        {
          id: '5',
          name: 'Payment Failed Webhook',
          description: 'Webhook notification for failed payment processing',
          type: 'webhook',
          category: 'system',
          content: `{
  "event": "payment.failed",
  "timestamp": "{{timestamp}}",
  "data": {
    "paymentId": "{{paymentId}}",
    "userId": "{{userId}}",
    "amount": {{amount}},
    "currency": "{{currency}}",
    "reason": "{{failureReason}}",
    "retryCount": {{retryCount}},
    "nextRetry": "{{nextRetryTime}}"
  }
}`,
          variables: ['timestamp', 'paymentId', 'userId', 'amount', 'currency', 'failureReason', 'retryCount', 'nextRetryTime'],
          isActive: false,
          isDefault: false,
          createdAt: '2024-02-20T13:45:00Z',
          updatedAt: '2024-03-08T09:30:00Z',
          createdBy: 'developer',
          usageCount: 45,
          lastUsed: '2024-03-08T15:20:00Z',
          language: 'en',
          priority: 'high',
          tags: ['payment', 'webhook', 'system', 'json'],
          metadata: {
            estimatedSize: 256,
            wordCount: 0,
            characterCount: 245
          }
        }
      ];

      setTemplates(mockTemplates);
    } catch (error) {
      console.error('Failed to load templates:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAvailableVariables = async () => {
    try {
      // Mock available variables
      const mockVariables: TemplateVariable[] = [
        {
          name: 'userName',
          description: 'Full name of the user',
          type: 'string',
          required: false,
          example: 'John Doe'
        },
        {
          name: 'firstName',
          description: 'First name of the user',
          type: 'string',
          required: false,
          example: 'John'
        },
        {
          name: 'tripId',
          description: 'Unique trip identifier',
          type: 'string',
          required: true,
          example: 'TRP-12345'
        },
        {
          name: 'driverName',
          description: 'Name of the assigned driver',
          type: 'string',
          required: false,
          example: 'Mike Johnson'
        },
        {
          name: 'vehiclePlate',
          description: 'Vehicle license plate number',
          type: 'string',
          required: false,
          example: 'ABC-123'
        },
        {
          name: 'totalCost',
          description: 'Total cost of the trip',
          type: 'number',
          required: false,
          format: 'currency',
          example: '25.50'
        },
        {
          name: 'completionTime',
          description: 'Trip completion timestamp',
          type: 'date',
          required: false,
          format: 'datetime',
          example: '2024-03-15 14:30:00'
        },
        {
          name: 'timestamp',
          description: 'Current timestamp',
          type: 'date',
          required: false,
          format: 'iso8601',
          example: '2024-03-15T14:30:00Z'
        }
      ];

      setAvailableVariables(mockVariables);
    } catch (error) {
      console.error('Failed to load available variables:', error);
    }
  };

  const createTemplate = async () => {
    if (!newTemplate.name.trim() || !newTemplate.content.trim()) {
      alert('Template name and content are required');
      return;
    }

    try {
      setLoading(true);
      const variables = extractVariables(newTemplate.content);
      
      const template: NotificationTemplate = {
        id: Date.now().toString(),
        name: newTemplate.name,
        description: newTemplate.description,
        type: newTemplate.type,
        category: newTemplate.category,
        subject: newTemplate.subject,
        content: newTemplate.content,
        variables,
        isActive: newTemplate.isActive,
        isDefault: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'current-user',
        usageCount: 0,
        lastUsed: null,
        language: newTemplate.language,
        priority: newTemplate.priority,
        tags: newTemplate.tags,
        metadata: {
          estimatedSize: new Blob([newTemplate.content]).size,
          wordCount: newTemplate.content.split(/\s+/).length,
          characterCount: newTemplate.content.length
        }
      };

      setTemplates(prev => [template, ...prev]);
      setShowCreateModal(false);
      resetNewTemplate();
    } catch (error) {
      console.error('Failed to create template:', error);
      alert('Failed to create template');
    } finally {
      setLoading(false);
    }
  };

  const updateTemplate = async () => {
    if (!selectedTemplate) return;

    try {
      setLoading(true);
      const variables = extractVariables(selectedTemplate.content);
      
      const updatedTemplate = {
        ...selectedTemplate,
        variables,
        updatedAt: new Date().toISOString(),
        metadata: {
          estimatedSize: new Blob([selectedTemplate.content]).size,
          wordCount: selectedTemplate.content.split(/\s+/).length,
          characterCount: selectedTemplate.content.length
        }
      };

      setTemplates(prev => prev.map(template => 
        template.id === selectedTemplate.id ? updatedTemplate : template
      ));
      
      setShowEditModal(false);
      setSelectedTemplate(null);
    } catch (error) {
      console.error('Failed to update template:', error);
      alert('Failed to update template');
    } finally {
      setLoading(false);
    }
  };

  const deleteTemplate = async (templateId: string) => {
    if (!confirm('Are you sure you want to delete this template?')) return;

    try {
      setTemplates(prev => prev.filter(template => template.id !== templateId));
    } catch (error) {
      console.error('Failed to delete template:', error);
      alert('Failed to delete template');
    }
  };

  const duplicateTemplate = async (template: NotificationTemplate) => {
    try {
      const duplicated: NotificationTemplate = {
        ...template,
        id: Date.now().toString(),
        name: `${template.name} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        usageCount: 0,
        lastUsed: null,
        isDefault: false
      };

      setTemplates(prev => [duplicated, ...prev]);
    } catch (error) {
      console.error('Failed to duplicate template:', error);
      alert('Failed to duplicate template');
    }
  };

  const toggleTemplateStatus = async (templateId: string) => {
    try {
      setTemplates(prev => prev.map(template => 
        template.id === templateId 
          ? { ...template, isActive: !template.isActive, updatedAt: new Date().toISOString() }
          : template
      ));
    } catch (error) {
      console.error('Failed to toggle template status:', error);
    }
  };

  const extractVariables = (content: string): string[] => {
    const variableRegex = /\{\{(\w+)\}\}/g;
    const variables: string[] = [];
    let match;

    while ((match = variableRegex.exec(content)) !== null) {
      if (!variables.includes(match[1])) {
        variables.push(match[1]);
      }
    }

    return variables;
  };

  const generatePreview = (template: NotificationTemplate, data: Record<string, any>) => {
    let preview = template.content;
    let subject = template.subject || '';

    // Replace variables with preview data
    template.variables.forEach(variable => {
      const value = data[variable] || `{{${variable}}}`;
      const regex = new RegExp(`\\{\\{${variable}\\}\\}`, 'g');
      preview = preview.replace(regex, value);
      subject = subject.replace(regex, value);
    });

    return { content: preview, subject };
  };

  const resetNewTemplate = () => {
    setNewTemplate({
      name: '',
      description: '',
      type: 'email',
      category: 'user',
      subject: '',
      content: '',
      language: 'en',
      priority: 'normal',
      tags: [],
      isActive: true
    });
  };

  const getTypeIcon = (type: NotificationTemplate['type']) => {
    const icons = {
      email: <Mail className="text-primary" size={16} />,
      sms: <MessageSquare className="text-success" size={16} />,
      push: <Smartphone className="text-warning" size={16} />,
      in_app: <Bell className="text-info" size={16} />,
      webhook: <Globe className="text-secondary" size={16} />
    };
    return icons[type];
  };

  const getPriorityBadge = (priority: NotificationTemplate['priority']) => {
    const badges = {
      low: <span className="badge bg-secondary">Low</span>,
      normal: <span className="badge bg-primary">Normal</span>,
      high: <span className="badge bg-warning">High</span>,
      urgent: <span className="badge bg-danger">Urgent</span>
    };
    return badges[priority];
  };

  const getStatusBadge = (isActive: boolean) => {
    return isActive 
      ? <span className="badge bg-success">Active</span>
      : <span className="badge bg-secondary">Inactive</span>;
  };

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = filterType === 'all' || template.type === filterType;
    const matchesCategory = filterCategory === 'all' || template.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && template.isActive) ||
                         (filterStatus === 'inactive' && !template.isActive);
    
    return matchesSearch && matchesType && matchesCategory && matchesStatus;
  });

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Notification Templates</h1>
          <p className="text-muted mb-0">Manage notification templates for emails, SMS, push notifications, and webhooks</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={loadTemplates}
            disabled={loading}
          >
            <RefreshCw className="me-2" size={16} />
            Refresh
          </button>
          <button
            className="btn btn-primary"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="me-2" size={16} />
            Create Template
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-4">
        <div className="card-body">
          <div className="row">
            <div className="col-md-3">
              <div className="input-group">
                <span className="input-group-text">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search templates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-2">
              <select
                className="form-select"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="email">Email</option>
                <option value="sms">SMS</option>
                <option value="push">Push</option>
                <option value="in_app">In-App</option>
                <option value="webhook">Webhook</option>
              </select>
            </div>
            <div className="col-md-2">
              <select
                className="form-select"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                <option value="system">System</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
                <option value="marketing">Marketing</option>
                <option value="alert">Alert</option>
              </select>
            </div>
            <div className="col-md-2">
              <select
                className="form-select"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="col-md-3">
              <div className="text-muted small d-flex align-items-center h-100">
                {filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''} found
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Templates List */}
      <div className="card">
        <div className="card-body">
          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : filteredTemplates.length === 0 ? (
            <div className="text-center py-4">
              <Bell className="mx-auto mb-3 text-muted" size={48} />
              <h5>No notification templates found</h5>
              <p className="text-muted">Create your first notification template to get started.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Template</th>
                    <th>Type</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Usage</th>
                    <th>Last Used</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTemplates.map(template => (
                    <tr key={template.id}>
                      <td>
                        <div>
                          <div className="fw-medium d-flex align-items-center">
                            {template.isDefault && (
                              <CheckCircle className="text-success me-2" size={16} title="Default Template" />
                            )}
                            {template.name}
                          </div>
                          <small className="text-muted">{template.description}</small>
                          <div className="mt-1">
                            {template.tags.map(tag => (
                              <span key={tag} className="badge bg-light text-dark me-1">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          {getTypeIcon(template.type)}
                          <span className="ms-2">{template.type}</span>
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-info">{template.category}</span>
                      </td>
                      <td>{getStatusBadge(template.isActive)}</td>
                      <td>{getPriorityBadge(template.priority)}</td>
                      <td>
                        <small className="text-muted">
                          {template.usageCount.toLocaleString()} times
                        </small>
                      </td>
                      <td>
                        {template.lastUsed ? (
                          <small className="text-muted">
                            {new Date(template.lastUsed).toLocaleDateString()}
                          </small>
                        ) : (
                          <small className="text-muted">Never</small>
                        )}
                      </td>
                      <td>
                        <div className="d-flex gap-1">
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => {
                              setSelectedTemplate(template);
                              setShowPreviewModal(true);
                            }}
                            title="Preview"
                          >
                            <Eye size={14} />
                          </button>
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => {
                              setSelectedTemplate(template);
                              setShowEditModal(true);
                            }}
                            title="Edit"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            className="btn btn-sm btn-outline-success"
                            onClick={() => duplicateTemplate(template)}
                            title="Duplicate"
                          >
                            <Copy size={14} />
                          </button>
                          <button
                            className="btn btn-sm btn-outline-info"
                            onClick={() => {
                              setSelectedTemplate(template);
                              setShowTestModal(true);
                            }}
                            title="Test Send"
                          >
                            <Send size={14} />
                          </button>
                          <button
                            className={`btn btn-sm ${template.isActive ? 'btn-outline-warning' : 'btn-outline-success'}`}
                            onClick={() => toggleTemplateStatus(template.id)}
                            title={template.isActive ? 'Deactivate' : 'Activate'}
                          >
                            {template.isActive ? <XCircle size={14} /> : <CheckCircle size={14} />}
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => deleteTemplate(template.id)}
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Create Template Modal */}
      {showCreateModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-xl">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Create Notification Template</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowCreateModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Template Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={newTemplate.name}
                        onChange={(e) => setNewTemplate(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g., Trip Completion Email"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Type</label>
                      <select
                        className="form-select"
                        value={newTemplate.type}
                        onChange={(e) => setNewTemplate(prev => ({ ...prev, type: e.target.value as NotificationTemplate['type'] }))}
                      >
                        <option value="email">Email</option>
                        <option value="sms">SMS</option>
                        <option value="push">Push Notification</option>
                        <option value="in_app">In-App Notification</option>
                        <option value="webhook">Webhook</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-4">
                    <div className="mb-3">
                      <label className="form-label">Category</label>
                      <select
                        className="form-select"
                        value={newTemplate.category}
                        onChange={(e) => setNewTemplate(prev => ({ ...prev, category: e.target.value as NotificationTemplate['category'] }))}
                      >
                        <option value="system">System</option>
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                        <option value="marketing">Marketing</option>
                        <option value="alert">Alert</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <label className="form-label">Priority</label>
                      <select
                        className="form-select"
                        value={newTemplate.priority}
                        onChange={(e) => setNewTemplate(prev => ({ ...prev, priority: e.target.value as NotificationTemplate['priority'] }))}
                      >
                        <option value="low">Low</option>
                        <option value="normal">Normal</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <label className="form-label">Language</label>
                      <select
                        className="form-select"
                        value={newTemplate.language}
                        onChange={(e) => setNewTemplate(prev => ({ ...prev, language: e.target.value }))}
                      >
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="de">German</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    value={newTemplate.description}
                    onChange={(e) => setNewTemplate(prev => ({ ...prev, description: e.target.value }))}
                    rows={2}
                    placeholder="Describe what this template is used for"
                  />
                </div>

                {(newTemplate.type === 'email') && (
                  <div className="mb-3">
                    <label className="form-label">Subject Line</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newTemplate.subject}
                      onChange={(e) => setNewTemplate(prev => ({ ...prev, subject: e.target.value }))}
                      placeholder="e.g., Your trip {{tripId}} is complete"
                    />
                  </div>
                )}

                <div className="mb-3">
                  <label className="form-label">Content *</label>
                  <textarea
                    className="form-control font-monospace"
                    value={newTemplate.content}
                    onChange={(e) => setNewTemplate(prev => ({ ...prev, content: e.target.value }))}
                    rows={12}
                    placeholder="Enter your template content here. Use {{variableName}} for dynamic values."
                  />
                  <div className="form-text">
                    Use double curly braces for variables: {{`{{variableName}}`}}
                  </div>
                </div>

                <div className="mb-3">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={newTemplate.isActive}
                      onChange={(e) => setNewTemplate(prev => ({ ...prev, isActive: e.target.checked }))}
                    />
                    <label className="form-check-label">
                      Active (available for use)
                    </label>
                  </div>
                </div>

                {/* Available Variables Help */}
                <div className="card bg-light">
                  <div className="card-header">
                    <h6 className="mb-0">Available Variables</h6>
                  </div>
                  <div className="card-body">
                    <div className="row">
                      {availableVariables.slice(0, 6).map(variable => (
                        <div key={variable.name} className="col-md-4 mb-2">
                          <code className="text-primary">{{`{{${variable.name}}}`}}</code>
                          <br />
                          <small className="text-muted">{variable.description}</small>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={createTemplate}
                  disabled={!newTemplate.name.trim() || !newTemplate.content.trim() || loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Creating...
                    </>
                  ) : (
                    'Create Template'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationTemplates;