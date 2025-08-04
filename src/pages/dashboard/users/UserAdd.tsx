import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Formik, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { FaArrowLeft } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { createUser, getRoles } from '../../../services/userService';
import { CreateUserData, UserRole } from '../../../types';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  firstName: Yup.string()
    .min(2, 'First name must be at least 2 characters')
    .required('First name is required'),
  lastName: Yup.string()
    .min(2, 'Last name must be at least 2 characters')
    .required('Last name is required'),
  company: Yup.string()
    .required('Company is required'),
  phone: Yup.string()
    .matches(/^[\+]?[1-9][\d]{0,15}$/, 'Invalid phone number')
    .required('Phone number is required'),
  roleIds: Yup.array()
    .min(1, 'At least one role must be selected')
    .required('Roles are required')
});

const initialValues: CreateUserData = {
  email: '',
  firstName: '',
  lastName: '',
  company: '',
  phone: '',
  roleIds: [],
  isActive: true,
  sendWelcomeEmail: true
};

const UserAdd: React.FC = () => {
  const navigate = useNavigate();
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      setLoading(true);
      const response = await getRoles();
      setRoles(response.data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load roles');
      toast.error('Failed to load roles');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (values: CreateUserData) => {
    try {
      setIsSubmitting(true);
      await createUser(values);
      toast.success('User created successfully!');
      navigate('/dashboard/users');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to create user');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  if (error) {
    return (
      <div className="text-center py-5">
        <h3 className="text-danger">Error Loading Roles</h3>
        <p>{error}</p>
        <Button variant="primary" onClick={() => navigate('/dashboard/users')}>
          Back to Users
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex align-items-center mb-4">
        <Button
          variant="outline-secondary"
          className="me-3"
          onClick={() => navigate('/dashboard/users')}
        >
          <FaArrowLeft />
        </Button>
        <h1 className="mb-0">Add New User</h1>
      </div>
      
      <Card>
        <Card.Body>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ handleSubmit, touched, errors, isValid, values, setFieldValue }) => (
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <h5 className="mb-4">Personal Information</h5>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>First Name</Form.Label>
                      <Field
                        type="text"
                        name="firstName"
                        className={`form-control ${touched.firstName && errors.firstName ? 'is-invalid' : ''}`}
                        placeholder="Enter first name"
                      />
                      <ErrorMessage name="firstName" component="div" className="form-error" />
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Last Name</Form.Label>
                      <Field
                        type="text"
                        name="lastName"
                        className={`form-control ${touched.lastName && errors.lastName ? 'is-invalid' : ''}`}
                        placeholder="Enter last name"
                      />
                      <ErrorMessage name="lastName" component="div" className="form-error" />
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Field
                        type="email"
                        name="email"
                        className={`form-control ${touched.email && errors.email ? 'is-invalid' : ''}`}
                        placeholder="Enter email address"
                      />
                      <ErrorMessage name="email" component="div" className="form-error" />
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Phone Number</Form.Label>
                      <Field
                        type="tel"
                        name="phone"
                        className={`form-control ${touched.phone && errors.phone ? 'is-invalid' : ''}`}
                        placeholder="Enter phone number"
                      />
                      <ErrorMessage name="phone" component="div" className="form-error" />
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Company</Form.Label>
                      <Field
                        type="text"
                        name="company"
                        className={`form-control ${touched.company && errors.company ? 'is-invalid' : ''}`}
                        placeholder="Enter company name"
                      />
                      <ErrorMessage name="company" component="div" className="form-error" />
                    </Form.Group>
                  </Col>
                  
                  <Col md={6}>
                    <h5 className="mb-4">Account Settings</h5>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Roles</Form.Label>
                      <div className="border rounded p-3" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                        {roles.map((role) => (
                          <Form.Check
                            key={role.id}
                            type="checkbox"
                            id={`role-${role.id}`}
                            label={
                              <div>
                                <strong>{role.name}</strong>
                                <br />
                                <small className="text-muted">{role.description}</small>
                              </div>
                            }
                            checked={values.roleIds.includes(role.id)}
                            onChange={(e) => {
                              const roleIds = e.target.checked
                                ? [...values.roleIds, role.id]
                                : values.roleIds.filter(id => id !== role.id);
                              setFieldValue('roleIds', roleIds);
                            }}
                            className="mb-2"
                          />
                        ))}
                      </div>
                      <ErrorMessage name="roleIds" component="div" className="form-error" />
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Check
                        type="checkbox"
                        id="isActive"
                        label="Active User"
                        checked={values.isActive}
                        onChange={(e) => setFieldValue('isActive', e.target.checked)}
                      />
                      <Form.Text className="text-muted">
                        Active users can log in and access the system
                      </Form.Text>
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Check
                        type="checkbox"
                        id="sendWelcomeEmail"
                        label="Send Welcome Email"
                        checked={values.sendWelcomeEmail}
                        onChange={(e) => setFieldValue('sendWelcomeEmail', e.target.checked)}
                      />
                      <Form.Text className="text-muted">
                        Send login credentials and welcome information to the user's email
                      </Form.Text>
                    </Form.Group>
                    
                    <Alert variant="info">
                      <strong>Note:</strong> A temporary password will be generated and sent to the user's email address. 
                      The user will be required to change their password on first login.
                    </Alert>
                  </Col>
                </Row>
                
                <hr className="my-4" />
                
                <div className="d-flex justify-content-end gap-3">
                  <Button
                    variant="outline-secondary"
                    onClick={() => navigate('/dashboard/users')}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    type="submit"
                    disabled={isSubmitting || !isValid}
                  >
                    {isSubmitting ? <LoadingSpinner size="sm" /> : 'Create User'}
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

export default UserAdd;