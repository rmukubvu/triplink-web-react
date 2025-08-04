import React, { useState, useCallback } from 'react';
import { Card, Form, Button, Alert, ProgressBar, Badge, Modal } from 'react-bootstrap';
import { useDropzone } from 'react-dropzone';
import { FaUpload, FaFile, FaTimes, FaCheck, FaExclamationTriangle } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { uploadDocument, DocumentUploadData } from '../../services/documentService';
import { DocumentFolder, DocumentAccessLevel } from '../../types/document';
import LoadingSpinner from '../ui/LoadingSpinner';

interface DocumentUploadProps {
  show: boolean;
  onHide: () => void;
  currentFolder?: DocumentFolder;
  onUploadComplete: () => void;
  availableFolders?: DocumentFolder[];
  availableTags?: string[];
}

interface UploadFile extends File {
  id: string;
  progress: number;
  status: 'pending' | 'uploading' | 'completed' | 'error';
  error?: string;
  preview?: string;
}

const DocumentUpload: React.FC<DocumentUploadProps> = ({
  show,
  onHide,
  currentFolder,
  onUploadComplete,
  availableFolders = [],
  availableTags = []
}) => {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState<boolean>(false);
  const [uploadSettings, setUploadSettings] = useState({
    folderId: currentFolder?.id,
    accessLevel: DocumentAccessLevel.INTERNAL,
    tags: [] as string[],
    autoProcess: true,
    notifyOnComplete: true
  });

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles: UploadFile[] = acceptedFiles.map(file => ({
      ...file,
      id: Math.random().toString(36).substr(2, 9),
      progress: 0,
      status: 'pending',
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined
    }));
    
    setFiles(prev => [...prev, ...newFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'text/plain': ['.txt'],
      'application/zip': ['.zip'],
      'application/x-rar-compressed': ['.rar']
    },
    maxSize: 50 * 1024 * 1024, // 50MB
    multiple: true
  });

  const removeFile = (fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const uploadFile = async (file: UploadFile): Promise<void> => {
    return new Promise((resolve, reject) => {
      // Update file status
      setFiles(prev => prev.map(f => 
        f.id === file.id ? { ...f, status: 'uploading' as const } : f
      ));

      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setFiles(prev => prev.map(f => {
          if (f.id === file.id && f.progress < 90) {
            return { ...f, progress: f.progress + Math.random() * 20 };
          }
          return f;
        }));
      }, 200);

      // Prepare upload data
      const uploadData: DocumentUploadData = {
        file,
        folderId: uploadSettings.folderId,
        accessLevel: uploadSettings.accessLevel,
        tags: uploadSettings.tags
      };

      // Perform actual upload
      uploadDocument(uploadData)
        .then(() => {
          clearInterval(progressInterval);
          setFiles(prev => prev.map(f => 
            f.id === file.id ? { ...f, status: 'completed' as const, progress: 100 } : f
          ));
          resolve();
        })
        .catch((error) => {
          clearInterval(progressInterval);
          setFiles(prev => prev.map(f => 
            f.id === file.id ? { 
              ...f, 
              status: 'error' as const, 
              error: error.response?.data?.message || 'Upload failed' 
            } : f
          ));
          reject(error);
        });
    });
  };

  const handleUploadAll = async () => {
    if (files.length === 0) return;

    setUploading(true);
    const pendingFiles = files.filter(f => f.status === 'pending');
    
    try {
      // Upload files sequentially to avoid overwhelming the server
      for (const file of pendingFiles) {
        await uploadFile(file);
      }
      
      toast.success(`Successfully uploaded ${pendingFiles.length} files`);
      onUploadComplete();
      
      // Reset after successful upload
      setTimeout(() => {
        setFiles([]);
        onHide();
      }, 2000);
    } catch (error) {
      toast.error('Some files failed to upload');
    } finally {
      setUploading(false);
    }
  };

  const handleTagAdd = (tag: string) => {
    if (!uploadSettings.tags.includes(tag)) {
      setUploadSettings(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
    }
  };

  const handleTagRemove = (tag: string) => {
    setUploadSettings(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }));
  };

  const getFileIcon = (file: UploadFile) => {
    if (file.type.startsWith('image/')) return '🖼️';
    if (file.type.includes('pdf')) return '📄';
    if (file.type.includes('word')) return '📝';
    if (file.type.includes('excel') || file.type.includes('sheet')) return '📊';
    if (file.type.includes('zip') || file.type.includes('rar')) return '🗜️';
    return '📁';
  };

  const getStatusIcon = (status: UploadFile['status']) => {
    switch (status) {
      case 'pending': return <FaFile className="text-muted" />;
      case 'uploading': return <LoadingSpinner size="sm" />;
      case 'completed': return <FaCheck className="text-success" />;
      case 'error': return <FaExclamationTriangle className="text-danger" />;
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Upload Documents</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/* Upload Settings */}
        <Card className="mb-4">
          <Card.Header>
            <h6 className="mb-0">Upload Settings</h6>
          </Card.Header>
          <Card.Body>
            <div className="row">
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Destination Folder</Form.Label>
                  <Form.Select
                    value={uploadSettings.folderId || ''}
                    onChange={(e) => setUploadSettings(prev => ({
                      ...prev,
                      folderId: e.target.value ? parseInt(e.target.value) : undefined
                    }))}
                  >
                    <option value="">Root Folder</option>
                    {availableFolders.map(folder => (
                      <option key={folder.id} value={folder.id}>
                        {folder.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </div>
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Access Level</Form.Label>
                  <Form.Select
                    value={uploadSettings.accessLevel}
                    onChange={(e) => setUploadSettings(prev => ({
                      ...prev,
                      accessLevel: e.target.value as DocumentAccessLevel
                    }))}
                  >
                    <option value={DocumentAccessLevel.PUBLIC}>Public</option>
                    <option value={DocumentAccessLevel.INTERNAL}>Internal</option>
                    <option value={DocumentAccessLevel.RESTRICTED}>Restricted</option>
                    <option value={DocumentAccessLevel.PRIVATE}>Private</option>
                  </Form.Select>
                </Form.Group>
              </div>
            </div>

            <Form.Group className="mb-3">
              <Form.Label>Tags</Form.Label>
              <div className="d-flex flex-wrap gap-2 mb-2">
                {uploadSettings.tags.map(tag => (
                  <Badge key={tag} bg="primary" className="d-flex align-items-center">
                    {tag}
                    <FaTimes 
                      className="ms-1 cursor-pointer" 
                      onClick={() => handleTagRemove(tag)}
                      style={{ cursor: 'pointer' }}
                    />
                  </Badge>
                ))}
              </div>
              <div className="d-flex flex-wrap gap-1">
                {availableTags.filter(tag => !uploadSettings.tags.includes(tag)).map(tag => (
                  <Badge 
                    key={tag} 
                    bg="outline-secondary" 
                    className="cursor-pointer"
                    onClick={() => handleTagAdd(tag)}
                    style={{ cursor: 'pointer' }}
                  >
                    + {tag}
                  </Badge>
                ))}
              </div>
            </Form.Group>

            <div className="row">
              <div className="col-md-6">
                <Form.Check
                  type="checkbox"
                  label="Auto-process documents (OCR, text extraction)"
                  checked={uploadSettings.autoProcess}
                  onChange={(e) => setUploadSettings(prev => ({
                    ...prev,
                    autoProcess: e.target.checked
                  }))}
                />
              </div>
              <div className="col-md-6">
                <Form.Check
                  type="checkbox"
                  label="Notify on upload completion"
                  checked={uploadSettings.notifyOnComplete}
                  onChange={(e) => setUploadSettings(prev => ({
                    ...prev,
                    notifyOnComplete: e.target.checked
                  }))}
                />
              </div>
            </div>
          </Card.Body>
        </Card>

        {/* Drag and Drop Area */}
        <Card className="mb-4">
          <Card.Body>
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded p-4 text-center cursor-pointer ${
                isDragActive ? 'border-primary bg-light' : 'border-secondary'
              }`}
              style={{ cursor: 'pointer' }}
            >
              <input {...getInputProps()} />
              <FaUpload size={48} className="text-muted mb-3" />
              {isDragActive ? (
                <p className="mb-0">Drop the files here...</p>
              ) : (
                <div>
                  <p className="mb-2">Drag & drop files here, or click to select files</p>
                  <small className="text-muted">
                    Supported formats: PDF, Images, Word, Excel, Text, Archives (Max 50MB per file)
                  </small>
                </div>
              )}
            </div>
          </Card.Body>
        </Card>

        {/* File List */}
        {files.length > 0 && (
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h6 className="mb-0">Files to Upload ({files.length})</h6>
              <Button
                variant="danger"
                size="sm"
                onClick={() => setFiles([])}
                disabled={uploading}
              >
                Clear All
              </Button>
            </Card.Header>
            <Card.Body style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {files.map(file => (
                <div key={file.id} className="d-flex align-items-center border-bottom py-2">
                  <div className="me-3" style={{ fontSize: '24px' }}>
                    {getFileIcon(file)}
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <strong>{file.name}</strong>
                        <div className="text-muted small">
                          {formatFileSize(file.size)}
                        </div>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        {getStatusIcon(file.status)}
                        {file.status !== 'completed' && file.status !== 'error' && (
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => removeFile(file.id)}
                            disabled={uploading}
                          >
                            <FaTimes />
                          </Button>
                        )}
                      </div>
                    </div>
                    
                    {file.status === 'uploading' && (
                      <ProgressBar 
                        now={file.progress} 
                        className="mt-2"
                        style={{ height: '6px' }}
                      />
                    )}
                    
                    {file.status === 'error' && (
                      <Alert variant="danger" className="mt-2 py-1 mb-0">
                        <small>{file.error}</small>
                      </Alert>
                    )}
                  </div>
                </div>
              ))}
            </Card.Body>
          </Card>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide} disabled={uploading}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleUploadAll}
          disabled={files.length === 0 || uploading || files.every(f => f.status === 'completed')}
        >
          {uploading ? (
            <>
              <LoadingSpinner size="sm" className="me-2" />
              Uploading...
            </>
          ) : (
            <>
              <FaUpload className="me-2" />
              Upload {files.filter(f => f.status === 'pending').length} Files
            </>
          )}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default DocumentUpload;