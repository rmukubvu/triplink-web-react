import React, { useState, useEffect } from 'react';
import {
  Globe,
  Plus,
  Settings,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Zap,
  RefreshCw,
  Edit3,
  Trash2,
  Activity,
  BarChart3,
  Key,
  Database,
  Clock,
  Download,
  Upload,
  TestTube,
  Shield,
  Link,
  Unlink,
  Eye,
  Copy,
  Search,
  Filter
} from 'lucide-react';

interface Integration {
  id: string;
  name: string;
  type: 'webhook' | 'api' | 'database' | 'messaging' | 'payment' | 'analytics' | 'other';
  provider: string;
  description: string;
  status: 'active' | 'inactive' | 'error' | 'pending';
  isEnabled: boolean;
  createdAt: string;
  lastSync: string | null;
  nextSync: string | null;
  syncFrequency: string;
  config: IntegrationConfig;
  metrics: IntegrationMetrics;
  lastError: string | null;
}

interface IntegrationConfig {
  endpoint?: string;
  apiKey?: string;
  username?: string;
  password?: string;
  database?: {
    host: string;
    port: number;
    database: string;
    username: string;
    password: string;
  };
  webhook?: {
    url: string;
    secret: string;
    events: string[];
  };
  customFields: Record<string, any>;
}

interface IntegrationMetrics {
  totalRequests: number;
  successfulRequests: number;
  failedRequests: number;
  averageResponseTime: number;
  uptime: number;
  lastResponseTime: number;
}

interface IntegrationTemplate {
  id: string;
  name: string;
  provider: string;
  type: string;
  description: string;
  icon: string;
  configSchema: any;
  isPopular: boolean;
}

