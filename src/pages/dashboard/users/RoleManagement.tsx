import React, { useState, useEffect } from 'react';
import { Card, Button, Table, Badge, Modal, Form, Row, Col, Alert } from 'react-bootstrap';
import { FaPlus, FaEdit, FaTrash, FaUsers, FaShieldAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { Formik, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { 
  getRoles, 
  getPermissions, 
  createRole, 
  updateRole, 
  deleteRole,
  CreateRoleData,
  UpdateRoleData 
} from '../../../services/permissionService';
import { Role, Permission, PERMISSIONS } from '../../../types/permissions';
import { ProtectedRoute } from '../../../contexts/PermissionContext';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const validationSchema = Yup.object().shape({
  name: Yup.string().required('Role name is required'),
  description: Yup.string().required('Description is required'),
  permissions: Yup.array().min(1, 'At least one permission is required')
});

const RoleManagement: React.FC = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [rolesResponse, permissionsResponse] = await Promise.all([
        getRoles(),
        getPermissions()
      ]);
      setRoles(rolesResponse.data);
      setPermissions(permissionsResponse.data.length > 0 ? permissionsResponse.data : PERMISSIONS);
    } catch (error: any) {
      toast.error('Failed to load roles and permissions');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRole = () => {
    setEditingRole(null);
    setShowModal(true);
  };

  const handleEditRole = (role: Role) => {
    setEditingRole(role);
    setShowModal(true);
  };

  const handleDeleteRole = async (role: Role) => {
    if (role.isSystem) {
      toast.error('Cannot delete system roles');
      return;
    }

    if (window.confirm(`Are you sure you want to delete the role "${role.name}"?`)) {
      try {
        await deleteRole(role.id);
        toast.success('Role deleted successfully');
        fetchData();
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Failed to delete role');
      }
    }
  };

  const handleSubmit = async (values: CreateRoleData) => {
    try {
      setIsSubmitting(true);
      if (editingRole) {
        await updateRole(editingRole.id, values);
        toast.success('Role updated successfully');
      } else {
        await createRole(values);
        toast.success('Role created successfully');
      }
      setShowModal(false);
      fetchData();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to save role');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getPermissionsByResource = () => {
    const grouped: { [key: string]: Permission[] } = {};
    permissions.forEach(permission => {
      if (!grouped[permission.resource]) {
        grouped[permission.resource] = [];
      }
      grouped[permission.resource].push(permission);
    });
    return grouped;
  };

  const initialValues: CreateRoleData = {
    name: editingRole?.name || '',
    description: editingRole?.description || '',
    permissions: editingRole?.permissions.map(p => p.id) || []
  };

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  return (
    <ProtectedRoute requiredPermission="users.manage">
      <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Role Management</h1>
          <Button variant="primary" onClick={handleCreateRole}>
            <FaPlus className="me-2" /> Create Role
          </Button>
        </div>

        <Card>
          <Card.Header>
            <h5 className="mb-0">System Roles</h5>
          </Card.Header>
          <Card.Body>
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Role Name</th>
                  <th>Description</th>
                  <th>Type</th>
                  <th>Permissions</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {roles.map((role) => (
                  <tr key={role.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <FaShieldAlt className="me-2 text-primary" />
                        <strong>{role.name}</strong>
                      </div>
                    </td>
                    <td>{role.description}</td>
                    <td>
                      {role.isSystem ? (
                        <Badge bg="info">System</Badge>
                      ) : (
                        <Badge bg="secondary">Custom</Badge>
                      )}
                    </td>
                    <td>
                      <Badge bg="light" text="dark">
                        {role.permissions.length} permissions
                      </Badge>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => handleEditRole(role)}
                          disabled={role.isSystem}
                        >
                          <FaEdit />
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDeleteRole(role)}
                          disabled={role.isSystem}
                        >
                          <FaTrash />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>

        {/* Create/Edit Role Modal */}
        <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>
              {editingRole ? 'Edit Role' : 'Create New Role'}
            </Modal.Title>
          </Modal.Header>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            {({ handleSubmit, values, setFieldValue, touched, errors }) => (
              <Form onSubmit={handleSubmit}>
                <Modal.Body>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Role Name</Form.Label>
                        <Field
                          type="text"
                          name="name"
                          className={`form-control ${touched.name && errors.name ? 'is-invalid' : ''}`}
                          placeholder="Enter role name"
                        />
                        <ErrorMessage name="name" component="div" className="form-error" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Description</Form.Label>
                        <Field
                          type="text"
                          name="description"
                          className={`form-control ${touched.description && errors.description ? 'is-invalid' : ''}`}
                          placeholder="Enter role description"
                        />
                        <ErrorMessage name="description" component="div" className="form-error" />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label>Permissions</Form.Label>
                    {touched.permissions && errors.permissions && (
                      <Alert variant="danger" className="py-2">
                        {errors.permissions}
                      </Alert>
                    )}
                    
                    {Object.entries(getPermissionsByResource()).map(([resource, resourcePermissions]) => (
                      <Card key={resource} className="mb-3">
                        <Card.Header className="py-2">
                          <h6 className="mb-0 text-capitalize">{resource} Permissions</h6>
                        </Card.Header>
                        <Card.Body className="py-2">
                          <Row>
                            {resourcePermissions.map((permission) => (
                              <Col md={6} key={permission.id} className="mb-2">
                                <Form.Check
                                  type="checkbox"
                                  id={permission.id}
                                  label={permission.name}
                                  checked={values.permissions.includes(permission.id)}
                                  onChange={(e) => {
                                    const newPermissions = e.target.checked
                                      ? [...values.permissions, permission.id]
                                      : values.permissions.filter(p => p !== permission.id);
                                    setFieldValue('permissions', newPermissions);
                                  }}
                                />
                                <small className="text-muted d-block">
                                  {permission.description}
                                </small>
                              </Col>
                            ))}
                          </Row>
                        </Card.Body>
                      </Card>
                    ))}
                  </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                  <Button variant="secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? <LoadingSpinner size="sm" /> : (editingRole ? 'Update Role' : 'Create Role')}
                  </Button>
                </Modal.Footer>
              </Form>
            )}
          </Formik>
        </Modal>
      </div>
    </ProtectedRoute>
  );
};

export default RoleManagement;