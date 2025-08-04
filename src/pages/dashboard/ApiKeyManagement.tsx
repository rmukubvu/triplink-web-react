import React, { useState, useEffect } from 'react';
import {
  Key,
  Plus,
  Eye,
  EyeOff,
  Copy,
  Edit3,
  Trash2,
  RefreshCw,
  Shield,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Calendar,
  Clock,
  User,
  Activity,
  BarChart3,
  Settings,
  Download,
  Filter,
  Search
} from 'lucide-react';

interface ApiKey {
  id: string;
  name: string;
  key: string;
  description: string;
  permissions: string[];
  createdBy: string;
  createdAt: string;
  lastUsed: string | null;
  expiresAt: string | null;
  isActive: boolean;
  usageCount: number;
  rateLimit: {
    requestsPerMinute: number;
    requestsPerHour: number;
    requestsPerDay: number;
  };
  allowedIps: string[];
  environment: 'development' | 'staging' | 'production';
}

interface ApiKeyUsage {
  id: string;
  apiKeyId: string;
  timestamp: string;
  endpoint: string;
  method: string;
  statusCode: number;
  responseTime: number;
  ipAddress: string;
  userAgent: string;
}

const ApiKeyManagement: React.FC = () => {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [usageStats, setUsageStats] = useState<ApiKeyUsage[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEnvironment, setFilterEnvironment] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showUsageModal, setShowUsageModal] = useState(false);
  const [selectedApiKey, setSelectedApiKey] = useState<ApiKey | null>(null);
  const [visibleKeys, setVisibleKeys] = useState<Record<string, boolean>>({});

  const [newApiKey, setNewApiKey] = useState({
    name: '',
    description: '',
    permissions: [] as string[],
    expiresAt: '',
    rateLimit: {
      requestsPerMinute: 100,
      requestsPerHour: 1000,
      requestsPerDay: 10000
    },
    allowedIps: [] as string[],
    environment: 'development' as 'development' | 'staging' | 'production'
  });

  const availablePermissions = [
    'read:trips',
    'write:trips',
    'delete:trips',
    'read:vehicles',
    'write:vehicles',
    'delete:vehicles',
    'read:drivers',
    'write:drivers',
    'delete:drivers',
    'read:analytics',
    'write:analytics',
    'admin:system',
    'admin:users'
  ];

  useEffect(() => {
    loadApiKeys();
    loadUsageStats();
  }, []);

  const loadApiKeys = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API call
      const mockApiKeys: ApiKey[] = [
        {
          id: '1',
          name: 'Mobile App Production',
          key: 'sk_prod_1234567890abcdef1234567890abcdef',
          description: 'Production API key for the mobile application',
          permissions: ['read:trips', 'write:trips', 'read:vehicles', 'read:drivers'],
          createdBy: 'admin',
          createdAt: '2024-01-15T10:00:00Z',
          lastUsed: '2024-03-15T14:30:00Z',
          expiresAt: '2024-12-31T23:59:59Z',
          isActive: true,
          usageCount: 15423,
          rateLimit: {
            requestsPerMinute: 1000,
            requestsPerHour: 10000,
            requestsPerDay: 100000
          },
          allowedIps: ['192.168.1.0/24', '10.0.0.0/8'],
          environment: 'production'
        },
        {
          id: '2',
          name: 'Dashboard Development',
          key: 'sk_dev_abcdef1234567890abcdef1234567890',
          description: 'Development key for dashboard testing',
          permissions: ['read:trips', 'read:analytics', 'read:vehicles', 'read:drivers'],
          createdBy: 'developer',
          createdAt: '2024-02-01T09:15:00Z',
          lastUsed: '2024-03-14T16:45:00Z',
          expiresAt: null,
          isActive: true,
          usageCount: 2341,
          rateLimit: {
            requestsPerMinute: 100,
            requestsPerHour: 1000,
            requestsPerDay: 10000
          },
          allowedIps: [],
          environment: 'development'
        },
        {
          id: '3',
          name: 'Third-party Integration',
          key: 'sk_prod_fedcba0987654321fedcba0987654321',
          description: 'API key for external partner integration',
          permissions: ['read:trips', 'read:vehicles'],
          createdBy: 'admin',
          createdAt: '2024-02-20T14:00:00Z',
          lastUsed: '2024-03-10T08:20:00Z',
          expiresAt: '2024-06-30T23:59:59Z',
          isActive: true,
          usageCount: 8765,
          rateLimit: {
            requestsPerMinute: 500,
            requestsPerHour: 5000,
            requestsPerDay: 50000
          },
          allowedIps: ['203.0.113.0/24'],
          environment: 'production'
        },
        {
          id: '4',
          name: 'Legacy System',
          key: 'sk_prod_1111222233334444555566667777888',
          description: 'Deprecated API key for legacy system migration',
          permissions: ['read:trips'],
          createdBy: 'admin',
          createdAt: '2023-11-01T12:00:00Z',
          lastUsed: '2024-01-15T10:30:00Z',
          expiresAt: '2024-03-01T00:00:00Z',
          isActive: false,
          usageCount: 45123,
          rateLimit: {
            requestsPerMinute: 50,
            requestsPerHour: 500,
            requestsPerDay: 5000
          },
          allowedIps: ['198.51.100.0/24'],
          environment: 'production'
        }
      ];

      setApiKeys(mockApiKeys);
    } catch (error) {
      console.error('Failed to load API keys:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUsageStats = async () => {
    try {
      // Mock usage data
      const mockUsage: ApiKeyUsage[] = [
        {
          id: '1',
          apiKeyId: '1',
          timestamp: '2024-03-15T14:30:00Z',
          endpoint: '/api/trips',
          method: 'GET',
          statusCode: 200,
          responseTime: 245,
          ipAddress: '192.168.1.100',
          userAgent: 'TripLink Mobile/1.2.3'
        },
        {
          id: '2',
          apiKeyId: '1',
          timestamp: '2024-03-15T14:25:00Z',
          endpoint: '/api/vehicles',
          method: 'GET',
          statusCode: 200,
          responseTime: 156,
          ipAddress: '192.168.1.100',
          userAgent: 'TripLink Mobile/1.2.3'
        },
        {
          id: '3',
          apiKeyId: '2',
          timestamp: '2024-03-14T16:45:00Z',
          endpoint: '/api/analytics/dashboard',
          method: 'POST',
          statusCode: 201,
          responseTime: 523,
          ipAddress: '10.0.0.50',
          userAgent: 'Mozilla/5.0 (Chrome/91.0)'
        }
      ];

      setUsageStats(mockUsage);
    } catch (error) {
      console.error('Failed to load usage stats:', error);
    }
  };

  const generateApiKey = () => {
    const prefix = `sk_${newApiKey.environment.substring(0, 4)}_`;
    const randomKey = Array.from({ length: 32 }, () => 
      Math.random().toString(36).charAt(2) || '0'
    ).join('');
    return prefix + randomKey;
  };

  const createApiKey = async () => {
    if (!newApiKey.name.trim()) {
      alert('API key name is required');
      return;
    }

    try {
      setLoading(true);
      const apiKey: ApiKey = {
        id: Date.now().toString(),
        name: newApiKey.name,
        key: generateApiKey(),
        description: newApiKey.description,
        permissions: newApiKey.permissions,
        createdBy: 'current-user',
        createdAt: new Date().toISOString(),
        lastUsed: null,
        expiresAt: newApiKey.expiresAt || null,
        isActive: true,
        usageCount: 0,
        rateLimit: newApiKey.rateLimit,
        allowedIps: newApiKey.allowedIps,
        environment: newApiKey.environment
      };

      setApiKeys(prev => [apiKey, ...prev]);
      setShowCreateModal(false);
      setNewApiKey({
        name: '',
        description: '',
        permissions: [],
        expiresAt: '',
        rateLimit: {
          requestsPerMinute: 100,
          requestsPerHour: 1000,
          requestsPerDay: 10000
        },
        allowedIps: [],
        environment: 'development'
      });

      // Show the new key temporarily
      setVisibleKeys(prev => ({ ...prev, [apiKey.id]: true }));
      setTimeout(() => {
        setVisibleKeys(prev => ({ ...prev, [apiKey.id]: false }));
      }, 30000); // Hide after 30 seconds
    } catch (error) {
      console.error('Failed to create API key:', error);
      alert('Failed to create API key');
    } finally {
      setLoading(false);
    }
  };

  const updateApiKey = async () => {
    if (!selectedApiKey) return;

    try {
      setLoading(true);
      setApiKeys(prev => prev.map(key => 
        key.id === selectedApiKey.id ? selectedApiKey : key
      ));
      setShowEditModal(false);
      setSelectedApiKey(null);
    } catch (error) {
      console.error('Failed to update API key:', error);
      alert('Failed to update API key');
    } finally {
      setLoading(false);
    }
  };

  const toggleApiKeyStatus = async (id: string) => {
    try {
      setApiKeys(prev => prev.map(key => 
        key.id === id ? { ...key, isActive: !key.isActive } : key
      ));
    } catch (error) {
      console.error('Failed to toggle API key status:', error);
      alert('Failed to toggle API key status');
    }
  };

  const deleteApiKey = async (id: string) => {
    if (!confirm('Are you sure you want to delete this API key? This action cannot be undone.')) {
      return;
    }

    try {
      setApiKeys(prev => prev.filter(key => key.id !== id));
    } catch (error) {
      console.error('Failed to delete API key:', error);
      alert('Failed to delete API key');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You could show a toast notification here
  };

  const getStatusBadge = (apiKey: ApiKey) => {
    if (!apiKey.isActive) {
      return <span className="badge bg-secondary">Inactive</span>;
    }
    
    if (apiKey.expiresAt && new Date(apiKey.expiresAt) < new Date()) {
      return <span className="badge bg-danger">Expired</span>;
    }
    
    return <span className="badge bg-success">Active</span>;
  };

  const getEnvironmentBadge = (environment: string) => {
    const colors = {
      development: 'bg-info',
      staging: 'bg-warning',
      production: 'bg-danger'
    };
    
    return (
      <span className={`badge ${colors[environment as keyof typeof colors]}`}>
        {environment.charAt(0).toUpperCase() + environment.slice(1)}
      </span>
    );
  };

  const filteredApiKeys = apiKeys.filter(key => {
    const matchesSearch = key.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         key.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEnvironment = filterEnvironment === 'all' || key.environment === filterEnvironment;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && key.isActive) ||
                         (filterStatus === 'inactive' && !key.isActive) ||
                         (filterStatus === 'expired' && key.expiresAt && new Date(key.expiresAt) < new Date());
    
    return matchesSearch && matchesEnvironment && matchesStatus;
  });

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">API Key Management</h1>
          <p className="text-muted mb-0">Manage API keys and access permissions</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={loadApiKeys}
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
            Create API Key
          </button>
        </div>
      </div>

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
                  placeholder="Search API keys..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={filterEnvironment}
                onChange={(e) => setFilterEnvironment(e.target.value)}
              >
                <option value="all">All Environments</option>
                <option value="development">Development</option>
                <option value="staging">Staging</option>
                <option value="production">Production</option>
              </select>
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="expired">Expired</option>
              </select>
            </div>
            <div className="col-md-2">
              <div className="text-muted small d-flex align-items-center h-100">
                {filteredApiKeys.length} key{filteredApiKeys.length !== 1 ? 's' : ''}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* API Keys List */}
      <div className="card">
        <div className="card-body">
          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : filteredApiKeys.length === 0 ? (
            <div className="text-center py-4">
              <Key className="mx-auto mb-3 text-muted" size={48} />
              <h5>No API keys found</h5>
              <p className="text-muted">Create your first API key to get started.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>API Key</th>
                    <th>Environment</th>
                    <th>Status</th>
                    <th>Permissions</th>
                    <th>Usage</th>
                    <th>Last Used</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApiKeys.map(apiKey => (
                    <tr key={apiKey.id}>
                      <td>
                        <div>
                          <div className="fw-medium">{apiKey.name}</div>
                          {apiKey.description && (
                            <small className="text-muted">{apiKey.description}</small>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <code className="text-primary">
                            {visibleKeys[apiKey.id] 
                              ? apiKey.key 
                              : `${apiKey.key.substring(0, 12)}${'•'.repeat(20)}`
                            }
                          </code>
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => setVisibleKeys(prev => ({ ...prev, [apiKey.id]: !prev[apiKey.id] }))}
                            title={visibleKeys[apiKey.id] ? 'Hide' : 'Show'}
                          >
                            {visibleKeys[apiKey.id] ? <EyeOff size={14} /> : <Eye size={14} />}
                          </button>
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => copyToClipboard(apiKey.key)}
                            title="Copy"
                          >
                            <Copy size={14} />
                          </button>
                        </div>
                      </td>
                      <td>{getEnvironmentBadge(apiKey.environment)}</td>
                      <td>{getStatusBadge(apiKey)}</td>
                      <td>
                        <div className="d-flex flex-wrap gap-1">
                          {apiKey.permissions.slice(0, 2).map(permission => (
                            <span key={permission} className="badge bg-light text-dark">
                              {permission}
                            </span>
                          ))}
                          {apiKey.permissions.length > 2 && (
                            <span className="badge bg-light text-dark">
                              +{apiKey.permissions.length - 2} more
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <Activity size={14} className="text-muted" />
                          <span>{apiKey.usageCount.toLocaleString()}</span>
                        </div>
                      </td>
                      <td>
                        {apiKey.lastUsed ? (
                          <small className="text-muted">
                            {new Date(apiKey.lastUsed).toLocaleDateString()}
                          </small>
                        ) : (
                          <small className="text-muted">Never</small>
                        )}
                      </td>
                      <td>
                        <div className="d-flex gap-1">
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => {
                              setSelectedApiKey(apiKey);
                              setShowEditModal(true);
                            }}
                            title="Edit"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            className="btn btn-sm btn-outline-info"
                            onClick={() => {
                              setSelectedApiKey(apiKey);
                              setShowUsageModal(true);
                            }}
                            title="View Usage"
                          >
                            <BarChart3 size={14} />
                          </button>
                          <button
                            className={`btn btn-sm ${apiKey.isActive ? 'btn-outline-warning' : 'btn-outline-success'}`}
                            onClick={() => toggleApiKeyStatus(apiKey.id)}
                            title={apiKey.isActive ? 'Deactivate' : 'Activate'}
                          >
                            {apiKey.isActive ? <XCircle size={14} /> : <CheckCircle size={14} />}
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => deleteApiKey(apiKey.id)}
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

      {/* Create API Key Modal */}
      {showCreateModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Create New API Key</h5>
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
                      <label className="form-label">Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={newApiKey.name}
                        onChange={(e) => setNewApiKey(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g., Mobile App Production"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Environment</label>
                      <select
                        className="form-select"
                        value={newApiKey.environment}
                        onChange={(e) => setNewApiKey(prev => ({ ...prev, environment: e.target.value as any }))}
                      >
                        <option value="development">Development</option>
                        <option value="staging">Staging</option>
                        <option value="production">Production</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    value={newApiKey.description}
                    onChange={(e) => setNewApiKey(prev => ({ ...prev, description: e.target.value }))}
                    rows={2}
                    placeholder="Describe the purpose of this API key"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Permissions</label>
                  <div className="row">
                    {availablePermissions.map(permission => (
                      <div key={permission} className="col-md-6">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={newApiKey.permissions.includes(permission)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setNewApiKey(prev => ({ 
                                  ...prev, 
                                  permissions: [...prev.permissions, permission] 
                                }));
                              } else {
                                setNewApiKey(prev => ({ 
                                  ...prev, 
                                  permissions: prev.permissions.filter(p => p !== permission) 
                                }));
                              }
                            }}
                          />
                          <label className="form-check-label">
                            {permission}
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-4">
                    <div className="mb-3">
                      <label className="form-label">Requests/Minute</label>
                      <input
                        type="number"
                        className="form-control"
                        value={newApiKey.rateLimit.requestsPerMinute}
                        onChange={(e) => setNewApiKey(prev => ({
                          ...prev,
                          rateLimit: { ...prev.rateLimit, requestsPerMinute: parseInt(e.target.value) || 0 }
                        }))}
                      />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <label className="form-label">Requests/Hour</label>
                      <input
                        type="number"
                        className="form-control"
                        value={newApiKey.rateLimit.requestsPerHour}
                        onChange={(e) => setNewApiKey(prev => ({
                          ...prev,
                          rateLimit: { ...prev.rateLimit, requestsPerHour: parseInt(e.target.value) || 0 }
                        }))}
                      />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <label className="form-label">Requests/Day</label>
                      <input
                        type="number"
                        className="form-control"
                        value={newApiKey.rateLimit.requestsPerDay}
                        onChange={(e) => setNewApiKey(prev => ({
                          ...prev,
                          rateLimit: { ...prev.rateLimit, requestsPerDay: parseInt(e.target.value) || 0 }
                        }))}
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Expiration Date (Optional)</label>
                  <input
                    type="datetime-local"
                    className="form-control"
                    value={newApiKey.expiresAt}
                    onChange={(e) => setNewApiKey(prev => ({ ...prev, expiresAt: e.target.value }))}
                  />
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
                  onClick={createApiKey}
                  disabled={!newApiKey.name.trim() || loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Creating...
                    </>
                  ) : (
                    'Create API Key'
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

export default ApiKeyManagement;