import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Form, Button, Row, Col, Alert, Badge } from 'react-bootstrap';
import { Formik, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { FaArrowLeft, FaUser, FaShieldAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { getUserById, updateUser, UpdateUserData } from '../../../services/userService';
import { getUserRoles, assignUserRoles, getAssignableRoles } from '../../../services/permissionService';
import { User } from '../../../types';
import { Role } from '../../../types/permissions';
import { usePermissions } from '../../../contexts/PermissionContext';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const validationSchema = Yup.object().shape({
  firstName: Yup.string().required('First name is required'),
  lastName: Yup.string().required('Last name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  company: Yup.string().required('Company is required'),
  phone: Yup.string().required('Phone number is required'),
  role: Yup.string().required('Role is required')
});

const UserEdit: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { userRoles: currentUserRoles } = usePermissions();
  
  const [user, setUser] = useState<User | null>(null);
  const [userRoles, setUserRoles] = useState<Role[]>([]);
  const [availableRoles, setAvailableRoles] = useState<Role[]>([]);
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchUserData(parseInt(id));
    }
  }, [id]);

  const fetchUserData = async (userId: number) => {
    try {
      setLoading(true);
      const [userResponse, rolesResponse] = await Promise.all([
        getUserById(userId),
        getUserRoles(userId)
      ]);
      
      setUser(userResponse.data);
      setUserRoles(rolesResponse.data);
      setSelectedRoles(rolesResponse.data.map(role => role.id));
      
      // Get assignable roles based on current user's permissions
      const assignable = getAssignableRoles(currentUserRoles);
      setAvailableRoles(assignable);
      
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load user data');
      toast.error('Failed to load user data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (values: UpdateUserData & { role: string }) => {
    if (!user) return;

    try {
      setIsSubmitting(true);
      
      // Update user basic information
      const { role, ...userData } = values;
      await updateUser(user.id, userData);
      
      // Update user roles if they changed
      if (JSON.stringify(selectedRoles.sort()) !== JSON.stringify(userRoles.map(r => r.id).sort())) {
        await assignUserRoles(user.id, selectedRoles);
      }
      
      toast.success('User updated successfully!');
      navigate('/dashboard/users');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to update user');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRoleToggle = (roleId: string) => {
    setSelectedRoles(prev => 
      prev.includes(roleId) 
        ? prev.filter(id => id !== roleId)
        : [...prev, roleId]
    );
  };

  const getRoleBadge = (role: Role) => {
    const isSelected = selectedRoles.includes(role.id);
    const variant = isSelected ? 'primary' : 'outline-secondary';
    
    return (
      <Badge 
        key={role.id}
        bg={variant}
        className={`me-2 mb-2 p-2 cursor-pointer ${isSelected ? '' : 'text-dark'}`}
        style={{ cursor: 'pointer' }}
        onClick={() => handleRoleToggle(role.id)}
      >
        <FaShieldAlt className="me-1" />
        {role.name}
      </Badge>
    );
  };

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  if (error || !user) {
    return (
      <div className="text-center py-5">
        <h3 className="text-danger">Error Loading User</h3>
        <p>{error || 'User not found'}</p>
        <Button variant="primary" onClick={() => navigate('/dashboard/users')}>
          Back to Users
        </Button>
      </div>
    );
  }

  const initialValues: UpdateUserData & { role: string } = {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    company: user.company,
    phone: user.phone,
    role: userRoles[0]?.id || 'carrier'
  };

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
        <h1 className="mb-0">Edit User</h1>
      </div>

      <Row>
        <Col lg={8}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">
                <FaUser className="me-2" />
                User Information
              </h5>
            </Card.Header>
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
                      </Col>
                      <Col md={6}>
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
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6}>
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
                      </Col>
                      <Col md={6}>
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
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6}>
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
                        <Form.Group className="mb-3">
                          <Form.Label>Primary Role</Form.Label>
                          <Field as="select" name="role" className={`form-control ${touched.role && errors.role ? 'is-invalid' : ''}`}>
                            <option value="carrier">Carrier</option>
                            <option value="shipper">Shipper</option>
                            <option value="admin">Admin</option>
                          </Field>
                          <ErrorMessage name="role" component="div" className="form-error" />
                        </Form.Group>
                      </Col>
                    </Row>

                    <div className="d-flex justify-content-end gap-3 mt-4">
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
                        {isSubmitting ? <LoadingSpinner size="sm" /> : 'Update User'}
                      </Button>
                    </div>
                  </Form>
                )}
              </Formik>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">
                <FaShieldAlt className="me-2" />
                Role Assignment
              </h5>
            </Card.Header>
            <Card.Body>
              <Alert variant="info" className="mb-3">
                <small>
                  Click on roles to assign or remove them. Users can have multiple roles.
                </small>
              </Alert>

              <div className="mb-3">
                <h6>Current Roles:</h6>
                {userRoles.length > 0 ? (
                  <div>
                    {userRoles.map(role => (
                      <Badge key={role.id} bg="success" className="me-2 mb-2">
                        <FaShieldAlt className="me-1" />
                        {role.name}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted">No roles assigned</p>
                )}
              </div>

              <div>
                <h6>Available Roles:</h6>
                <div>
                  {availableRoles.map(role => getRoleBadge(role))}
                </div>
              </div>

              <Alert variant="warning" className="mt-3">
                <small>
                  <strong>Note:</strong> Role changes will take effect immediately after saving.
                </small>
              </Alert>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default UserEdit;