const IntegrationManagement: React.FC = () => {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [templates, setTemplates] = useState<IntegrationTemplate[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'integrations' | 'templates' | 'logs'>('integrations');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showTestModal, setShowTestModal] = useState(false);
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<IntegrationTemplate | null>(null);

  const [newIntegration, setNewIntegration] = useState({
    name: '',
    type: 'api' as Integration['type'],
    provider: '',
    description: '',
    endpoint: '',
    apiKey: '',
    syncFrequency: '3600',
    customFields: {} as Record<string, any>
  });

  useEffect(() => {
    loadIntegrations();
    loadTemplates();
  }, []);

  const loadIntegrations = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API call
      const mockIntegrations: Integration[] = [
        {
          id: '1',
          name: 'Salesforce CRM',
          type: 'api',
          provider: 'Salesforce',
          description: 'Sync customer data with Salesforce CRM',
          status: 'active',
          isEnabled: true,
          createdAt: '2024-01-15T10:00:00Z',
          lastSync: '2024-03-15T14:30:00Z',
          nextSync: '2024-03-15T15:30:00Z',
          syncFrequency: '3600',
          config: {
            endpoint: 'https://api.salesforce.com/v1',
            apiKey: 'sf_api_key_xxxxx',
            customFields: {
              instanceUrl: 'https://company.salesforce.com',
              version: 'v52.0'
            }
          },
          metrics: {
            totalRequests: 15420,
            successfulRequests: 15380,
            failedRequests: 40,
            averageResponseTime: 245,
            uptime: 99.7,
            lastResponseTime: 230
          },
          lastError: null
        },
        {
          id: '2',
          name: 'Stripe Payments',
          type: 'payment',
          provider: 'Stripe',
          description: 'Process payments and manage subscriptions',
          status: 'active',
          isEnabled: true,
          createdAt: '2024-02-01T09:15:00Z',
          lastSync: '2024-03-15T14:25:00Z',
          nextSync: '2024-03-15T15:25:00Z',
          syncFrequency: '1800',
          config: {
            apiKey: 'sk_test_xxxxx',
            webhook: {
              url: 'https://api.triplink.com/webhooks/stripe',
              secret: 'whsec_xxxxx',
              events: ['payment_intent.succeeded', 'invoice.payment_failed']
            },
            customFields: {
              publishableKey: 'pk_test_xxxxx',
              webhookEndpointId: 'we_xxxxx'
            }
          },
          metrics: {
            totalRequests: 8952,
            successfulRequests: 8945,
            failedRequests: 7,
            averageResponseTime: 156,
            uptime: 99.9,
            lastResponseTime: 145
          },
          lastError: null
        },
        {
          id: '3',
          name: 'Google Analytics',
          type: 'analytics',
          provider: 'Google',
          description: 'Track user behavior and application metrics',
          status: 'active',
          isEnabled: true,
          createdAt: '2024-02-10T11:30:00Z',
          lastSync: '2024-03-15T14:20:00Z',
          nextSync: '2024-03-15T16:20:00Z',
          syncFrequency: '7200',
          config: {
            apiKey: 'ga_api_key_xxxxx',
            customFields: {
              trackingId: 'GA-XXXXX-X',
              measurementId: 'G-XXXXXXXXXX',
              propertyId: '123456789'
            }
          },
          metrics: {
            totalRequests: 5234,
            successfulRequests: 5220,
            failedRequests: 14,
            averageResponseTime: 189,
            uptime: 99.8,
            lastResponseTime: 195
          },
          lastError: null
        },
        {
          id: '4',
          name: 'Slack Notifications',
          type: 'messaging',
          provider: 'Slack',
          description: 'Send notifications to Slack channels',
          status: 'error',
          isEnabled: true,
          createdAt: '2024-02-20T14:45:00Z',
          lastSync: '2024-03-15T13:15:00Z',
          nextSync: null,
          syncFrequency: '0',
          config: {
            webhook: {
              url: 'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
              secret: '',
              events: ['trip_completed', 'maintenance_alert', 'driver_emergency']
            },
            customFields: {
              channel: '#alerts',
              username: 'TripLink Bot'
            }
          },
          metrics: {
            totalRequests: 1247,
            successfulRequests: 1089,
            failedRequests: 158,
            averageResponseTime: 523,
            uptime: 87.3,
            lastResponseTime: 0
          },
          lastError: 'Webhook URL returned 401 Unauthorized'
        },
        {
          id: '5',
          name: 'MySQL External DB',
          type: 'database',
          provider: 'MySQL',
          description: 'Sync data with external MySQL database',
          status: 'inactive',
          isEnabled: false,
          createdAt: '2024-03-01T16:20:00Z',
          lastSync: '2024-03-10T08:30:00Z',
          nextSync: null,
          syncFrequency: '86400',
          config: {
            database: {
              host: 'db.external.com',
              port: 3306,
              database: 'triplink_external',
              username: 'sync_user',
              password: 'encrypted_password'
            },
            customFields: {
              tables: ['trips', 'vehicles', 'drivers'],
              syncMode: 'incremental'
            }
          },
          metrics: {
            totalRequests: 45,
            successfulRequests: 42,
            failedRequests: 3,
            averageResponseTime: 1250,
            uptime: 93.3,
            lastResponseTime: 1100
          },
          lastError: null
        }
      ];

      setIntegrations(mockIntegrations);
    } catch (error) {
      console.error('Failed to load integrations:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadTemplates = async () => {
    try {
      // Mock template data
      const mockTemplates: IntegrationTemplate[] = [
        {
          id: 'tmpl_salesforce',
          name: 'Salesforce CRM',
          provider: 'Salesforce',
          type: 'api',
          description: 'Connect to Salesforce CRM for customer and lead management',
          icon: '🏢',
          isPopular: true,
          configSchema: {
            endpoint: { type: 'string', required: true },
            apiKey: { type: 'password', required: true },
            instanceUrl: { type: 'string', required: true }
          }
        },
        {
          id: 'tmpl_stripe',
          name: 'Stripe Payments',
          provider: 'Stripe',
          type: 'payment',
          description: 'Process payments and manage billing with Stripe',
          icon: '💳',
          isPopular: true,
          configSchema: {
            apiKey: { type: 'password', required: true },
            publishableKey: { type: 'string', required: true },
            webhookSecret: { type: 'password', required: false }
          }
        },
        {
          id: 'tmpl_google_analytics',
          name: 'Google Analytics',
          provider: 'Google',
          type: 'analytics',
          description: 'Track user behavior and application performance',
          icon: '📊',
          isPopular: true,
          configSchema: {
            trackingId: { type: 'string', required: true },
            measurementId: { type: 'string', required: true }
          }
        },
        {
          id: 'tmpl_slack',
          name: 'Slack',
          provider: 'Slack',
          type: 'messaging',
          description: 'Send notifications and alerts to Slack channels',
          icon: '💬',
          isPopular: true,
          configSchema: {
            webhookUrl: { type: 'url', required: true },
            channel: { type: 'string', required: false },
            username: { type: 'string', required: false }
          }
        },
        {
          id: 'tmpl_twilio',
          name: 'Twilio SMS',
          provider: 'Twilio',
          type: 'messaging',
          description: 'Send SMS notifications via Twilio',
          icon: '📱',
          isPopular: false,
          configSchema: {
            accountSid: { type: 'string', required: true },
            authToken: { type: 'password', required: true },
            fromNumber: { type: 'string', required: true }
          }
        },
        {
          id: 'tmpl_postgres',
          name: 'PostgreSQL',
          provider: 'PostgreSQL',
          type: 'database',
          description: 'Connect to external PostgreSQL database',
          icon: '🐘',
          isPopular: false,
          configSchema: {
            host: { type: 'string', required: true },
            port: { type: 'number', required: true },
            database: { type: 'string', required: true },
            username: { type: 'string', required: true },
            password: { type: 'password', required: true }
          }
        }
      ];

      setTemplates(mockTemplates);
    } catch (error) {
      console.error('Failed to load templates:', error);
    }
  };

  const createIntegration = async () => {
    if (!newIntegration.name.trim()) {
      alert('Integration name is required');
      return;
    }

    try {
      setLoading(true);
      const integration: Integration = {
        id: Date.now().toString(),
        name: newIntegration.name,
        type: newIntegration.type,
        provider: newIntegration.provider,
        description: newIntegration.description,
        status: 'pending',
        isEnabled: true,
        createdAt: new Date().toISOString(),
        lastSync: null,
        nextSync: null,
        syncFrequency: newIntegration.syncFrequency,
        config: {
          endpoint: newIntegration.endpoint,
          apiKey: newIntegration.apiKey,
          customFields: newIntegration.customFields
        },
        metrics: {
          totalRequests: 0,
          successfulRequests: 0,
          failedRequests: 0,
          averageResponseTime: 0,
          uptime: 0,
          lastResponseTime: 0
        },
        lastError: null
      };

      setIntegrations(prev => [integration, ...prev]);
      setShowCreateModal(false);
      resetNewIntegration();
    } catch (error) {
      console.error('Failed to create integration:', error);
      alert('Failed to create integration');
    } finally {
      setLoading(false);
    }
  };

  const createFromTemplate = (template: IntegrationTemplate) => {
    setNewIntegration({
      name: template.name,
      type: template.type as Integration['type'],
      provider: template.provider,
      description: template.description,
      endpoint: '',
      apiKey: '',
      syncFrequency: '3600',
      customFields: {}
    });
    setSelectedTemplate(template);
    setShowCreateModal(true);
  };

  const resetNewIntegration = () => {
    setNewIntegration({
      name: '',
      type: 'api',
      provider: '',
      description: '',
      endpoint: '',
      apiKey: '',
      syncFrequency: '3600',
      customFields: {}
    });
    setSelectedTemplate(null);
  };

  const toggleIntegrationStatus = async (id: string) => {
    try {
      setIntegrations(prev => prev.map(integration => 
        integration.id === id 
          ? { ...integration, isEnabled: !integration.isEnabled, status: integration.isEnabled ? 'inactive' : 'active' }
          : integration
      ));
    } catch (error) {
      console.error('Failed to toggle integration status:', error);
      alert('Failed to toggle integration status');
    }
  };

  const testIntegration = async (integration: Integration) => {
    setSelectedIntegration(integration);
    setShowTestModal(true);
    
    try {
      // Mock test - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Integration test successful!');
    } catch (error) {
      console.error('Integration test failed:', error);
      alert('Integration test failed');
    }
  };

  const deleteIntegration = async (id: string) => {
    if (!confirm('Are you sure you want to delete this integration? This action cannot be undone.')) {
      return;
    }

    try {
      setIntegrations(prev => prev.filter(integration => integration.id !== id));
    } catch (error) {
      console.error('Failed to delete integration:', error);
      alert('Failed to delete integration');
    }
  };

  const getStatusBadge = (status: Integration['status']) => {
    const badges = {
      active: <span className="badge bg-success">Active</span>,
      inactive: <span className="badge bg-secondary">Inactive</span>,
      error: <span className="badge bg-danger">Error</span>,
      pending: <span className="badge bg-warning">Pending</span>
    };
    return badges[status];
  };

  const getTypeIcon = (type: Integration['type']) => {
    const icons = {
      webhook: <Zap className="text-warning" size={16} />,
      api: <Globe className="text-primary" size={16} />,
      database: <Database className="text-info" size={16} />,
      messaging: <Activity className="text-success" size={16} />,
      payment: <Shield className="text-danger" size={16} />,
      analytics: <BarChart3 className="text-purple" size={16} />,
      other: <Settings className="text-muted" size={16} />
    };
    return icons[type];
  };

  const filteredIntegrations = integrations.filter(integration => {
    const matchesSearch = integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         integration.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         integration.provider.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || integration.type === filterType;
    const matchesStatus = filterStatus === 'all' || integration.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.provider.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || template.type === filterType;
    
    return matchesSearch && matchesType;
  });

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Integration Management</h1>
          <p className="text-muted mb-0">Manage third-party service integrations</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={loadIntegrations}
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
            Add Integration
          </button>
        </div>
      </div>

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'integrations' ? 'active' : ''}`}
            onClick={() => setActiveTab('integrations')}
          >
            <Settings className="me-2" size={16} />
            Active Integrations ({integrations.filter(i => i.isEnabled).length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'templates' ? 'active' : ''}`}
            onClick={() => setActiveTab('templates')}
          >
            <Globe className="me-2" size={16} />
            Available Templates ({templates.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'logs' ? 'active' : ''}`}
            onClick={() => setActiveTab('logs')}
          >
            <Activity className="me-2" size={16} />
            Integration Logs
          </button>
        </li>
      </ul>

      {/* Filters */}
      <div className="card mb-4">
        <div className="card-body">
          <div className="row">
            <div className="col-md-4">
              <div className="input-group">
                <span className="input-group-text">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search integrations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="api">API</option>
                <option value="webhook">Webhook</option>
                <option value="database">Database</option>
                <option value="messaging">Messaging</option>
                <option value="payment">Payment</option>
                <option value="analytics">Analytics</option>
                <option value="other">Other</option>
              </select>
            </div>
            {activeTab === 'integrations' && (
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="error">Error</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
            )}
            <div className="col-md-2">
              <div className="text-muted small d-flex align-items-center h-100">
                {activeTab === 'integrations' 
                  ? `${filteredIntegrations.length} integration${filteredIntegrations.length !== 1 ? 's' : ''}`
                  : `${filteredTemplates.length} template${filteredTemplates.length !== 1 ? 's' : ''}`
                }
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Integrations Tab */}
      {activeTab === 'integrations' && (
        <div className="card">
          <div className="card-body">
            {loading ? (
              <div className="text-center py-4">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : filteredIntegrations.length === 0 ? (
              <div className="text-center py-4">
                <Globe className="mx-auto mb-3 text-muted" size={48} />
                <h5>No integrations found</h5>
                <p className="text-muted">Add your first integration to get started.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Integration</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Last Sync</th>
                      <th>Success Rate</th>
                      <th>Response Time</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredIntegrations.map(integration => (
                      <tr key={integration.id}>
                        <td>
                          <div className="d-flex align-items-center">
                            {getTypeIcon(integration.type)}
                            <div className="ms-2">
                              <div className="fw-medium">{integration.name}</div>
                              <small className="text-muted">{integration.provider}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-light text-dark">
                            {integration.type}
                          </span>
                        </td>
                        <td>{getStatusBadge(integration.status)}</td>
                        <td>
                          {integration.lastSync ? (
                            <small className="text-muted">
                              {new Date(integration.lastSync).toLocaleString()}
                            </small>
                          ) : (
                            <small className="text-muted">Never</small>
                          )}
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="progress me-2" style={{ width: '60px', height: '6px' }}>
                              <div
                                className="progress-bar bg-success"
                                style={{ 
                                  width: `${integration.metrics.totalRequests > 0 
                                    ? (integration.metrics.successfulRequests / integration.metrics.totalRequests) * 100 
                                    : 0}%` 
                                }}
                              ></div>
                            </div>
                            <small className="text-muted">
                              {integration.metrics.totalRequests > 0 
                                ? Math.round((integration.metrics.successfulRequests / integration.metrics.totalRequests) * 100)
                                : 0}%
                            </small>
                          </div>
                        </td>
                        <td>
                          <small className="text-muted">
                            {integration.metrics.averageResponseTime}ms
                          </small>
                        </td>
                        <td>
                          <div className="d-flex gap-1">
                            <button
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => {
                                setSelectedIntegration(integration);
                                setShowEditModal(true);
                              }}
                              title="Edit"
                            >
                              <Edit3 size={14} />
                            </button>
                            <button
                              className="btn btn-sm btn-outline-info"
                              onClick={() => testIntegration(integration)}
                              title="Test Connection"
                            >
                              <TestTube size={14} />
                            </button>
                            <button
                              className={`btn btn-sm ${integration.isEnabled ? 'btn-outline-warning' : 'btn-outline-success'}`}
                              onClick={() => toggleIntegrationStatus(integration.id)}
                              title={integration.isEnabled ? 'Disable' : 'Enable'}
                            >
                              {integration.isEnabled ? <Unlink size={14} /> : <Link size={14} />}
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => deleteIntegration(integration.id)}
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
      )}

      {/* Templates Tab */}
      {activeTab === 'templates' && (
        <div className="row">
          {filteredTemplates.map(template => (
            <div key={template.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex align-items-center mb-3">
                    <div className="me-3" style={{ fontSize: '2rem' }}>
                      {template.icon}
                    </div>
                    <div>
                      <h5 className="card-title mb-1">
                        {template.name}
                        {template.isPopular && (
                          <span className="badge bg-warning ms-2">Popular</span>
                        )}
                      </h5>
                      <small className="text-muted">{template.provider}</small>
                    </div>
                  </div>
                  <p className="card-text text-muted flex-grow-1">
                    {template.description}
                  </p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="badge bg-light text-dark">{template.type}</span>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => createFromTemplate(template)}
                    >
                      <Plus className="me-1" size={14} />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Logs Tab */}
      {activeTab === 'logs' && (
        <div className="card">
          <div className="card-body">
            <div className="text-center py-4">
              <Activity className="mx-auto mb-3 text-muted" size={48} />
              <h5>Integration Logs</h5>
              <p className="text-muted">Real-time integration activity and error logs. Coming soon!</p>
            </div>
          </div>
        </div>
      )}

      {/* Create Integration Modal */}
      {showCreateModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {selectedTemplate ? `Add ${selectedTemplate.name}` : 'Add Integration'}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => {
                    setShowCreateModal(false);
                    resetNewIntegration();
                  }}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={newIntegration.name}
                        onChange={(e) => setNewIntegration(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g., Salesforce CRM"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Provider</label>
                      <input
                        type="text"
                        className="form-control"
                        value={newIntegration.provider}
                        onChange={(e) => setNewIntegration(prev => ({ ...prev, provider: e.target.value }))}
                        placeholder="e.g., Salesforce"
                      />
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Type</label>
                      <select
                        className="form-select"
                        value={newIntegration.type}
                        onChange={(e) => setNewIntegration(prev => ({ ...prev, type: e.target.value as Integration['type'] }))}
                        disabled={!!selectedTemplate}
                      >
                        <option value="api">API</option>
                        <option value="webhook">Webhook</option>
                        <option value="database">Database</option>
                        <option value="messaging">Messaging</option>
                        <option value="payment">Payment</option>
                        <option value="analytics">Analytics</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Sync Frequency (seconds)</label>
                      <select
                        className="form-select"
                        value={newIntegration.syncFrequency}
                        onChange={(e) => setNewIntegration(prev => ({ ...prev, syncFrequency: e.target.value }))}
                      >
                        <option value="0">Manual Only</option>
                        <option value="300">5 minutes</option>
                        <option value="900">15 minutes</option>
                        <option value="1800">30 minutes</option>
                        <option value="3600">1 hour</option>
                        <option value="7200">2 hours</option>
                        <option value="86400">Daily</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    value={newIntegration.description}
                    onChange={(e) => setNewIntegration(prev => ({ ...prev, description: e.target.value }))}
                    rows={2}
                    placeholder="Describe what this integration does"
                  />
                </div>

                {newIntegration.type === 'api' && (
                  <>
                    <div className="mb-3">
                      <label className="form-label">API Endpoint</label>
                      <input
                        type="url"
                        className="form-control"
                        value={newIntegration.endpoint}
                        onChange={(e) => setNewIntegration(prev => ({ ...prev, endpoint: e.target.value }))}
                        placeholder="https://api.example.com/v1"
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">API Key</label>
                      <input
                        type="password"
                        className="form-control"
                        value={newIntegration.apiKey}
                        onChange={(e) => setNewIntegration(prev => ({ ...prev, apiKey: e.target.value }))}
                        placeholder="Enter API key"
                      />
                    </div>
                  </>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setShowCreateModal(false);
                    resetNewIntegration();
                  }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={createIntegration}
                  disabled={!newIntegration.name.trim() || loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Creating...
                    </>
                  ) : (
                    'Create Integration'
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

export default IntegrationManagement;