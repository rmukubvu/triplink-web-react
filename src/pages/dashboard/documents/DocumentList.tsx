import React, { useState, useEffect } from 'react';
import { Card, Button, Form, InputGroup, Row, Col, Badge, Dropdown, Modal, Alert } from 'react-bootstrap';
import { FaPlus, FaSearch, FaFolder, FaFolderPlus, FaUpload, FaEye, FaDownload, FaEdit, FaTrash, FaEllipsisV, FaTags } from 'react-icons/fa';
import DocumentUpload from '../../../components/documents/DocumentUpload';
import { toast } from 'react-toastify';
import { 
  getDocuments, 
  getFolders, 
  downloadDocument, 
  deleteDocument,
  DocumentFilters,
  getFileIcon,
  formatFileSize,
  getAccessLevelColor
} from '../../../services/documentService';
import { Document, DocumentFolder } from '../../../types/document';
import { PaginatedResponse } from '../../../types';
import { ProtectedRoute } from '../../../contexts/PermissionContext';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const DocumentList: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [folders, setFolders] = useState<DocumentFolder[]>([]);
  const [currentFolder, setCurrentFolder] = useState<DocumentFolder | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [filters, setFilters] = useState<DocumentFilters>({});
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [showUploadModal, setShowUploadModal] = useState<boolean>(false);
  const [actionLoading, setActionLoading] = useState<{ [key: number]: boolean }>({});

  useEffect(() => {
    fetchData();
  }, [currentPage, filters, currentFolder, fetchData]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [documentsResponse, foldersResponse] = await Promise.all([
        getDocuments(currentPage, 20, { ...filters, folderId: currentFolder?.id }),
        getFolders(currentFolder?.id)
      ]);
      
      setDocuments(documentsResponse.data.items);
      setTotalPages(documentsResponse.data.totalPages);
      setTotalItems(documentsResponse.data.total);
      setFolders(foldersResponse.data);
    } catch (error: any) {
      toast.error('Failed to load documents');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchData();
  };

  const handleFilterChange = (key: keyof DocumentFilters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value || undefined
    }));
    setCurrentPage(1);
  };

  const handleFolderClick = (folder: DocumentFolder) => {
    setCurrentFolder(folder);
    setCurrentPage(1);
  };

  const handleBackToParent = () => {
    if (currentFolder?.parentId) {
      // Navigate to parent folder (would need to fetch parent folder data)
      setCurrentFolder(null); // Simplified for now
    } else {
      setCurrentFolder(null);
    }
    setCurrentPage(1);
  };

  const handleDownload = async (document: Document) => {
    try {
      setActionLoading({ ...actionLoading, [document.id]: true });
      await downloadDocument(document.id);
      toast.success('Download started');
    } catch (error: any) {
      toast.error('Failed to download document');
    } finally {
      setActionLoading({ ...actionLoading, [document.id]: false });
    }
  };

  const handleDelete = async (document: Document) => {
    if (window.confirm(`Are you sure you want to delete "${document.name}"?`)) {
      try {
        setActionLoading({ ...actionLoading, [document.id]: true });
        await deleteDocument(document.id);
        toast.success('Document deleted successfully');
        fetchData();
      } catch (error: any) {
        toast.error('Failed to delete document');
      } finally {
        setActionLoading({ ...actionLoading, [document.id]: false });
      }
    }
  };

  const getBreadcrumb = () => {
    if (!currentFolder) return 'Documents';
    return `Documents / ${currentFolder.name}`;
  };

  const getFileIconComponent = (fileType: string) => {
    const iconClass = getFileIcon(fileType);
    return <i className={`fas ${iconClass} me-2`} />;
  };

  if (loading && documents.length === 0) {
    return <LoadingSpinner fullPage />;
  }

  return (
    <ProtectedRoute requiredPermission="documents.read">
      <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="mb-0">Document Management</h1>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb mb-0">
                <li className="breadcrumb-item">
                  {currentFolder ? (
                    <Button variant="link" className="p-0" onClick={handleBackToParent}>
                      Documents
                    </Button>
                  ) : (
                    'Documents'
                  )}
                </li>
                {currentFolder && (
                  <li className="breadcrumb-item active">{currentFolder.name}</li>
                )}
              </ol>
            </nav>
          </div>
          <div className="d-flex gap-2">
            <Button variant="outline-primary" onClick={() => setShowUploadModal(true)}>
              <FaFolderPlus className="me-2" /> New Folder
            </Button>
            <Button variant="primary" onClick={() => setShowUploadModal(true)}>
              <FaUpload className="me-2" /> Upload Document
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-4">
          <Card.Body>
            <Form onSubmit={handleSearch}>
              <Row className="align-items-end">
                <Col md={4}>
                  <Form.Group>
                    <Form.Label>Search</Form.Label>
                    <InputGroup>
                      <Form.Control
                        type="text"
                        placeholder="Search documents..."
                        value={filters.search || ''}
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                      />
                      <Button variant="primary" type="submit">
                        <FaSearch />
                      </Button>
                    </InputGroup>
                  </Form.Group>
                </Col>
                <Col md={2}>
                  <Form.Group>
                    <Form.Label>File Type</Form.Label>
                    <Form.Select
                      value={filters.fileType || ''}
                      onChange={(e) => handleFilterChange('fileType', e.target.value)}
                    >
                      <option value="">All Types</option>
                      <option value="pdf">PDF</option>
                      <option value="image">Images</option>
                      <option value="document">Documents</option>
                      <option value="spreadsheet">Spreadsheets</option>
                      <option value="video">Videos</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={2}>
                  <Form.Group>
                    <Form.Label>Access Level</Form.Label>
                    <Form.Select
                      value={filters.accessLevel || ''}
                      onChange={(e) => handleFilterChange('accessLevel', e.target.value)}
                    >
                      <option value="">All Levels</option>
                      <option value="public">Public</option>
                      <option value="internal">Internal</option>
                      <option value="restricted">Restricted</option>
                      <option value="private">Private</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={2}>
                  <Form.Group>
                    <Form.Label>View Mode</Form.Label>
                    <div className="btn-group w-100">
                      <Button
                        variant={viewMode === 'list' ? 'primary' : 'outline-primary'}
                        onClick={() => setViewMode('list')}
                      >
                        List
                      </Button>
                      <Button
                        variant={viewMode === 'grid' ? 'primary' : 'outline-primary'}
                        onClick={() => setViewMode('grid')}
                      >
                        Grid
                      </Button>
                    </div>
                  </Form.Group>
                </Col>
                <Col md={2} className="text-end">
                  <span className="text-muted">
                    {totalItems} items
                  </span>
                </Col>
              </Row>
            </Form>
          </Card.Body>
        </Card>

        {/* Folders */}
        {folders.length > 0 && (
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">
                <FaFolder className="me-2" />
                Folders
              </h6>
            </Card.Header>
            <Card.Body>
              <Row>
                {folders.map((folder) => (
                  <Col md={3} key={folder.id} className="mb-3">
                    <Card 
                      className="h-100 cursor-pointer hover-shadow"
                      onClick={() => handleFolderClick(folder)}
                      style={{ cursor: 'pointer' }}
                    >
                      <Card.Body className="text-center">
                        <FaFolder size={32} className="text-primary mb-2" />
                        <h6 className="mb-1">{folder.name}</h6>
                        <small className="text-muted">
                          {folder.documentCount} documents
                        </small>
                        <div className="mt-2">
                          <Badge bg={getAccessLevelColor(folder.accessLevel)}>
                            {folder.accessLevel}
                          </Badge>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        )}

        {/* Documents */}
        <Card>
          <Card.Header>
            <h6 className="mb-0">Documents</h6>
          </Card.Header>
          <Card.Body>
            {viewMode === 'list' ? (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Type</th>
                      <th>Size</th>
                      <th>Access</th>
                      <th>Tags</th>
                      <th>Uploaded</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {documents.length > 0 ? (
                      documents.map((document) => (
                        <tr key={document.id}>
                          <td>
                            <div className="d-flex align-items-center">
                              {getFileIconComponent(document.fileType)}
                              <div>
                                <strong>{document.name}</strong>
                                {document.description && (
                                  <div className="text-muted small">
                                    {document.description}
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                          <td>
                            <Badge bg="light" text="dark">
                              {document.fileType.toUpperCase()}
                            </Badge>
                          </td>
                          <td>{formatFileSize(document.fileSize)}</td>
                          <td>
                            <Badge bg={getAccessLevelColor(document.accessLevel)}>
                              {document.accessLevel}
                            </Badge>
                          </td>
                          <td>
                            {document.tags.map((tag, index) => (
                              <Badge key={index} bg="secondary" className="me-1">
                                {tag}
                              </Badge>
                            ))}
                          </td>
                          <td>
                            <div>
                              <small>{new Date(document.createdAt).toLocaleDateString()}</small>
                              <div className="text-muted small">
                                by {document.uploaderName}
                              </div>
                            </div>
                          </td>
                          <td>
                            <Dropdown>
                              <Dropdown.Toggle variant="light" size="sm">
                                <FaEllipsisV />
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                <Dropdown.Item onClick={() => handleDownload(document)}>
                                  <FaDownload className="me-2" /> Download
                                </Dropdown.Item>
                                <Dropdown.Item>
                                  <FaEye className="me-2" /> View Details
                                </Dropdown.Item>
                                <Dropdown.Item>
                                  <FaEdit className="me-2" /> Edit
                                </Dropdown.Item>
                                <Dropdown.Divider />
                                <Dropdown.Item
                                  className="text-danger"
                                  onClick={() => handleDelete(document)}
                                >
                                  <FaTrash className="me-2" /> Delete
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
                              <p className="mb-2">No documents found</p>
                              <Button variant="primary" onClick={() => setShowUploadModal(true)}>
                                Upload your first document
                              </Button>
                            </div>
                          )}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            ) : (
              <Row>
                {documents.map((document) => (
                  <Col md={3} key={document.id} className="mb-4">
                    <Card className="h-100">
                      <Card.Body className="text-center">
                        {getFileIconComponent(document.fileType)}
                        <h6 className="mb-1">{document.name}</h6>
                        <small className="text-muted d-block mb-2">
                          {formatFileSize(document.fileSize)}
                        </small>
                        <Badge bg={getAccessLevelColor(document.accessLevel)} className="mb-2">
                          {document.accessLevel}
                        </Badge>
                        <div className="d-flex justify-content-center gap-1">
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => handleDownload(document)}
                            disabled={actionLoading[document.id]}
                          >
                            <FaDownload />
                          </Button>
                          <Button variant="outline-secondary" size="sm">
                            <FaEye />
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => handleDelete(document)}
                          >
                            <FaTrash />
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
          </Card.Body>
        </Card>

        {/* Upload Modal */}
        <DocumentUpload
          show={showUploadModal}
          onHide={() => setShowUploadModal(false)}
          currentFolder={currentFolder}
          onUploadComplete={fetchData}
          availableFolders={folders}
          availableTags={['contract', 'invoice', 'receipt', 'insurance', 'permit', 'maintenance']}
        />
      </div>
    </ProtectedRoute>
  );
};

export default DocumentList;