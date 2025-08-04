import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Form, InputGroup, Pagination, Badge, Dropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaPlus, FaSearch, FaEdit, FaEye, FaTrash, FaToggleOn, FaToggleOff, FaKey, FaEllipsisV } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { 
  getUsers, 
  deleteUser, 
  toggleUserStatus, 
  resetUserPassword,
  getRoles 
} from '../../../services/userService';
import { UserWithRole, UserFilters, UserRole, PaginatedResponse } from '../../../types';
import { DEFAULT_PAGE_SIZE } from '../../../config';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const UserList: React.FC = () => {
  const [users, setUsers] = useState<UserWithRole[]>([]);
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [actionLoading, setActionLoading] = useState<{ [key: number]: boolean }>({});
  
  // Filters
  const [filters, setFilters] = useState<UserFilters>({
    search: '',
    role: '',
    status: 'all',
    company: ''
  });

  useEffect(() => {
    fetchUsers();
    fetchRoles();
  }, [currentPage, filters]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response: PaginatedResponse<UserWithRole> = await getUsers(currentPage, DEFAULT_PAGE_SIZE, filters);
      setUsers(response.data.items);
      setTotalPages(response.data.totalPages);
      setTotalItems(response.data.total);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load users');
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const fetchRoles = async () => {
    try {
      const response = await getRoles();
      setRoles(response.data);
    } catch (err: any) {
      console.error('Failed to load roles:', err);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchUsers();
  };

  const handleFilterChange = (key: keyof UserFilters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleToggleUserStatus = async (id: number, currentStatus: boolean) => {
    try {
      setActionLoading({ ...actionLoading, [id]: true });
      await toggleUserStatus(id, !currentStatus);
      toast.success(`User ${!currentStatus ? 'activated' : 'deactivated'} successfully`);
      fetchUsers();
    } catch (err: any) {
      toast.error(err.message || 'Failed to update user status');
    } finally {
      setActionLoading({ ...actionLoading, [id]: false });
    }
  };

  const handleResetPassword = async (id: number, userName: string) => {
    if (window.confirm(`Are you sure you want to reset password for ${userName}?`)) {
      try {
        setActionLoading({ ...actionLoading, [id]: true });
        const response = await resetUserPassword(id);
        toast.success(`Password reset successfully. Temporary password: ${response.data.temporaryPassword}`);
      } catch (err: any) {
        toast.error(err.message || 'Failed to reset password');
      } finally {
        setActionLoading({ ...actionLoading, [id]: false });
      }
    }
  };

  const handleDeleteUser = async (id: number, userName: string) => {
    if (window.confirm(`Are you sure you want to delete user ${userName}?`)) {
      try {
        setActionLoading({ ...actionLoading, [id]: true });
        await deleteUser(id);
        toast.success('User deleted successfully');
        fetchUsers();
      } catch (err: any) {
        toast.error(err.message || 'Failed to delete user');
      } finally {
        setActionLoading({ ...actionLoading, [id]: false });
      }
    }
  };

  const getStatusBadge = (isActive: boolean) => {
    return isActive ? (
      <Badge bg="success">Active</Badge>
    ) : (
      <Badge bg="danger">Inactive</Badge>
    );
  };

  const getRoleBadges = (userRoles: UserRole[]) => {
    return userRoles.map(role => (
      <Badge key={role.id} bg="primary" className="me-1">
        {role.name}
      </Badge>
    ));
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const items = [];
    const maxPagesToShow = 5;
    const startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    items.push(
      <Pagination.Prev
        key="prev"
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
      />
    );

    for (let page = startPage; page <= endPage; page++) {
      items.push(
        <Pagination.Item
          key={page}
          active={page === currentPage}
          onClick={() => setCurrentPage(page)}
        >
          {page}
        </Pagination.Item>
      );
    }

    items.push(
      <Pagination.Next
        key="next"
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPages}
      />
    );

    return <Pagination>{items}</Pagination>;
  };

  if (loading && users.length === 0) {
    return <LoadingSpinner fullPage />;
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">User Management</h1>
        <Link to="/dashboard/users/add" className="btn btn-primary">
          <FaPlus className="me-2" /> Add User
        </Link>
      </div>

      {/* Filters */}
      <Card className="mb-4">
        <Card.Body>
          <Form onSubmit={handleSearch}>
            <Row className="align-items-end">
              <Col md={3}>
                <Form.Label>Search</Form.Label>
                <InputGroup>
                  <Form.Control
                    type="text"
                    placeholder="Search users..."
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                  />
                  <Button variant="primary" type="submit">
                    <FaSearch />
                  </Button>
                </InputGroup>
              </Col>
              <Col md={2}>
                <Form.Label>Role</Form.Label>
                <Form.Select
                  value={filters.role}
                  onChange={(e) => handleFilterChange('role', e.target.value)}
                >
                  <option value="">All Roles</option>
                  {roles.map(role => (
                    <option key={role.id} value={role.name}>{role.name}</option>
                  ))}
                </Form.Select>
              </Col>
              <Col md={2}>
                <Form.Label>Status</Form.Label>
                <Form.Select
                  value={filters.status}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </Form.Select>
              </Col>
              <Col md={2}>
                <Form.Label>Company</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Company name"
                  value={filters.company}
                  onChange={(e) => handleFilterChange('company', e.target.value)}
                />
              </Col>
              <Col md={3} className="text-end">
                <span className="text-muted">
                  Showing {users.length} of {totalItems} users
                </span>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {/* Users Table */}
      <Card>
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Company</th>
                <th>Roles</th>
                <th>Status</th>
                <th>Last Login</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div>
                        <strong>{user.firstName} {user.lastName}</strong>
                        <br />
                        <small className="text-muted">{user.phone}</small>
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>{user.company}</td>
                    <td>{getRoleBadges(user.roles)}</td>
                    <td>{getStatusBadge(user.isActive)}</td>
                    <td>
                      {user.lastLogin ? (
                        <small>{new Date(user.lastLogin).toLocaleDateString()}</small>
                      ) : (
                        <small className="text-muted">Never</small>
                      )}
                    </td>
                    <td>
                      <Dropdown>
                        <Dropdown.Toggle variant="outline-secondary" size="sm">
                          <FaEllipsisV />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item as={Link} to={`/dashboard/users/${user.id}`}>
                            <FaEye className="me-2" /> View Details
                          </Dropdown.Item>
                          <Dropdown.Item as={Link} to={`/dashboard/users/${user.id}/edit`}>
                            <FaEdit className="me-2" /> Edit User
                          </Dropdown.Item>
                          <Dropdown.Divider />
                          <Dropdown.Item
                            onClick={() => handleToggleUserStatus(user.id, user.isActive)}
                            disabled={actionLoading[user.id]}
                          >
                            {user.isActive ? (
                              <><FaToggleOff className="me-2" /> Deactivate</>
                            ) : (
                              <><FaToggleOn className="me-2" /> Activate</>
                            )}
                          </Dropdown.Item>
                          <Dropdown.Item
                            onClick={() => handleResetPassword(user.id, `${user.firstName} ${user.lastName}`)}
                            disabled={actionLoading[user.id]}
                          >
                            <FaKey className="me-2" /> Reset Password
                          </Dropdown.Item>
                          <Dropdown.Divider />
                          <Dropdown.Item
                            className="text-danger"
                            onClick={() => handleDeleteUser(user.id, `${user.firstName} ${user.lastName}`)}
                            disabled={actionLoading[user.id]}
                          >
                            <FaTrash className="me-2" /> Delete User
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-4">
                    {loading ? (
                      <LoadingSpinner />
                    ) : (
                      <div>
                        <p className="mb-2">No users found</p>
                        <Link to="/dashboard/users/add" className="btn btn-primary btn-sm">
                          Add your first user
                        </Link>
                      </div>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="d-flex justify-content-center mt-4">{renderPagination()}</div>
    </div>
  );
};

export default UserList;