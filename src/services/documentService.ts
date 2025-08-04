import axios from 'axios';
import { 
  Document, 
  DocumentFolder, 
  DocumentVersion, 
  DocumentTag, 
  DocumentFilters,
  DocumentUploadData,
  CreateFolderData,
  UpdateDocumentData,
  DocumentStats
} from '../types/document';
import { ApiResponse, PaginatedResponse } from '../types';
import { API_URL } from '../config';

// Document management
export const getDocuments = async (
  page: number = 1,
  limit: number = 20,
  filters?: DocumentFilters
): Promise<PaginatedResponse<Document>> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...filters
    });
    const response = await axios.get(`${API_URL}/api/documents?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getDocumentById = async (id: number): Promise<ApiResponse<Document>> => {
  try {
    const response = await axios.get(`${API_URL}/api/documents/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const uploadDocument = async (uploadData: DocumentUploadData): Promise<ApiResponse<Document>> => {
  try {
    const formData = new FormData();
    formData.append('file', uploadData.file);
    
    if (uploadData.name) formData.append('name', uploadData.name);
    if (uploadData.description) formData.append('description', uploadData.description);
    if (uploadData.folderId) formData.append('folderId', uploadData.folderId.toString());
    if (uploadData.accessLevel) formData.append('accessLevel', uploadData.accessLevel);
    if (uploadData.tags) formData.append('tags', JSON.stringify(uploadData.tags));

    const response = await axios.post(`${API_URL}/api/documents/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateDocument = async (id: number, updateData: UpdateDocumentData): Promise<ApiResponse<Document>> => {
  try {
    const response = await axios.put(`${API_URL}/api/documents/${id}`, updateData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteDocument = async (id: number): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/documents/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const downloadDocument = async (id: number): Promise<void> => {
  try {
    const response = await axios.get(`${API_URL}/api/documents/${id}/download`, {
      responseType: 'blob',
    });
    
    // Create blob link to download
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    
    // Get filename from response headers
    const contentDisposition = response.headers['content-disposition'];
    let filename = 'download';
    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="(.+)"/);
      if (filenameMatch) {
        filename = filenameMatch[1];
      }
    }
    
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    throw error;
  }
};

// Folder management
export const getFolders = async (parentId?: number): Promise<ApiResponse<DocumentFolder[]>> => {
  try {
    const params = parentId ? `?parentId=${parentId}` : '';
    const response = await axios.get(`${API_URL}/api/documents/folders${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getFolderById = async (id: number): Promise<ApiResponse<DocumentFolder>> => {
  try {
    const response = await axios.get(`${API_URL}/api/documents/folders/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createFolder = async (folderData: CreateFolderData): Promise<ApiResponse<DocumentFolder>> => {
  try {
    const response = await axios.post(`${API_URL}/api/documents/folders`, folderData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateFolder = async (id: number, folderData: Partial<CreateFolderData>): Promise<ApiResponse<DocumentFolder>> => {
  try {
    const response = await axios.put(`${API_URL}/api/documents/folders/${id}`, folderData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteFolder = async (id: number): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/documents/folders/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Version management
export const getDocumentVersions = async (documentId: number): Promise<ApiResponse<DocumentVersion[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/documents/${documentId}/versions`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const uploadNewVersion = async (documentId: number, file: File, changeLog?: string): Promise<ApiResponse<DocumentVersion>> => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    if (changeLog) formData.append('changeLog', changeLog);

    const response = await axios.post(`${API_URL}/api/documents/${documentId}/versions`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const restoreVersion = async (documentId: number, versionId: number): Promise<ApiResponse<Document>> => {
  try {
    const response = await axios.post(`${API_URL}/api/documents/${documentId}/versions/${versionId}/restore`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Tag management
export const getTags = async (): Promise<ApiResponse<DocumentTag[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/documents/tags`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createTag = async (tagData: { name: string; color: string; description?: string }): Promise<ApiResponse<DocumentTag>> => {
  try {
    const response = await axios.post(`${API_URL}/api/documents/tags`, tagData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateTag = async (id: number, tagData: Partial<{ name: string; color: string; description: string }>): Promise<ApiResponse<DocumentTag>> => {
  try {
    const response = await axios.put(`${API_URL}/api/documents/tags/${id}`, tagData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteTag = async (id: number): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/documents/tags/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Search
export const searchDocuments = async (query: string, filters?: DocumentFilters): Promise<ApiResponse<Document[]>> => {
  try {
    const params = new URLSearchParams({
      q: query,
      ...filters
    });
    const response = await axios.get(`${API_URL}/api/documents/search?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Statistics
export const getDocumentStats = async (): Promise<ApiResponse<DocumentStats>> => {
  try {
    const response = await axios.get(`${API_URL}/api/documents/stats`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Utility functions
export const getFileIcon = (fileType: string): string => {
  const type = fileType.toLowerCase();
  if (type.includes('pdf')) return 'fa-file-pdf';
  if (type.includes('image')) return 'fa-file-image';
  if (type.includes('video')) return 'fa-file-video';
  if (type.includes('audio')) return 'fa-file-audio';
  if (type.includes('word') || type.includes('doc')) return 'fa-file-word';
  if (type.includes('excel') || type.includes('sheet')) return 'fa-file-excel';
  if (type.includes('powerpoint') || type.includes('presentation')) return 'fa-file-powerpoint';
  if (type.includes('zip') || type.includes('rar') || type.includes('archive')) return 'fa-file-archive';
  return 'fa-file';
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const getAccessLevelColor = (accessLevel: string): string => {
  switch (accessLevel) {
    case 'public': return 'success';
    case 'internal': return 'info';
    case 'restricted': return 'warning';
    case 'private': return 'danger';
    default: return 'secondary';
  }
};