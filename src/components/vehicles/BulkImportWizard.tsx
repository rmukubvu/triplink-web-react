import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, Row, Col, Card, Alert, Table, Badge, ProgressBar } from 'react-bootstrap';
import { FaUpload, FaFileAlt, FaCheck, FaExclamationTriangle, FaDownload, FaEye } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  uploadVehicleFile,
  getImportTemplates,
  downloadImportTemplate,
  validateImportFile,
  parseCSVHeaders,
  generateFieldMappings
} from '../../services/bulkVehicleService';
import {
  BulkImportFormData,
  VehicleImportTemplate
} from '../../types/bulkOperations';
import LoadingSpinner from '../ui/LoadingSpinner';

interface BulkImportWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkImportWizard: React.FC<BulkImportWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [templates, setTemplates] = useState<VehicleImportTemplate[]>([]);
  const [formData, setFormData] = useState<BulkImportFormData>({
    file: null as any,
    templateId: '',
    skipFirstRow: true,
    validateOnly: false,
    overwriteExisting: false,
    notifyOnCompletion: true,
    fieldMappings: {}
  });
  const [fileHeaders, setFileHeaders] = useState<string[]>([]);
  const [validationResults, setValidationResults] = useState<any>(null);
  const [previewData, setPreviewData] = useState<any[]>([]);

  useEffect(() => {
    if (show) {
      fetchTemplates();
    }
  }, [show]);

  const fetchTemplates = async () => {
    try {
      const response = await getImportTemplates();
      setTemplates(response.data);
    } catch (error: any) {
      toast.error('Failed to load import templates');
    }
  };

  const handleFileChange = async (file: File) => {
    const validation = validateImportFile(file);
    if (!validation.isValid) {
      toast.error(validation.errors[0]);
      return;
    }

    try {
      setLoading(true);
      const headers = await parseCSVHeaders(file);
      const mappings = generateFieldMappings(headers);
      
      setFormData(prev => ({
        ...prev,
        file,
        fieldMappings: mappings
      }));
      setFileHeaders(headers);
      setCurrentStep(2);
    } catch (error: any) {
      toast.error('Failed to parse file headers');
    } finally {
      setLoading(false);
    }
  };

  const handleMappingChange = (csvColumn: string, vehicleField: string) => {
    setFormData(prev => ({
      ...prev,
      fieldMappings: {
        ...prev.fieldMappings,
        [csvColumn]: vehicleField
      }
    }));
  };

  const handleValidation = async () => {
    try {
      setLoading(true);
      const validationData = { ...formData, validateOnly: true };
      const response = await uploadVehicleFile(validationData);
      setValidationResults(response.data);
      setCurrentStep(3);
    } catch (error: any) {
      toast.error('Validation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async () => {
    try {
      setLoading(true);
      const importData = { ...formData, validateOnly: false };
      await uploadVehicleFile(importData);
      toast.success('Import started successfully');
      onSuccess();
      handleReset();
    } catch (error: any) {
      toast.error('Import failed to start');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setFormData({
      file: null as any,
      templateId: '',
      skipFirstRow: true,
      validateOnly: false,
      overwriteExisting: false,
      notifyOnCompletion: true,
      fieldMappings: {}
    });
    setFileHeaders([]);
    setValidationResults(null);
    setPreviewData([]);
  };

  const renderStep1 = () => (
    <div>
      <h5 className="mb-4">Upload File</h5>
      
      {/* Template Selection */}
      <Form.Group className="mb-3">
        <Form.Label>Import Template (Optional)</Form.Label>
        <Form.Select
          value={formData.templateId}
          onChange={(e) => setFormData(prev => ({ ...prev, templateId: e.target.value }))}
        >
          <option value="">Select a template...</option>
          {templates.map(template => (
            <option key={template.id} value={template.id}>
              {template.name}
            </option>
          ))}
        </Form.Select>
        <Form.Text className="text-muted">
          Templates help with field mapping and validation
        </Form.Text>
      </Form.Group>

      {/* File Upload */}
      <Form.Group className="mb-3">
        <Form.Label>Vehicle Data File *</Form.Label>
        <Form.Control
          type="file"
          accept=".csv,.xlsx,.xls"
          onChange={(e) => {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (file) handleFileChange(file);
          }}
        />
        <Form.Text className="text-muted">
          Supported formats: CSV, Excel (.xlsx, .xls). Maximum file size: 10MB
        </Form.Text>
      </Form.Group>

      {/* Options */}
      <div className="mb-3">
        <Form.Check
          type="checkbox"
          label="Skip first row (headers)"
          checked={formData.skipFirstRow}
          onChange={(e) => setFormData(prev => ({ ...prev, skipFirstRow: e.target.checked }))}
          className="mb-2"
        />
        <Form.Check
          type="checkbox"
          label="Overwrite existing vehicles"
          checked={formData.overwriteExisting}
          onChange={(e) => setFormData(prev => ({ ...prev, overwriteExisting: e.target.checked }))}
          className="mb-2"
        />
        <Form.Check
          type="checkbox"
          label="Notify on completion"
          checked={formData.notifyOnCompletion}
          onChange={(e) => setFormData(prev => ({ ...prev, notifyOnCompletion: e.target.checked }))}
        />
      </div>

      {/* Download Template */}
      <Alert variant="info">
        <div className="d-flex justify-content-between align-items-center">
          <span>Need a template? Download our sample import file.</span>
          <Button 
            variant="outline-primary" 
            size="sm"
            onClick={() => downloadImportTemplate()}
          >
            <FaDownload className="me-1" />
            Download Template
          </Button>
        </div>
      </Alert>
    </div>
  );

  const renderStep2 = () => (
    <div>
      <h5 className="mb-4">Field Mapping</h5>
      <Alert variant="info" className="mb-4">
        Map the columns from your file to vehicle fields. Required fields are marked with *.
      </Alert>
      
      <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
        <Table responsive>
          <thead>
            <tr>
              <th>CSV Column</th>
              <th>Sample Data</th>
              <th>Maps To</th>
              <th>Required</th>
            </tr>
          </thead>
          <tbody>
            {fileHeaders.map((header, index) => (
              <tr key={index}>
                <td className="fw-bold">{header}</td>
                <td className="text-muted small">Sample data...</td>
                <td>
                  <Form.Select
                    size="sm"
                    value={formData.fieldMappings[header] || ''}
                    onChange={(e) => handleMappingChange(header, e.target.value)}
                  >
                    <option value="">-- Skip this column --</option>
                    <option value="vin">VIN</option>
                    <option value="licensePlate">License Plate</option>
                    <option value="make">Make</option>
                    <option value="model">Model</option>
                    <option value="year">Year</option>
                    <option value="type">Type</option>
                    <option value="status">Status</option>
                    <option value="capacity">Capacity</option>
                    <option value="fuelType">Fuel Type</option>
                    <option value="mileage">Mileage</option>
                    <option value="currentLocation">Current Location</option>
                    <option value="assignedDriver">Assigned Driver</option>
                    <option value="notes">Notes</option>
                  </Form.Select>
                </td>
                <td>
                  {['vin', 'licensePlate', 'make', 'model'].includes(formData.fieldMappings[header]) && (
                    <Badge bg="danger">Required</Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
      
      <Alert variant="warning" className="mt-3">
        <strong>Required Fields:</strong> VIN, License Plate, Make, and Model must be mapped to proceed.
      </Alert>
    </div>
  );

  const renderStep3 = () => (
    <div>
      <h5 className="mb-4">Validation Results</h5>
      {validationResults && (
        <div>
          {/* Summary */}
          <Row className="mb-4">
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-primary fw-bold fs-4">{validationResults.totalRecords}</div>
                  <div className="small text-muted">Total Records</div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-success fw-bold fs-4">{validationResults.validRecords}</div>
                  <div className="small text-muted">Valid Records</div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-warning fw-bold fs-4">{validationResults.warningRecords}</div>
                  <div className="small text-muted">Warnings</div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-danger fw-bold fs-4">{validationResults.errorRecords}</div>
                  <div className="small text-muted">Errors</div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Errors and Warnings */}
          {validationResults.errors && validationResults.errors.length > 0 && (
            <Alert variant="danger" className="mb-3">
              <h6>Errors Found:</h6>
              <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                {validationResults.errors.slice(0, 10).map((error: any, index: number) => (
                  <div key={index} className="small">
                    Row {error.row}: {error.error} ({error.field}: {error.value})
                  </div>
                ))}
                {validationResults.errors.length > 10 && (
                  <div className="small text-muted">
                    ... and {validationResults.errors.length - 10} more errors
                  </div>
                )}
              </div>
            </Alert>
          )}

          {/* Preview Data */}
          <Card>
            <Card.Header>
              <h6 className="mb-0">Data Preview (First 5 Records)</h6>
            </Card.Header>
            <Card.Body>
              <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                <Table responsive size="sm">
                  <thead>
                    <tr>
                      <th>Row</th>
                      <th>VIN</th>
                      <th>License Plate</th>
                      <th>Make</th>
                      <th>Model</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {validationResults.preview?.slice(0, 5).map((record: any, index: number) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{record.vin}</td>
                        <td>{record.licensePlate}</td>
                        <td>{record.make}</td>
                        <td>{record.model}</td>
                        <td>
                          <Badge bg={record.hasErrors ? 'danger' : record.hasWarnings ? 'warning' : 'success'}>
                            {record.hasErrors ? 'Error' : record.hasWarnings ? 'Warning' : 'Valid'}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>

          {/* Import Options */}
          <Card className="mt-3">
            <Card.Header>
              <h6 className="mb-0">Import Options</h6>
            </Card.Header>
            <Card.Body>
              <Form.Check
                type="checkbox"
                label="Skip records with errors"
                checked={formData.skipErrors || false}
                onChange={(e) => setFormData(prev => ({ ...prev, skipErrors: e.target.checked }))}
                className="mb-2"
              />
              <Form.Check
                type="checkbox"
                label="Continue with warnings"
                checked={formData.continueWithWarnings || false}
                onChange={(e) => setFormData(prev => ({ ...prev, continueWithWarnings: e.target.checked }))}
              />
            </Card.Body>
          </Card>
        </div>
      )}
    </div>
  );

  const canProceedToNextStep = () => {
    switch (currentStep) {
      case 1:
        return formData.file !== null;
      case 2:
        const requiredFields = ['vin', 'licensePlate', 'make', 'model'];
        const mappedFields = Object.values(formData.fieldMappings);
        return requiredFields.every(field => mappedFields.includes(field));
      case 3:
        return validationResults && (
          validationResults.errorRecords === 0 || 
          formData.skipErrors
        );
      default:
        return false;
    }
  };

  const getStepTitle = (step: number) => {
    switch (step) {
      case 1: return 'Upload File';
      case 2: return 'Field Mapping';
      case 3: return 'Validation';
      default: return `Step ${step}`;
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaUpload className="me-2" />
          Bulk Vehicle Import
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/* Progress Steps */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center">
            {[1, 2, 3].map((step) => (
              <div key={step} className="d-flex align-items-center">
                <div
                  className={`rounded-circle d-flex align-items-center justify-content-center ${
                    step === currentStep
                      ? 'bg-primary text-white'
                      : step < currentStep
                      ? 'bg-success text-white'
                      : 'bg-light text-muted'
                  }`}
                  style={{ width: '40px', height: '40px' }}
                >
                  {step < currentStep ? <FaCheck /> : step}
                </div>
                <div className="ms-2">
                  <div className="fw-bold">{getStepTitle(step)}</div>
                </div>
                {step < 3 && (
                  <div
                    className={`mx-3 ${
                      step < currentStep ? 'border-success' : 'border-light'
                    }`}
                    style={{ width: '50px', borderTop: '2px solid' }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        {loading ? (
          <div className="text-center py-5">
            <LoadingSpinner />
            <div className="mt-3">Processing...</div>
          </div>
        ) : (
          <div>
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
          </div>
        )}
      </Modal.Body>
      <Modal.Footer>
        <div className="d-flex justify-content-between w-100">
          <div>
            {currentStep > 1 && (
              <Button
                variant="outline-secondary"
                onClick={() => setCurrentStep(prev => prev - 1)}
                disabled={loading}
              >
                Previous
              </Button>
            )}
          </div>
          <div className="d-flex gap-2">
            <Button variant="outline-secondary" onClick={onHide} disabled={loading}>
              Cancel
            </Button>
            {currentStep < 3 ? (
              <Button
                variant="primary"
                onClick={() => {
                  if (currentStep === 2) {
                    handleValidation();
                  } else {
                    setCurrentStep(prev => prev + 1);
                  }
                }}
                disabled={!canProceedToNextStep() || loading}
              >
                {currentStep === 2 ? 'Validate' : 'Next'}
              </Button>
            ) : (
              <Button
                variant="success"
                onClick={handleImport}
                disabled={!canProceedToNextStep() || loading}
              >
                <FaUpload className="me-2" />
                Start Import
              </Button>
            )}
          </div>
        </div>
      </Modal.Footer>
    </Modal>
  );
};

export default BulkImportWizard;