import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Form, InputGroup, Pagination, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaPlus, FaSearch, FaEdit, FaEye, FaTrash } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { getVehicles, deleteVehicle } from '../../../services/vehicleService';
import { Vehicle, PaginatedResponse } from '../../../types';
import { DEFAULT_PAGE_SIZE } from '../../../config';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const VehicleList: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [deleteLoading, setDeleteLoading] = useState<{ [key: number]: boolean }>({});

  useEffect(() => {
    fetchVehicles();
  }, [currentPage]);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const response: PaginatedResponse<Vehicle> = await getVehicles(currentPage, DEFAULT_PAGE_SIZE);
      setVehicles(response.data.items);
      setTotalPages(response.data.totalPages);
      setTotalItems(response.data.total);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load vehicles');
      toast.error('Failed to load vehicles');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchVehicles();
  };

  const handleDeleteVehicle = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      try {
        setDeleteLoading({ ...deleteLoading, [id]: true });
        await deleteVehicle(id);
        toast.success('Vehicle deleted successfully');
        fetchVehicles();
      } catch (err: any) {
        toast.error(err.message || 'Failed to delete vehicle');
      } finally {
        setDeleteLoading({ ...deleteLoading, [id]: false });
      }
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge bg="success">Active</Badge>;
      case 'maintenance':
        return <Badge bg="warning">Maintenance</Badge>;
      case 'inactive':
        return <Badge bg="danger">Inactive</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const items = [];
    const maxPagesToShow = 5;
    const startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    // Previous button
    items.push(
      <Pagination.Prev
        key="prev"
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
      />
    );

    // First page
    if (startPage > 1) {
      items.push(
        <Pagination.Item key={1} onClick={() => setCurrentPage(1)}>
          1
        </Pagination.Item>
      );
      if (startPage > 2) {
        items.push(<Pagination.Ellipsis key="ellipsis-start" />);
      }
    }

    // Page numbers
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

    // Last page
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        items.push(<Pagination.Ellipsis key="ellipsis-end" />);
      }
      items.push(
        <Pagination.Item key={totalPages} onClick={() => setCurrentPage(totalPages)}>
          {totalPages}
        </Pagination.Item>
      );
    }

    // Next button
    items.push(
      <Pagination.Next
        key="next"
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPages}
      />
    );

    return <Pagination>{items}</Pagination>;
  };

  if (loading && vehicles.length === 0) {
    return <LoadingSpinner fullPage />;
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Vehicles</h1>
        <Link to="/dashboard/vehicles/add" className="btn btn-primary">
          <FaPlus className="me-2" /> Add Vehicle
        </Link>
      </div>

      <Card className="mb-4">
        <Card.Body>
          <Form onSubmit={handleSearch}>
            <Row className="align-items-center">
              <Col md={6} lg={4}>
                <InputGroup>
                  <Form.Control
                    type="text"
                    placeholder="Search vehicles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Button variant="primary" type="submit">
                    <FaSearch />
                  </Button>
                </InputGroup>
              </Col>
              <Col md={6} lg={8} className="text-md-end mt-3 mt-md-0">
                <span className="text-muted">
                  Showing {vehicles.length} of {totalItems} vehicles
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

      <div className="table-responsive">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>ID</th>
              <th>Type</th>
              <th>Make & Model</th>
              <th>License Plate</th>
              <th>Year</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.length > 0 ? (
              vehicles.map((vehicle) => (
                <tr key={vehicle.id}>
                  <td>{vehicle.id}</td>
                  <td>{vehicle.type}</td>
                  <td>{vehicle.make} {vehicle.model}</td>
                  <td>{vehicle.licensePlate}</td>
                  <td>{vehicle.year}</td>
                  <td>{getStatusBadge(vehicle.status)}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <Link to={`/dashboard/vehicles/${vehicle.id}`} className="btn btn-sm btn-info">
                        <FaEye />
                      </Link>
                      <Link to={`/dashboard/vehicles/${vehicle.id}/edit`} className="btn btn-sm btn-primary">
                        <FaEdit />
                      </Link>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDeleteVehicle(vehicle.id)}
                        disabled={deleteLoading[vehicle.id]}
                      >
                        {deleteLoading[vehicle.id] ? (
                          <LoadingSpinner size="sm" />
                        ) : (
                          <FaTrash />
                        )}
                      </Button>
                    </div>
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
                      <p className="mb-2">No vehicles found</p>
                      <Link to="/dashboard/vehicles/add" className="btn btn-primary btn-sm">
                        Add your first vehicle
                      </Link>
                    </div>
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-center mt-4">{renderPagination()}</div>
    </div>
  );
};

export default VehicleList;