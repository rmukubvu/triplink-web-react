import React, { useState, useEffect } from 'react';
import {
  Settings,
  Database,
  Shield,
  Mail,
  Bell,
  Globe,
  Save,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Edit3,
  Eye,
  EyeOff,
  Copy,
  Upload,
  Download,
  Trash2,
  Plus,
  Server,
  Lock,
  Unlock,
  Key,
  Clock
} from 'lucide-react';

interface SystemConfig {
  id: string;
  category: string;
  key: string;
  value: string;
  description: string;
  dataType: 'string' | 'number' | 'boolean' | 'json' | 'password';
  isRequired: boolean;
  isReadOnly: boolean;
  lastModified: string;
  modifiedBy: string;
}

interface ConfigCategory {
  name: string;
  description: string;
  icon: React.ReactNode;
  configs: SystemConfig[];
}

const SystemConfiguration: React.FC = () => {
  const [configs, setConfigs] = useState<SystemConfig[]>([]);
  const [categories, setCategories] = useState<ConfigCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('general');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [editingConfig, setEditingConfig] = useState<string | null>(null);
  const [newConfigModal, setNewConfigModal] = useState(false);
  const [importModal, setImportModal] = useState(false);
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});
  const [unsavedChanges, setUnsavedChanges] = useState<Record<string, string>>({});

  const [newConfig, setNewConfig] = useState<Partial<SystemConfig>>({
    category: 'general',
    key: '',
    value: '',
    description: '',
    dataType: 'string',
    isRequired: false,
    isReadOnly: false
  });

  useEffect(() => {
    loadConfigs();
  }, []);

  const loadConfigs = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API call
      const mockConfigs: SystemConfig[] = [
        // General Settings
        {
          id: '1',
          category: 'general',
          key: 'app.name',
          value: 'TripLink',
          description: 'Application name displayed to users',
          dataType: 'string',
          isRequired: true,
          isReadOnly: false,
          lastModified: '2024-03-15T10:30:00Z',
          modifiedBy: 'admin'
        },
        {
          id: '2',
          category: 'general',
          key: 'app.version',
          value: '1.2.3',
          description: 'Current application version',
          dataType: 'string',
          isRequired: true,
          isReadOnly: true,
          lastModified: '2024-03-10T09:15:00Z',
          modifiedBy: 'system'
        },
        {
          id: '3',
          category: 'general',
          key: 'app.maintenance_mode',
          value: 'false',
          description: 'Enable maintenance mode to restrict access',
          dataType: 'boolean',
          isRequired: false,
          isReadOnly: false,
          lastModified: '2024-03-01T14:20:00Z',
          modifiedBy: 'admin'
        },
        // Database Settings
        {
          id: '4',
          category: 'database',
          key: 'db.connection_pool_size',
          value: '20',
          description: 'Maximum number of database connections',
          dataType: 'number',
          isRequired: true,
          isReadOnly: false,
          lastModified: '2024-02-28T16:45:00Z',
          modifiedBy: 'admin'
        },
        {
          id: '5',
          category: 'database',
          key: 'db.query_timeout',
          value: '30000',
          description: 'Database query timeout in milliseconds',
          dataType: 'number',
          isRequired: true,
          isReadOnly: false,
          lastModified: '2024-02-25T11:30:00Z',
          modifiedBy: 'admin'
        },
        // Security Settings
        {
          id: '6',
          category: 'security',
          key: 'auth.session_timeout',
          value: '3600',
          description: 'User session timeout in seconds',
          dataType: 'number',
          isRequired: true,
          isReadOnly: false,
          lastModified: '2024-03-12T13:15:00Z',
          modifiedBy: 'admin'
        },
        {
          id: '7',
          category: 'security',
          key: 'auth.password_min_length',
          value: '8',
          description: 'Minimum password length requirement',
          dataType: 'number',
          isRequired: true,
          isReadOnly: false,
          lastModified: '2024-03-08T10:00:00Z',
          modifiedBy: 'admin'
        },
        {
          id: '8',
          category: 'security',
          key: 'auth.jwt_secret',
          value: 'super-secret-key-change-in-production',
          description: 'JWT signing secret key',
          dataType: 'password',
          isRequired: true,
          isReadOnly: false,
          lastModified: '2024-03-01T08:30:00Z',
          modifiedBy: 'admin'
        },
        // Email Settings
        {
          id: '9',
          category: 'email',
          key: 'smtp.host',
          value: 'smtp.gmail.com',
          description: 'SMTP server hostname',
          dataType: 'string',
          isRequired: true,
          isReadOnly: false,
          lastModified: '2024-03-05T12:45:00Z',
          modifiedBy: 'admin'
        },
        {
          id: '10',
          category: 'email',
          key: 'smtp.port',
          value: '587',
          description: 'SMTP server port',
          dataType: 'number',
          isRequired: true,
          isReadOnly: false,
          lastModified: '2024-03-05T12:45:00Z',
          modifiedBy: 'admin'
        },
        {
          id: '11',
          category: 'email',
          key: 'smtp.password',
          value: 'email-password-123',
          description: 'SMTP authentication password',
          dataType: 'password',
          isRequired: true,
          isReadOnly: false,
          lastModified: '2024-03-05T12:50:00Z',
          modifiedBy: 'admin'
        },
        // Notification Settings
        {
          id: '12',
          category: 'notifications',
          key: 'notifications.enabled',
          value: 'true',
          description: 'Enable system notifications',
          dataType: 'boolean',
          isRequired: false,
          isReadOnly: false,
          lastModified: '2024-03-10T15:20:00Z',
          modifiedBy: 'admin'
        },
        {
          id: '13',
          category: 'notifications',
          key: 'notifications.batch_size',
          value: '100',
          description: 'Number of notifications to process in each batch',
          dataType: 'number',
          isRequired: false,
          isReadOnly: false,
          lastModified: '2024-03-08T09:30:00Z',
          modifiedBy: 'admin'
        }
      ];

      setConfigs(mockConfigs);
      
      // Group configs by category
      const groupedCategories: ConfigCategory[] = [
        {
          name: 'general',
          description: 'General application settings',
          icon: <Settings className="h-5 w-5" />,
          configs: mockConfigs.filter(c => c.category === 'general')
        },
        {
          name: 'database',
          description: 'Database connection and performance settings',
          icon: <Database className="h-5 w-5" />,
          configs: mockConfigs.filter(c => c.category === 'database')
        },
        {
          name: 'security',
          description: 'Authentication and security configurations',
          icon: <Shield className="h-5 w-5" />,
          configs: mockConfigs.filter(c => c.category === 'security')
        },
        {
          name: 'email',
          description: 'Email and SMTP configurations',
          icon: <Mail className="h-5 w-5" />,
          configs: mockConfigs.filter(c => c.category === 'email')
        },
        {
          name: 'notifications',
          description: 'System notification settings',
          icon: <Bell className="h-5 w-5" />,
          configs: mockConfigs.filter(c => c.category === 'notifications')
        }
      ];

      setCategories(groupedCategories);
    } catch (error) {
      console.error('Failed to load configurations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConfigChange = (configId: string, newValue: string) => {
    setUnsavedChanges(prev => ({ ...prev, [configId]: newValue }));
  };

  const saveConfig = async (configId: string) => {
    if (!unsavedChanges[configId]) return;

    try {
      setSaving(true);
      // Mock API call - replace with actual implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setConfigs(prev => prev.map(config => 
        config.id === configId 
          ? { ...config, value: unsavedChanges[configId], lastModified: new Date().toISOString(), modifiedBy: 'current-user' }
          : config
      ));
      
      setUnsavedChanges(prev => {
        const { [configId]: _, ...rest } = prev;
        return rest;
      });
      
      setEditingConfig(null);
    } catch (error) {
      console.error('Failed to save configuration:', error);
      alert('Failed to save configuration');
    } finally {
      setSaving(false);
    }
  };

  const saveAllChanges = async () => {
    try {
      setSaving(true);
      // Mock API call - replace with actual implementation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setConfigs(prev => prev.map(config => 
        unsavedChanges[config.id] 
          ? { ...config, value: unsavedChanges[config.id], lastModified: new Date().toISOString(), modifiedBy: 'current-user' }
          : config
      ));
      
      setUnsavedChanges({});
      setEditingConfig(null);
      alert('All configurations saved successfully');
    } catch (error) {
      console.error('Failed to save configurations:', error);
      alert('Failed to save configurations');
    } finally {
      setSaving(false);
    }
  };

  const addNewConfig = async () => {
    if (!newConfig.key || !newConfig.value) {
      alert('Key and value are required');
      return;
    }

    try {
      setSaving(true);
      const config: SystemConfig = {
        id: Date.now().toString(),
        category: newConfig.category || 'general',
        key: newConfig.key!,
        value: newConfig.value!,
        description: newConfig.description || '',
        dataType: newConfig.dataType || 'string',
        isRequired: newConfig.isRequired || false,
        isReadOnly: newConfig.isReadOnly || false,
        lastModified: new Date().toISOString(),
        modifiedBy: 'current-user'
      };

      setConfigs(prev => [...prev, config]);
      setNewConfigModal(false);
      setNewConfig({
        category: 'general',
        key: '',
        value: '',
        description: '',
        dataType: 'string',
        isRequired: false,
        isReadOnly: false
      });
    } catch (error) {
      console.error('Failed to add configuration:', error);
      alert('Failed to add configuration');
    } finally {
      setSaving(false);
    }
  };

  const deleteConfig = async (configId: string) => {
    if (!confirm('Are you sure you want to delete this configuration?')) return;

    try {
      setConfigs(prev => prev.filter(config => config.id !== configId));
    } catch (error) {
      console.error('Failed to delete configuration:', error);
      alert('Failed to delete configuration');
    }
  };

  const exportConfigs = () => {
    const exportData = configs.reduce((acc, config) => {
      if (config.dataType !== 'password') {
        acc[config.key] = config.value;
      }
      return acc;
    }, {} as Record<string, string>);

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `system-config-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getCurrentCategoryConfigs = () => {
    const currentCategory = categories.find(cat => cat.name === activeCategory);
    return currentCategory?.configs || [];
  };

  const filteredConfigs = getCurrentCategoryConfigs().filter(config =>
    config.key.toLowerCase().includes(searchTerm.toLowerCase()) ||
    config.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderConfigValue = (config: SystemConfig) => {
    const currentValue = unsavedChanges[config.id] ?? config.value;
    const isEditing = editingConfig === config.id;

    if (config.dataType === 'password') {
      return (
        <div className="d-flex align-items-center gap-2">
          <input
            type={showPasswords[config.id] ? 'text' : 'password'}
            className="form-control form-control-sm"
            value={isEditing ? currentValue : '••••••••'}
            onChange={(e) => handleConfigChange(config.id, e.target.value)}
            disabled={config.isReadOnly || !isEditing}
            style={{ minWidth: '200px' }}
          />
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={() => setShowPasswords(prev => ({ ...prev, [config.id]: !prev[config.id] }))}
            title={showPasswords[config.id] ? 'Hide' : 'Show'}
          >
            {showPasswords[config.id] ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </div>
      );
    }

    if (config.dataType === 'boolean') {
      return (
        <select
          className="form-select form-select-sm"
          value={currentValue}
          onChange={(e) => handleConfigChange(config.id, e.target.value)}
          disabled={config.isReadOnly || !isEditing}
          style={{ width: '100px' }}
        >
          <option value="true">True</option>
          <option value="false">False</option>
        </select>
      );
    }

    if (config.dataType === 'json') {
      return (
        <textarea
          className="form-control form-control-sm font-monospace"
          value={currentValue}
          onChange={(e) => handleConfigChange(config.id, e.target.value)}
          disabled={config.isReadOnly || !isEditing}
          rows={3}
          style={{ minWidth: '300px' }}
        />
      );
    }

    return (
      <input
        type={config.dataType === 'number' ? 'number' : 'text'}
        className="form-control form-control-sm"
        value={currentValue}
        onChange={(e) => handleConfigChange(config.id, e.target.value)}
        disabled={config.isReadOnly || !isEditing}
        style={{ minWidth: '200px' }}
      />
    );
  };

  const hasUnsavedChanges = Object.keys(unsavedChanges).length > 0;

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">System Configuration</h1>
          <p className="text-muted mb-0">Manage application settings and configurations</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={() => setImportModal(true)}
          >
            <Upload className="me-2" size={16} />
            Import
          </button>
          <button
            className="btn btn-outline-secondary"
            onClick={exportConfigs}
          >
            <Download className="me-2" size={16} />
            Export
          </button>
          <button
            className="btn btn-outline-primary"
            onClick={() => setNewConfigModal(true)}
          >
            <Plus className="me-2" size={16} />
            Add Config
          </button>
          {hasUnsavedChanges && (
            <button
              className="btn btn-success"
              onClick={saveAllChanges}
              disabled={saving}
            >
              {saving ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="me-2" size={16} />
                  Save All ({Object.keys(unsavedChanges).length})
                </>
              )}
            </button>
          )}
          <button
            className="btn btn-outline-secondary"
            onClick={loadConfigs}
            disabled={loading}
          >
            <RefreshCw className="me-2" size={16} />
            Refresh
          </button>
        </div>
      </div>

      {hasUnsavedChanges && (
        <div className="alert alert-warning d-flex align-items-center mb-4">
          <AlertTriangle className="me-2" size={20} />
          You have {Object.keys(unsavedChanges).length} unsaved change{Object.keys(unsavedChanges).length !== 1 ? 's' : ''}. 
          Don't forget to save your changes.
        </div>
      )}

      <div className="row">
        {/* Categories Sidebar */}
        <div className="col-md-3">
          <div className="card">
            <div className="card-header">
              <h6 className="mb-0">Configuration Categories</h6>
            </div>
            <div className="list-group list-group-flush">
              {categories.map(category => (
                <button
                  key={category.name}
                  className={`list-group-item list-group-item-action d-flex align-items-center ${
                    activeCategory === category.name ? 'active' : ''
                  }`}
                  onClick={() => setActiveCategory(category.name)}
                >
                  {category.icon}
                  <div className="ms-2">
                    <div className="fw-medium">{category.name.charAt(0).toUpperCase() + category.name.slice(1)}</div>
                    <small className="text-muted">{category.description}</small>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="card mt-3">
            <div className="card-header">
              <h6 className="mb-0">Advanced Options</h6>
            </div>
            <div className="card-body">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={showAdvanced}
                  onChange={(e) => setShowAdvanced(e.target.checked)}
                />
                <label className="form-check-label">
                  Show read-only configs
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-md-9">
          {/* Search and Filters */}
          <div className="card mb-3">
            <div className="card-body">
              <div className="row">
                <div className="col-md-8">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search configurations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="col-md-4">
                  <div className="text-muted small">
                    {filteredConfigs.length} configuration{filteredConfigs.length !== 1 ? 's' : ''}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Configurations List */}
          <div className="card">
            <div className="card-body">
              {loading ? (
                <div className="text-center py-4">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : filteredConfigs.length === 0 ? (
                <div className="text-center py-4">
                  <Settings className="mx-auto mb-3 text-muted" size={48} />
                  <h5>No configurations found</h5>
                  <p className="text-muted">No configurations match your search criteria.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Configuration Key</th>
                        <th>Value</th>
                        <th>Description</th>
                        <th>Last Modified</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredConfigs
                        .filter(config => showAdvanced || !config.isReadOnly)
                        .map(config => (
                        <tr key={config.id} className={unsavedChanges[config.id] ? 'table-warning' : ''}>
                          <td>
                            <div className="d-flex align-items-center">
                              <code className="text-primary">{config.key}</code>
                              {config.isRequired && (
                                <span className="badge bg-danger ms-2" title="Required">*</span>
                              )}
                              {config.isReadOnly && (
                                <Lock className="ms-2 text-muted" size={14} title="Read-only" />
                              )}
                            </div>
                          </td>
                          <td>
                            {renderConfigValue(config)}
                          </td>
                          <td>
                            <small className="text-muted">{config.description}</small>
                          </td>
                          <td>
                            <div>
                              <small className="text-muted">
                                {new Date(config.lastModified).toLocaleDateString()}
                              </small>
                              <br />
                              <small className="text-muted">by {config.modifiedBy}</small>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex gap-1">
                              {editingConfig === config.id ? (
                                <>
                                  <button
                                    className="btn btn-sm btn-success"
                                    onClick={() => saveConfig(config.id)}
                                    disabled={!unsavedChanges[config.id] || saving}
                                    title="Save"
                                  >
                                    <CheckCircle size={14} />
                                  </button>
                                  <button
                                    className="btn btn-sm btn-secondary"
                                    onClick={() => {
                                      setEditingConfig(null);
                                      setUnsavedChanges(prev => {
                                        const { [config.id]: _, ...rest } = prev;
                                        return rest;
                                      });
                                    }}
                                    title="Cancel"
                                  >
                                    ×
                                  </button>
                                </>
                              ) : (
                                <>
                                  {!config.isReadOnly && (
                                    <button
                                      className="btn btn-sm btn-outline-primary"
                                      onClick={() => setEditingConfig(config.id)}
                                      title="Edit"
                                    >
                                      <Edit3 size={14} />
                                    </button>
                                  )}
                                  <button
                                    className="btn btn-sm btn-outline-secondary"
                                    onClick={() => navigator.clipboard.writeText(config.value)}
                                    title="Copy Value"
                                  >
                                    <Copy size={14} />
                                  </button>
                                  {!config.isRequired && (
                                    <button
                                      className="btn btn-sm btn-outline-danger"
                                      onClick={() => deleteConfig(config.id)}
                                      title="Delete"
                                    >
                                      <Trash2 size={14} />
                                    </button>
                                  )}
                                </>
                              )}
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
        </div>
      </div>

      {/* New Configuration Modal */}
      {newConfigModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add New Configuration</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setNewConfigModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Category</label>
                  <select
                    className="form-select"
                    value={newConfig.category}
                    onChange={(e) => setNewConfig(prev => ({ ...prev, category: e.target.value }))}
                  >
                    {categories.map(cat => (
                      <option key={cat.name} value={cat.name}>
                        {cat.name.charAt(0).toUpperCase() + cat.name.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="mb-3">
                  <label className="form-label">Configuration Key *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newConfig.key}
                    onChange={(e) => setNewConfig(prev => ({ ...prev, key: e.target.value }))}
                    placeholder="e.g., app.feature_enabled"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Data Type</label>
                  <select
                    className="form-select"
                    value={newConfig.dataType}
                    onChange={(e) => setNewConfig(prev => ({ ...prev, dataType: e.target.value as any }))}
                  >
                    <option value="string">String</option>
                    <option value="number">Number</option>
                    <option value="boolean">Boolean</option>
                    <option value="json">JSON</option>
                    <option value="password">Password</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Value *</label>
                  {newConfig.dataType === 'boolean' ? (
                    <select
                      className="form-select"
                      value={newConfig.value}
                      onChange={(e) => setNewConfig(prev => ({ ...prev, value: e.target.value }))}
                    >
                      <option value="true">True</option>
                      <option value="false">False</option>
                    </select>
                  ) : newConfig.dataType === 'json' ? (
                    <textarea
                      className="form-control font-monospace"
                      value={newConfig.value}
                      onChange={(e) => setNewConfig(prev => ({ ...prev, value: e.target.value }))}
                      rows={4}
                      placeholder='{"key": "value"}'
                    />
                  ) : (
                    <input
                      type={newConfig.dataType === 'password' ? 'password' : newConfig.dataType === 'number' ? 'number' : 'text'}
                      className="form-control"
                      value={newConfig.value}
                      onChange={(e) => setNewConfig(prev => ({ ...prev, value: e.target.value }))}
                      placeholder="Enter configuration value"
                    />
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    value={newConfig.description}
                    onChange={(e) => setNewConfig(prev => ({ ...prev, description: e.target.value }))}
                    rows={2}
                    placeholder="Describe what this configuration does"
                  />
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={newConfig.isRequired}
                        onChange={(e) => setNewConfig(prev => ({ ...prev, isRequired: e.target.checked }))}
                      />
                      <label className="form-check-label">Required</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={newConfig.isReadOnly}
                        onChange={(e) => setNewConfig(prev => ({ ...prev, isReadOnly: e.target.checked }))}
                      />
                      <label className="form-check-label">Read-only</label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setNewConfigModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={addNewConfig}
                  disabled={!newConfig.key || !newConfig.value || saving}
                >
                  {saving ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Adding...
                    </>
                  ) : (
                    'Add Configuration'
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

export default SystemConfiguration;