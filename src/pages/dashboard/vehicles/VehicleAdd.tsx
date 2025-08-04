import React, { useState } from 'react';
import { Card, Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Formik, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useDropzone } from 'react-dropzone';
import { FaUpload, FaCheck, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { createVehicle, uploadVehicleImage } from '../../../services/vehicleService';
import { VehicleFormData } from '../../../types';
import { VEHICLE_TYPES, VEHICLE_STATUS_OPTIONS, MAX_IMAGE_SIZE, ACCEPTED_IMAGE_TYPES } from '../../../config';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const validationSchema = Yup.object().shape({
  type: Yup.string().required('Vehicle type is required'),
  make: Yup.string().required('Make is required'),
  model: Yup.string().required('Model is required'),
  year: Yup.number()
    .required('Year is required')
    .min(1900, 'Year must be 1900 or later')
    .max(new Date().getFullYear() + 1, `Year cannot be later than ${new Date().getFullYear() + 1}`),
  licensePlate: Yup.string().required('License plate is required'),
  vin: Yup.string()
    .required('VIN is required')
    .length(17, 'VIN must be exactly 17 characters'),
  capacity: Yup.number()
    .required('Capacity is required')
    .positive('Capacity must be positive'),
  status: Yup.string().required('Status is required')
});

const initialValues: VehicleFormData = {
  type: '',
  make: '',
  model: '',
  year: new Date().getFullYear(),
  licensePlate: '',
  vin: '',
  capacity: 0,
  status: 'active'
};

const VehicleAdd: React.FC = () => {
  const navigate = useNavigate();
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/*': ACCEPTED_IMAGE_TYPES.map(type => `.${type.split('/')[1]}`)
    },
    maxSize: MAX_IMAGE_SIZE,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
          setImageError('Please upload a valid image file (JPEG, PNG)');
          return;
        }
        if (file.size > MAX_IMAGE_SIZE) {
          setImageError(`File is too large. Max size is ${MAX_IMAGE_SIZE / (1024 * 1024)}MB`);
          return;
        }
        setImage(file);
        setImagePreview(URL.createObjectURL(file));
        setImageError(null);
      }
    },
    onDropRejected: () => {
      setImageError('Invalid file. Please check file type and size.');
    }
  });

  const handleSubmit = async (values: VehicleFormData) => {
    try {
      setIsSubmitting(true);
      
      // Create vehicle
      const response = await createVehicle(values);
      const vehicleId = response.data.id;
      
      // Upload image if available
      if (image) {
        await uploadVehicleImage(vehicleId, image);
      }
      
      toast.success('Vehicle added successfully!');
      navigate('/dashboard/vehicles');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to add vehicle');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="mb-4">Add New Vehicle</h1>
      
      <Card>
        <Card.Body>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ handleSubmit, touched, errors, isValid }) => (
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <h5 className="mb-4">Vehicle Information</h5>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Vehicle Type</Form.Label>
                      <Field as="select" name="type" className={`form-control ${touched.type && errors.type ? 'is-invalid' : ''}`}>
                        <option value="">Select vehicle type</option>
                        {VEHICLE_TYPES.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </Field>
                      <ErrorMessage name="type" component="div" className="form-error" />
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Make</Form.Label>
                      <Field
                        type="text"
                        name="make"
                        className={`form-control ${touched.make && errors.make ? 'is-invalid' : ''}`}
                        placeholder="e.g. Freightliner"
                      />
                      <ErrorMessage name="make" component="div" className="form-error" />
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Model</Form.Label>
                      <Field
                        type="text"
                        name="model"
                        className={`form-control ${touched.model && errors.model ? 'is-invalid' : ''}`}
                        placeholder="e.g. Cascadia"
                      />
                      <ErrorMessage name="model" component="div" className="form-error" />
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Year</Form.Label>
                      <Field
                        type="number"
                        name="year"
                        className={`form-control ${touched.year && errors.year ? 'is-invalid' : ''}`}
                        placeholder="e.g. 2022"
                      />
                      <ErrorMessage name="year" component="div" className="form-error" />
                    </Form.Group>
                  </Col>
                  
                  <Col md={6}>
                    <h5 className="mb-4">Registration & Status</h5>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>License Plate</Form.Label>
                      <Field
                        type="text"
                        name="licensePlate"
                        className={`form-control ${touched.licensePlate && errors.licensePlate ? 'is-invalid' : ''}`}
                        placeholder="e.g. ABC123"
                      />
                      <ErrorMessage name="licensePlate" component="div" className="form-error" />
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>VIN</Form.Label>
                      <Field
                        type="text"
                        name="vin"
                        className={`form-control ${touched.vin && errors.vin ? 'is-invalid' : ''}`}
                        placeholder="17-character VIN"
                      />
                      <ErrorMessage name="vin" component="div" className="form-error" />
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Capacity (tons)</Form.Label>
                      <Field
                        type="number"
                        name="capacity"
                        className={`form-control ${touched.capacity && errors.capacity ? 'is-invalid' : ''}`}
                        placeholder="e.g. 20"
                        step="0.1"
                      />
                      <ErrorMessage name="capacity" component="div" className="form-error" />
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Status</Form.Label>
                      <Field as="select" name="status" className={`form-control ${touched.status && errors.status ? 'is-invalid' : ''}`}>
                        {VEHICLE_STATUS_OPTIONS.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </Field>
                      <ErrorMessage name="status" component="div" className="form-error" />
                    </Form.Group>
                  </Col>
                </Row>
                
                <hr className="my-4" />
                
                <h5 className="mb-4">Vehicle Image</h5>
                
                <div
                  {...getRootProps()}
                  className={`dropzone ${isDragActive ? 'active' : ''} ${imageError ? 'border-danger' : ''}`}
                >
                  <input {...getInputProps()} />
                  {imagePreview ? (
                    <div className="text-center">
                      <img
                        src={imagePreview}
                        alt="Vehicle preview"
                        className="img-fluid mb-3"
                        style={{ maxHeight: '200px' }}
                      />
                      <p className="mb-0">
                        <FaCheck className="text-success me-2" />
                        Image selected
                      </p>
                      <Button
                        variant="link"
                        className="text-danger p-0 mt-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          setImage(null);
                          setImagePreview(null);
                        }}
                      >
                        <FaTimes className="me-1" />
                        Remove image
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <FaUpload size={32} className="mb-3" />
                      <p>Drag & drop a vehicle image here, or click to select a file</p>
                      <p className="text-muted small">
                        Supported formats: JPEG, PNG. Max size: {MAX_IMAGE_SIZE / (1024 * 1024)}MB
                      </p>
                    </div>
                  )}
                </div>
                
                {imageError && (
                  <Alert variant="danger" className="mt-3">
                    {imageError}
                  </Alert>
                )}
                
                <div className="d-flex justify-content-end gap-3 mt-4">
                  <Button
                    variant="outline-secondary"
                    onClick={() => navigate('/dashboard/vehicles')}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    type="submit"
                    disabled={isSubmitting || !isValid}
                  >
                    {isSubmitting ? <LoadingSpinner size="sm" /> : 'Add Vehicle'}
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </Card.Body>
      </Card>
    </div>
  );
};

export default VehicleAdd;