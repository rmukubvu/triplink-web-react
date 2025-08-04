import React, { useState, useEffect } from 'react';
import { Card, Button, Form, Row, Col, Nav, Tab, Badge, Modal, Alert, InputGroup } from 'react-bootstrap';
import { FaCog, FaShieldAlt, FaBell, FaPlug, FaDatabase, FaTachometerAlt, FaSave, FaUndo, FaDownload, FaUpload, FaHistory } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { Formik, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { 
  getSettings, 
  updateMultipleSettings, 
  resetSetting,
  createBackup,
  getBackups,
  restoreBackup,
  downloadBackup,
  deleteBackup,
  getSettingsHistory,
  SystemSettings,
  SettingsCategory,
  BackupData,
  DEFAULT_SETTINGS_CATEGORIES,
  formatSettingValue,
  formatFileSize
} from '../../../services/settingsService';
import { ProtectedRoute } from '../../../contexts/PermissionContext';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const SystemConfiguration: React.FC = () => {
  const [categories, setCategories] = useState<SettingsCategory[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('general');
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [backups, setBackups] = useState<BackupData[]>([]);
  const [showBackupModal, setShowBackupModal] = useState<boolean>(false);
  const [showHistoryModal, setShowHistoryModal] = useState<boolean>(false);
  const [settingsHistory, setSettingsHistory] = useState<any[]>([]);
  const [formValues, setFormValues] = useState<{ [key: string]: any }>({});

  useEffect(() => {
    fetchSettings();
    fetchBackups();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await getSettings();
      setCategories(response.data);
      
      // Initialize form values
      const initialValues: { [key: string]: any } = {};
      response.data.forEach(category => {
        category.settings.forEach(setting => {
          initialValues[setting.key] = setting.value;
        });
      });
      setFormValues(initialValues);
    } catch (error: any) {
      toast.error('Failed to load settings');
      // Use default categories if API fails
      setCategories(DEFAULT_SETTINGS_CATEGORIES);
    } finally {
      setLoading(false);
    }
  };

  const fetchBackups = async () => {
    try {
      const response = await getBackups();
      setBackups(response.data);
    } catch (error: any) {
      console.error('Failed to load backups:', error);
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await getSettingsHistory();
      setSettingsHistory(response.data);
      setShowHistoryModal(true);
    } catch (error: any) {
      toast.error('Failed to load settings history');
    }
  };

  const handleSaveSettings = async (values: { [key: string]: any }) => {
    try {
      setSaving(true);
      await updateMultipleSettings(values);
      toast.success('Settings saved successfully');
      fetchSettings();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleResetSetting = async (key: string) => {
    if (window.confirm('Are you sure you want to reset this setting to its default value?')) {
      try {
        await resetSetting(key);
        toast.success('Setting reset successfully');
        fetchSettings();
      } catch (error: any) {
        toast.error('Failed to reset setting');
      }
    }
  };

  const handleCreateBackup = async (name: string, description?: string) => {
    try {
      await createBackup(name, description);
      toast.success('Backup created successfully');
      setShowBackupModal(false);
      fetchBackups();
    } catch (error: any) {
      toast.error('Failed to create backup');
    }
  };

  const handleRestoreBackup = async (backupId: string) => {
    if (window.confirm('Are you sure you want to restore this backup? This will overwrite current settings.')) {
      try {
        await restoreBackup(backupId);
        toast.success('Backup restored successfully');
        fetchSettings();
      } catch (error: any) {
        toast.error('Failed to restore backup');
      }
    }
  };

  const handleDownloadBackup = async (backupId: string) => {
    try {
      await downloadBackup(backupId);
      toast.success('Backup download started');
    } catch (error: any) {
      toast.error('Failed to download backup');
    }
  };

  const handleDeleteBackup = async (backupId: string) => {
    if (window.confirm('Are you sure you want to delete this backup?')) {
      try {
        await deleteBackup(backupId);
        toast.success('Backup deleted successfully');
        fetchBackups();
      } catch (error: any) {
        toast.error('Failed to delete backup');
      }
    }
  };

  const getCategoryIcon = (categoryName: string) => {
    switch (categoryName) {
      case 'general': return <FaCog />;
      case 'authentication': return <FaShieldAlt />;
      case 'notifications': return <FaBell />;
      case 'integrations': return <FaPlug />;
      case 'storage': return <FaDatabase />;
      case 'performance': return <FaTachometerAlt />;
      default: return <FaCog />;
    }
  };

  const renderSettingField = (setting: SystemSettings, formik: any) => {
    const { values, setFieldValue, touched, errors } = formik;
    const fieldName = setting.key;
    const hasError = touched[fieldName] && errors[fieldName];

    switch (setting.type) {
      case 'boolean':
        return (
          <Form.Check
            type="switch"
            id={fieldName}
            label={setting.value ? 'Enabled' : 'Disabled'}
            checked={values[fieldName] || false}
            onChange={(e) => setFieldValue(fieldName, e.target.checked)}
          />
        );

      case 'number':
        return (
          <Form.Control
            type="number"
            value={values[fieldName] || ''}
            onChange={(e) => setFieldValue(fieldName, parseFloat(e.target.value) || 0)}
            className={hasError ? 'is-invalid' : ''}
          />
        );

      case 'array':
        return (
          <Form.Control
            as="textarea"
            rows={3}
            value={Array.isArray(values[fieldName]) ? values[fieldName].join('\n') : ''}
            onChange={(e) => setFieldValue(fieldName, e.target.value.split('\n').filter(v => v.trim()))}
            placeholder="Enter one value per line"
            className={hasError ? 'is-invalid' : ''}
          />
        );

      case 'json':
        return (
          <Form.Control
            as="textarea"
            rows={5}
            value={typeof values[fieldName] === 'object' ? JSON.stringify(values[fieldName], null, 2) : values[fieldName] || ''}
            onChange={(e) => {
              try {
                const parsed = JSON.parse(e.target.value);
                setFieldValue(fieldName, parsed);
              } catch {
                setFieldValue(fieldName, e.target.value);
              }
            }}
            className={hasError ? 'is-invalid' : ''}
          />
        );

      default:
        return (
          <Form.Control
            type="text"
            value={values[fieldName] || ''}
            onChange={(e) => setFieldValue(fieldName, e.target.value)}
            className={hasError ? 'is-invalid' : ''}
          />
        );
    }
  };

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  return (
    <ProtectedRoute requiredPermission="settings.update">
      <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">System Configuration</h1>
          <div className="d-flex gap-2">
            <Button variant="outline-info" onClick={fetchHistory}>
              <FaHistory className="me-2" /> View History
            </Button>
            <Button variant="outline-secondary" onClick={() => setShowBackupModal(true)}>
              <FaDownload className="me-2" /> Backup & Restore
            </Button>
          </div>
        </div>

        <Row>
          <Col lg={3}>
            <Card>
              <Card.Header>
                <h6 className="mb-0">Categories</h6>
              </Card.Header>
              <Card.Body className="p-0">
                <Nav variant="pills" className="flex-column">
                  {categories.map((category) => (
                    <Nav.Item key={category.name}>
                      <Nav.Link
                        active={activeCategory === category.name}
                        onClick={() => setActiveCategory(category.name)}
                        className="d-flex align-items-center"
                      >
                        <span className="me-2">{getCategoryIcon(category.name)}</span>
                        {category.label}
                        <Badge bg="secondary" className="ms-auto">
                          {category.settings.length}
                        </Badge>
                      </Nav.Link>
                    </Nav.Item>
                  ))}
                </Nav>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={9}>
            <Formik
              initialValues={formValues}
              enableReinitialize
              onSubmit={handleSaveSettings}
            >
              {(formik) => {
                const activeSettings = categories.find(cat => cat.name === activeCategory)?.settings || [];
                
                return (
                  <Form onSubmit={formik.handleSubmit}>
                    <Card>
                      <Card.Header className="d-flex justify-content-between align-items-center">
                        <div>
                          <h5 className="mb-0">
                            {getCategoryIcon(activeCategory)}
                            <span className="ms-2">
                              {categories.find(cat => cat.name === activeCategory)?.label}
                            </span>
                          </h5>
                          <small className="text-muted">
                            {categories.find(cat => cat.name === activeCategory)?.description}
                          </small>
                        </div>
                        <Button
                          type="submit"
                          variant="primary"
                          disabled={saving || !formik.dirty}
                        >
                          {saving ? <LoadingSpinner size="sm" /> : <><FaSave className="me-2" /> Save Changes</>}
                        </Button>
                      </Card.Header>
                      <Card.Body>
                        {activeSettings.length > 0 ? (
                          <Row>
                            {activeSettings.map((setting) => (
                              <Col md={6} key={setting.key} className="mb-4">
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                  <div>
                                    <Form.Label className="fw-bold">
                                      {setting.key.split('.').pop()?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                    </Form.Label>
                                    {setting.description && (
                                      <div className="text-muted small mb-2">
                                        {setting.description}
                                      </div>
                                    )}
                                  </div>
                                  {setting.isEditable && (
                                    <Button
                                      variant="outline-warning"
                                      size="sm"
                                      onClick={() => handleResetSetting(setting.key)}
                                      title="Reset to default"
                                    >
                                      <FaUndo />
                                    </Button>
                                  )}
                                </div>
                                
                                {setting.isEditable ? (
                                  renderSettingField(setting, formik)
                                ) : (
                                  <Form.Control
                                    value={formatSettingValue(setting)}
                                    disabled
                                    className="bg-light"
                                  />
                                )}
                                
                                <ErrorMessage name={setting.key} component="div" className="form-error" />
                              </Col>
                            ))}
                          </Row>
                        ) : (
                          <Alert variant="info">
                            No settings available for this category.
                          </Alert>
                        )}
                      </Card.Body>
                    </Card>
                  </Form>
                );
              }}
            </Formik>
          </Col>
        </Row>

        {/* Backup & Restore Modal */}
        <Modal show={showBackupModal} onHide={() => setShowBackupModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Backup & Restore</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Card>
                  <Card.Header>
                    <h6 className="mb-0">Create Backup</h6>
                  </Card.Header>
                  <Card.Body>
                    <Formik
                      initialValues={{ name: '', description: '' }}
                      onSubmit={(values) => handleCreateBackup(values.name, values.description)}
                    >
                      {({ handleSubmit, values, handleChange }) => (
                        <Form onSubmit={handleSubmit}>
                          <Form.Group className="mb-3">
                            <Form.Label>Backup Name</Form.Label>
                            <Form.Control
                              type="text"
                              name="name"
                              value={values.name}
                              onChange={handleChange}
                              placeholder="Enter backup name"
                              required
                            />
                          </Form.Group>
                          <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                              as="textarea"
                              rows={2}
                              name="description"
                              value={values.description}
                              onChange={handleChange}
                              placeholder="Optional description"
                            />
                          </Form.Group>
                          <Button type="submit" variant="primary" className="w-100">
                            Create Backup
                          </Button>
                        </Form>
                      )}
                    </Formik>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={6}>
                <Card>
                  <Card.Header>
                    <h6 className="mb-0">Available Backups</h6>
                  </Card.Header>
                  <Card.Body style={{ maxHeight: '300px', overflowY: 'auto' }}>
                    {backups.length > 0 ? (
                      backups.map((backup) => (
                        <div key={backup.id} className="border rounded p-2 mb-2">
                          <div className="d-flex justify-content-between align-items-start">
                            <div>
                              <strong>{backup.name}</strong>
                              <div className="text-muted small">
                                {new Date(backup.createdAt).toLocaleString()}
                              </div>
                              <div className="text-muted small">
                                Size: {formatFileSize(backup.size)}
                              </div>
                            </div>
                            <div className="d-flex gap-1">
                              <Button
                                variant="outline-primary"
                                size="sm"
                                onClick={() => handleDownloadBackup(backup.id)}
                              >
                                <FaDownload />
                              </Button>
                              <Button
                                variant="outline-success"
                                size="sm"
                                onClick={() => handleRestoreBackup(backup.id)}
                              >
                                <FaUpload />
                              </Button>
                              <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => handleDeleteBackup(backup.id)}
                              >
                                ×
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-muted">No backups available</p>
                    )}
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Modal.Body>
        </Modal>

        {/* History Modal */}
        <Modal show={showHistoryModal} onHide={() => setShowHistoryModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Settings Change History</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {settingsHistory.length > 0 ? (
              <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                {settingsHistory.map((entry, index) => (
                  <div key={index} className="border-bottom pb-2 mb-2">
                    <div className="d-flex justify-content-between">
                      <strong>{entry.key}</strong>
                      <small className="text-muted">{new Date(entry.timestamp).toLocaleString()}</small>
                    </div>
                    <div className="text-muted small">
                      Changed by: {entry.changedBy}
                    </div>
                    <div className="mt-1">
                      <span className="text-danger">Old: {JSON.stringify(entry.oldValue)}</span>
                      <br />
                      <span className="text-success">New: {JSON.stringify(entry.newValue)}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted">No history available</p>
            )}
          </Modal.Body>
        </Modal>
      </div>
    </ProtectedRoute>
  );
};

export default SystemConfiguration;