export interface Document {
  id: number;
  name: string;
  originalName: string;
  description?: string;
  fileType: string;
  fileSize: number;
  mimeType: string;
  url: string;
  thumbnailUrl?: string;
  folderId?: number;
  tags: string[];
  version: number;
  isLatestVersion: boolean;
  parentDocumentId?: number;
  uploadedBy: number;
  uploaderName: string;
  accessLevel: DocumentAccessLevel;
  downloadCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentFolder {
  id: number;
  name: string;
  description?: string;
  parentId?: number;
  path: string;
  level: number;
  documentCount: number;
  subfolderCount: number;
  accessLevel: DocumentAccessLevel;
  createdBy: number;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentVersion {
  id: number;
  documentId: number;
  version: number;
  name: string;
  fileSize: number;
  url: string;
  uploadedBy: number;
  uploaderName: string;
  changeLog?: string;
  createdAt: string;
}

export interface DocumentTag {
  id: number;
  name: string;
  color: string;
  description?: string;
  documentCount: number;
  createdAt: string;
}

export enum DocumentAccessLevel {
  PUBLIC = 'public',
  INTERNAL = 'internal',
  RESTRICTED = 'restricted',
  PRIVATE = 'private'
}

export enum DocumentType {
  PDF = 'pdf',
  IMAGE = 'image',
  DOCUMENT = 'document',
  SPREADSHEET = 'spreadsheet',
  PRESENTATION = 'presentation',
  VIDEO = 'video',
  AUDIO = 'audio',
  ARCHIVE = 'archive',
  OTHER = 'other'
}

export interface DocumentFilters {
  folderId?: number;
  tags?: string[];
  fileType?: string;
  accessLevel?: DocumentAccessLevel;
  uploadedBy?: number;
  search?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface DocumentUploadData {
  file: File;
  name?: string;
  description?: string;
  folderId?: number;
  tags?: string[];
  accessLevel?: DocumentAccessLevel;
}

export interface CreateFolderData {
  name: string;
  description?: string;
  parentId?: number;
  accessLevel?: DocumentAccessLevel;
}

export interface UpdateDocumentData {
  name?: string;
  description?: string;
  folderId?: number;
  tags?: string[];
  accessLevel?: DocumentAccessLevel;
}

export interface DocumentStats {
  totalDocuments: number;
  totalSize: number;
  totalFolders: number;
  documentsByType: { type: string; count: number }[];
  recentUploads: number;
  popularDocuments: { id: number; name: string; downloads: number }[];
}