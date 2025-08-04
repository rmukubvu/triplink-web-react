import React, { useState, useEffect } from 'react';
import {
  Database,
  Download,
  Upload,
  RefreshCw,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Play,
  Pause,
  Settings,
  Calendar,
  HardDrive,
  Shield,
  FileText,
  Archive,
  Trash2,
  Eye,
  Copy,
  Search,
  Filter,
  Plus,
  Edit3
} from 'lucide-react';

interface BackupJob {
  id: string;
  name: string;
  description: string;
  type: 'full' | 'incremental' | 'differential';
  status: 'scheduled' | 'running' | 'completed' | 'failed' | 'paused';
  schedule: {
    frequency: 'manual' | 'daily' | 'weekly' | 'monthly';
    time: string;
    dayOfWeek?: number;
    dayOfMonth?: number;
  };
  targets: string[];
  lastRun: string | null;
  nextRun: string | null;
  duration: number | null;
  size: number | null;
  createdAt: string;
  createdBy: string;
  isEnabled: boolean;
  retentionDays: number;
  compression: boolean;
  encryption: boolean;
}

interface BackupFile {
  id: string;
  jobId: string;
  name: string;
  type: 'full' | 'incremental' | 'differential';
  size: number;
  createdAt: string;
  expiresAt: string;
  status: 'available' | 'expired' | 'corrupted';
  checksum: string;
  location: string;
  compressed: boolean;
  encrypted: boolean;
}

interface RestoreOperation {
  id: string;
  backupFileId: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  startTime: string;
  endTime: string | null;
  progress: number;
  targetLocation: string;
  restoreOptions: {
    overwriteExisting: boolean;
    restorePermissions: boolean;
    restoreOwnership: boolean;
  };
  createdBy: string;
  logs: string[];
}

const BackupRestore: React.FC = () => {
  const [backupJobs, setBackupJobs] = useState<BackupJob[]>([]);
  const [backupFiles, setBackupFiles] = useState<BackupFile[]>([]);
  const [restoreOperations, setRestoreOperations] = useState<RestoreOperation[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'jobs' | 'files' | 'restore' | 'settings'>('jobs');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [showCreateJobModal, setShowCreateJobModal] = useState(false);
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState<BackupJob | null>(null);
  const [selectedFile, setSelectedFile] = useState<BackupFile | null>(null);

  const [newJob, setNewJob] = useState({
    name: '',
    description: '',
    type: 'full' as BackupJob['type'],
    targets: [] as string[],
    schedule: {
      frequency: 'manual' as BackupJob['schedule']['frequency'],
      time: '02:00',
      dayOfWeek: 0,
      dayOfMonth: 1
    },
    retentionDays: 30,
    compression: true,
    encryption: false
  });

  const [restoreOptions, setRestoreOptions] = useState({
    targetLocation: '',
    overwriteExisting: false,
    restorePermissions: true,
    restoreOwnership: true
  });

  const availableTargets = [
    'database',
    'user_data',
    'configuration',
    'logs',
    'uploads',
    'analytics_data',
    'integration_data'
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadBackupJobs(),
        loadBackupFiles(),
        loadRestoreOperations()
      ]);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadBackupJobs = async () => {
    // Mock data - replace with actual API call
    const mockJobs: BackupJob[] = [
      {
        id: '1',
        name: 'Daily Full Backup',
        description: 'Complete system backup including database and user data',
        type: 'full',
        status: 'completed',
        schedule: {
          frequency: 'daily',
          time: '02:00'
        },
        targets: ['database', 'user_data', 'configuration'],
        lastRun: '2024-03-15T02:00:00Z',
        nextRun: '2024-03-16T02:00:00Z',
        duration: 3600000, // 1 hour
        size: 2048576000, // 2GB
        createdAt: '2024-01-01T00:00:00Z',
        createdBy: 'admin',
        isEnabled: true,
        retentionDays: 30,
        compression: true,
        encryption: true
      },
      {
        id: '2',
        name: 'Incremental Database Backup',
        description: 'Incremental backup of database changes',
        type: 'incremental',
        status: 'scheduled',
        schedule: {
          frequency: 'daily',
          time: '14:00'
        },
        targets: ['database'],
        lastRun: '2024-03-14T14:00:00Z',
        nextRun: '2024-03-15T14:00:00Z',
        duration: 300000, // 5 minutes
        size: 104857600, // 100MB
        createdAt: '2024-01-15T00:00:00Z',
        createdBy: 'admin',
        isEnabled: true,
        retentionDays: 7,
        compression: true,
        encryption: false
      },
      {
        id: '3',
        name: 'Weekly Configuration Backup',
        description: 'Weekly backup of system configuration and settings',
        type: 'full',
        status: 'completed',
        schedule: {
          frequency: 'weekly',
          time: '01:00',
          dayOfWeek: 0 // Sunday
        },
        targets: ['configuration', 'logs'],
        lastRun: '2024-03-10T01:00:00Z',
        nextRun: '2024-03-17T01:00:00Z',
        duration: 600000, // 10 minutes
        size: 52428800, // 50MB
        createdAt: '2024-02-01T00:00:00Z',
        createdBy: 'admin',
        isEnabled: true,
        retentionDays: 90,
        compression: true,
        encryption: true
      },
      {
        id: '4',
        name: 'Manual Analytics Backup',
        description: 'Manual backup for analytics data before major updates',
        type: 'full',
        status: 'failed',
        schedule: {
          frequency: 'manual',
          time: '00:00'
        },
        targets: ['analytics_data'],
        lastRun: '2024-03-12T10:30:00Z',
        nextRun: null,
        duration: 1800000, // 30 minutes
        size: null,
        createdAt: '2024-03-01T00:00:00Z',
        createdBy: 'analyst',
        isEnabled: true,
        retentionDays: 60,
        compression: false,
        encryption: false
      }
    ];

    setBackupJobs(mockJobs);
  };

  const loadBackupFiles = async () => {
    // Mock data - replace with actual API call
    const mockFiles: BackupFile[] = [
      {
        id: '1',
        jobId: '1',
        name: 'daily_full_backup_2024-03-15.tar.gz',
        type: 'full',
        size: 2048576000,
        createdAt: '2024-03-15T02:00:00Z',
        expiresAt: '2024-04-14T02:00:00Z',
        status: 'available',
        checksum: 'sha256:abc123def456...',
        location: '/backups/daily/2024-03-15/',
        compressed: true,
        encrypted: true
      },
      {
        id: '2',
        jobId: '2',
        name: 'incremental_db_backup_2024-03-14.sql.gz',
        type: 'incremental',
        size: 104857600,
        createdAt: '2024-03-14T14:00:00Z',
        expiresAt: '2024-03-21T14:00:00Z',
        status: 'available',
        checksum: 'sha256:def456ghi789...',
        location: '/backups/incremental/2024-03-14/',
        compressed: true,
        encrypted: false
      },
      {
        id: '3',
        jobId: '3',
        name: 'weekly_config_backup_2024-03-10.tar.gz',
        type: 'full',
        size: 52428800,
        createdAt: '2024-03-10T01:00:00Z',
        expiresAt: '2024-06-08T01:00:00Z',
        status: 'available',
        checksum: 'sha256:ghi789jkl012...',
        location: '/backups/weekly/2024-03-10/',
        compressed: true,
        encrypted: true
      },
      {
        id: '4',
        jobId: '1',
        name: 'daily_full_backup_2024-02-15.tar.gz',
        type: 'full',
        size: 1932735286,
        createdAt: '2024-02-15T02:00:00Z',
        expiresAt: '2024-03-16T02:00:00Z',
        status: 'expired',
        checksum: 'sha256:jkl012mno345...',
        location: '/backups/daily/2024-02-15/',
        compressed: true,
        encrypted: true
      }
    ];

    setBackupFiles(mockFiles);
  };

  const loadRestoreOperations = async () => {
    // Mock data - replace with actual API call
    const mockOperations: RestoreOperation[] = [
      {
        id: '1',
        backupFileId: '1',
        status: 'completed',
        startTime: '2024-03-15T10:00:00Z',
        endTime: '2024-03-15T10:45:00Z',
        progress: 100,
        targetLocation: '/restore/temp/2024-03-15/',
        restoreOptions: {
          overwriteExisting: false,
          restorePermissions: true,
          restoreOwnership: true
        },
        createdBy: 'admin',
        logs: [
          'Starting restore operation...',
          'Extracting backup file...',
          'Validating file integrity...',
          'Restoring database...',
          'Restoring user data...',
          'Restore completed successfully'
        ]
      },
      {
        id: '2',
        backupFileId: '2',
        status: 'running',
        startTime: '2024-03-15T15:30:00Z',
        endTime: null,
        progress: 65,
        targetLocation: '/restore/temp/2024-03-15-inc/',
        restoreOptions: {
          overwriteExisting: true,
          restorePermissions: false,
          restoreOwnership: false
        },
        createdBy: 'admin',
        logs: [
          'Starting restore operation...',
          'Extracting backup file...',
          'Validating file integrity...',
          'Restoring database changes...'
        ]
      }
    ];

    setRestoreOperations(mockOperations);
  };

  const createBackupJob = async () => {
    if (!newJob.name.trim() || newJob.targets.length === 0) {
      alert('Job name and at least one target are required');
      return;
    }

    try {
      setLoading(true);
      const job: BackupJob = {
        id: Date.now().toString(),
        name: newJob.name,
        description: newJob.description,
        type: newJob.type,
        status: 'scheduled',
        schedule: newJob.schedule,
        targets: newJob.targets,
        lastRun: null,
        nextRun: newJob.schedule.frequency !== 'manual' ? calculateNextRun() : null,
        duration: null,
        size: null,
        createdAt: new Date().toISOString(),
        createdBy: 'current-user',
        isEnabled: true,
        retentionDays: newJob.retentionDays,
        compression: newJob.compression,
        encryption: newJob.encryption
      };

      setBackupJobs(prev => [job, ...prev]);
      setShowCreateJobModal(false);
      resetNewJob();
    } catch (error) {
      console.error('Failed to create backup job:', error);
      alert('Failed to create backup job');
    } finally {
      setLoading(false);
    }
  };

  const calculateNextRun = (): string => {
    const now = new Date();
    const nextRun = new Date();
    
    switch (newJob.schedule.frequency) {
      case 'daily':
        nextRun.setDate(now.getDate() + 1);
        break;
      case 'weekly':
        const daysUntilNext = (newJob.schedule.dayOfWeek! - now.getDay() + 7) % 7;
        nextRun.setDate(now.getDate() + (daysUntilNext || 7));
        break;
      case 'monthly':
        nextRun.setMonth(now.getMonth() + 1);
        nextRun.setDate(newJob.schedule.dayOfMonth!);
        break;
    }
    
    const [hours, minutes] = newJob.schedule.time.split(':').map(Number);
    nextRun.setHours(hours, minutes, 0, 0);
    
    return nextRun.toISOString();
  };

  const resetNewJob = () => {
    setNewJob({
      name: '',
      description: '',
      type: 'full',
      targets: [],
      schedule: {
        frequency: 'manual',
        time: '02:00',
        dayOfWeek: 0,
        dayOfMonth: 1
      },
      retentionDays: 30,
      compression: true,
      encryption: false
    });
  };

  const runBackupJob = async (jobId: string) => {
    try {
      setBackupJobs(prev => prev.map(job => 
        job.id === jobId ? { ...job, status: 'running' } : job
      ));
      
      // Mock backup execution
      setTimeout(() => {
        setBackupJobs(prev => prev.map(job => 
          job.id === jobId 
            ? { 
                ...job, 
                status: 'completed', 
                lastRun: new Date().toISOString(),
                duration: Math.floor(Math.random() * 3600000) + 300000 // 5min to 1hr
              } 
            : job
        ));
      }, 3000);
    } catch (error) {
      console.error('Failed to run backup job:', error);
      alert('Failed to run backup job');
    }
  };

  const toggleJobStatus = async (jobId: string) => {
    try {
      setBackupJobs(prev => prev.map(job => 
        job.id === jobId ? { ...job, isEnabled: !job.isEnabled } : job
      ));
    } catch (error) {
      console.error('Failed to toggle job status:', error);
    }
  };

  const deleteBackupJob = async (jobId: string) => {
    if (!confirm('Are you sure you want to delete this backup job?')) return;

    try {
      setBackupJobs(prev => prev.filter(job => job.id !== jobId));
    } catch (error) {
      console.error('Failed to delete backup job:', error);
      alert('Failed to delete backup job');
    }
  };

  const startRestore = async () => {
    if (!selectedFile || !restoreOptions.targetLocation.trim()) {
      alert('Please select a backup file and target location');
      return;
    }

    try {
      setLoading(true);
      const operation: RestoreOperation = {
        id: Date.now().toString(),
        backupFileId: selectedFile.id,
        status: 'running',
        startTime: new Date().toISOString(),
        endTime: null,
        progress: 0,
        targetLocation: restoreOptions.targetLocation,
        restoreOptions: {
          overwriteExisting: restoreOptions.overwriteExisting,
          restorePermissions: restoreOptions.restorePermissions,
          restoreOwnership: restoreOptions.restoreOwnership
        },
        createdBy: 'current-user',
        logs: ['Starting restore operation...']
      };

      setRestoreOperations(prev => [operation, ...prev]);
      setShowRestoreModal(false);
      
      // Mock restore progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setRestoreOperations(prev => prev.map(op => 
            op.id === operation.id 
              ? { 
                  ...op, 
                  status: 'completed', 
                  progress: 100,
                  endTime: new Date().toISOString(),
                  logs: [...op.logs, 'Restore completed successfully']
                }
              : op
          ));
        } else {
          setRestoreOperations(prev => prev.map(op => 
            op.id === operation.id ? { ...op, progress: Math.floor(progress) } : op
          ));
        }
      }, 1000);
    } catch (error) {
      console.error('Failed to start restore:', error);
      alert('Failed to start restore');
    } finally {
      setLoading(false);
    }
  };

  const downloadBackupFile = async (file: BackupFile) => {
    try {
      // Mock download - replace with actual implementation
      const blob = new Blob(['Mock backup file content'], { type: 'application/octet-stream' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to download backup file:', error);
      alert('Failed to download backup file');
    }
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      scheduled: <span className="badge bg-info">Scheduled</span>,
      running: <span className="badge bg-warning">Running</span>,
      completed: <span className="badge bg-success">Completed</span>,
      failed: <span className="badge bg-danger">Failed</span>,
      paused: <span className="badge bg-secondary">Paused</span>,
      pending: <span className="badge bg-warning">Pending</span>,
      available: <span className="badge bg-success">Available</span>,
      expired: <span className="badge bg-secondary">Expired</span>,
      corrupted: <span className="badge bg-danger">Corrupted</span>
    };
    return badges[status as keyof typeof badges];
  };

  const formatFileSize = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const formatDuration = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) return `${hours}h ${minutes % 60}m`;
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
    return `${seconds}s`;
  };

  const filteredJobs = backupJobs.filter(job => {
    const matchesSearch = job.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || job.status === filterStatus;
    const matchesType = filterType === 'all' || job.type === filterType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const filteredFiles = backupFiles.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || file.status === filterStatus;
    const matchesType = filterType === 'all' || file.type === filterType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Backup & Restore</h1>
          <p className="text-muted mb-0">Manage system backups and restore operations</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={loadData}
            disabled={loading}
          >
            <RefreshCw className="me-2" size={16} />
            Refresh
          </button>
          <button
            className="btn btn-primary"
            onClick={() => setShowCreateJobModal(true)}
          >
            <Plus className="me-2" size={16} />
            Create Backup Job
          </button>
        </div>
      </div>

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'jobs' ? 'active' : ''}`}
            onClick={() => setActiveTab('jobs')}
          >
            <Settings className="me-2" size={16} />
            Backup Jobs ({backupJobs.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'files' ? 'active' : ''}`}
            onClick={() => setActiveTab('files')}
          >
            <Archive className="me-2" size={16} />
            Backup Files ({backupFiles.filter(f => f.status === 'available').length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'restore' ? 'active' : ''}`}
            onClick={() => setActiveTab('restore')}
          >
            <Upload className="me-2" size={16} />
            Restore Operations ({restoreOperations.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <Shield className="me-2" size={16} />
            Settings
          </button>
        </li>
      </ul>

      {/* Filters */}
      {activeTab !== 'settings' && (
        <div className="card mb-4">
          <div className="card-body">
            <div className="row">
              <div className="col-md-4">
                <div className="input-group">
                  <span className="input-group-text">
                    <Search size={16} />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder={`Search ${activeTab}...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All Status</option>
                  {activeTab === 'jobs' && (
                    <>
                      <option value="scheduled">Scheduled</option>
                      <option value="running">Running</option>
                      <option value="completed">Completed</option>
                      <option value="failed">Failed</option>
                    </>
                  )}
                  {activeTab === 'files' && (
                    <>
                      <option value="available">Available</option>
                      <option value="expired">Expired</option>
                      <option value="corrupted">Corrupted</option>
                    </>
                  )}
                  {activeTab === 'restore' && (
                    <>
                      <option value="pending">Pending</option>
                      <option value="running">Running</option>
                      <option value="completed">Completed</option>
                      <option value="failed">Failed</option>
                    </>
                  )}
                </select>
              </div>
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  <option value="all">All Types</option>
                  <option value="full">Full</option>
                  <option value="incremental">Incremental</option>
                  <option value="differential">Differential</option>
                </select>
              </div>
              <div className="col-md-2">
                <div className="text-muted small d-flex align-items-center h-100">
                  {activeTab === 'jobs' && `${filteredJobs.length} job${filteredJobs.length !== 1 ? 's' : ''}`}
                  {activeTab === 'files' && `${filteredFiles.length} file${filteredFiles.length !== 1 ? 's' : ''}`}
                  {activeTab === 'restore' && `${restoreOperations.length} operation${restoreOperations.length !== 1 ? 's' : ''}`}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Backup Jobs Tab */}
      {activeTab === 'jobs' && (
        <div className="card">
          <div className="card-body">
            {loading ? (
              <div className="text-center py-4">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="text-center py-4">
                <Database className="mx-auto mb-3 text-muted" size={48} />
                <h5>No backup jobs found</h5>
                <p className="text-muted">Create your first backup job to get started.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Job Name</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Schedule</th>
                      <th>Last Run</th>
                      <th>Next Run</th>
                      <th>Size</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredJobs.map(job => (
                      <tr key={job.id}>
                        <td>
                          <div>
                            <div className="fw-medium d-flex align-items-center">
                              {job.isEnabled ? (
                                <CheckCircle className="text-success me-2" size={16} />
                              ) : (
                                <XCircle className="text-muted me-2" size={16} />
                              )}
                              {job.name}
                            </div>
                            <small className="text-muted">{job.description}</small>
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${
                            job.type === 'full' ? 'bg-primary' : 
                            job.type === 'incremental' ? 'bg-info' : 'bg-warning'
                          }`}>
                            {job.type}
                          </span>
                        </td>
                        <td>{getStatusBadge(job.status)}</td>
                        <td>
                          <small className="text-muted">
                            {job.schedule.frequency === 'manual' ? 'Manual' : 
                             `${job.schedule.frequency} at ${job.schedule.time}`}
                          </small>
                        </td>
                        <td>
                          {job.lastRun ? (
                            <div>
                              <small className="text-muted">
                                {new Date(job.lastRun).toLocaleDateString()}
                              </small>
                              {job.duration && (
                                <br />
                                <small className="text-muted">
                                  {formatDuration(job.duration)}
                                </small>
                              )}
                            </div>
                          ) : (
                            <small className="text-muted">Never</small>
                          )}
                        </td>
                        <td>
                          {job.nextRun ? (
                            <small className="text-muted">
                              {new Date(job.nextRun).toLocaleDateString()}
                            </small>
                          ) : (
                            <small className="text-muted">-</small>
                          )}
                        </td>
                        <td>
                          {job.size ? (
                            <small className="text-muted">
                              {formatFileSize(job.size)}
                            </small>
                          ) : (
                            <small className="text-muted">-</small>
                          )}
                        </td>
                        <td>
                          <div className="d-flex gap-1">
                            <button
                              className="btn btn-sm btn-outline-success"
                              onClick={() => runBackupJob(job.id)}
                              disabled={job.status === 'running'}
                              title="Run Now"
                            >
                              <Play size={14} />
                            </button>
                            <button
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => {
                                setSelectedJob(job);
                                setShowScheduleModal(true);
                              }}
                              title="Edit Schedule"
                            >
                              <Calendar size={14} />
                            </button>
                            <button
                              className={`btn btn-sm ${job.isEnabled ? 'btn-outline-warning' : 'btn-outline-success'}`}
                              onClick={() => toggleJobStatus(job.id)}
                              title={job.isEnabled ? 'Disable' : 'Enable'}
                            >
                              {job.isEnabled ? <Pause size={14} /> : <Play size={14} />}
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => deleteBackupJob(job.id)}
                              title="Delete"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Backup Files Tab */}
      {activeTab === 'files' && (
        <div className="card">
          <div className="card-body">
            {loading ? (
              <div className="text-center py-4">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : filteredFiles.length === 0 ? (
              <div className="text-center py-4">
                <Archive className="mx-auto mb-3 text-muted" size={48} />
                <h5>No backup files found</h5>
                <p className="text-muted">Backup files will appear here after jobs are executed.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>File Name</th>
                      <th>Type</th>
                      <th>Size</th>
                      <th>Created</th>
                      <th>Expires</th>
                      <th>Status</th>
                      <th>Security</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFiles.map(file => (
                      <tr key={file.id}>
                        <td>
                          <div>
                            <div className="fw-medium">{file.name}</div>
                            <small className="text-muted">{file.location}</small>
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${
                            file.type === 'full' ? 'bg-primary' : 
                            file.type === 'incremental' ? 'bg-info' : 'bg-warning'
                          }`}>
                            {file.type}
                          </span>
                        </td>
                        <td>
                          <small className="text-muted">
                            {formatFileSize(file.size)}
                          </small>
                        </td>
                        <td>
                          <small className="text-muted">
                            {new Date(file.createdAt).toLocaleDateString()}
                          </small>
                        </td>
                        <td>
                          <small className="text-muted">
                            {new Date(file.expiresAt).toLocaleDateString()}
                          </small>
                        </td>
                        <td>{getStatusBadge(file.status)}</td>
                        <td>
                          <div className="d-flex gap-1">
                            {file.compressed && (
                              <span className="badge bg-info" title="Compressed">
                                <Archive size={12} />
                              </span>
                            )}
                            {file.encrypted && (
                              <span className="badge bg-success" title="Encrypted">
                                <Shield size={12} />
                              </span>
                            )}
                          </div>
                        </td>
                        <td>
                          <div className="d-flex gap-1">
                            {file.status === 'available' && (
                              <>
                                <button
                                  className="btn btn-sm btn-outline-primary"
                                  onClick={() => downloadBackupFile(file)}
                                  title="Download"
                                >
                                  <Download size={14} />
                                </button>
                                <button
                                  className="btn btn-sm btn-outline-success"
                                  onClick={() => {
                                    setSelectedFile(file);
                                    setShowRestoreModal(true);
                                  }}
                                  title="Restore"
                                >
                                  <Upload size={14} />
                                </button>
                              </>
                            )}
                            <button
                              className="btn btn-sm btn-outline-secondary"
                              onClick={() => navigator.clipboard.writeText(file.checksum)}
                              title="Copy Checksum"
                            >
                              <Copy size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Restore Operations Tab */}
      {activeTab === 'restore' && (
        <div className="card">
          <div className="card-body">
            {restoreOperations.length === 0 ? (
              <div className="text-center py-4">
                <Upload className="mx-auto mb-3 text-muted" size={48} />
                <h5>No restore operations found</h5>
                <p className="text-muted">Restore operations will appear here.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Operation</th>
                      <th>Status</th>
                      <th>Progress</th>
                      <th>Started</th>
                      <th>Duration</th>
                      <th>Target Location</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {restoreOperations.map(operation => {
                      const backupFile = backupFiles.find(f => f.id === operation.backupFileId);
                      return (
                        <tr key={operation.id}>
                          <td>
                            <div>
                              <div className="fw-medium">Restore Operation</div>
                              <small className="text-muted">
                                From: {backupFile?.name || 'Unknown file'}
                              </small>
                            </div>
                          </td>
                          <td>{getStatusBadge(operation.status)}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '80px', height: '6px' }}>
                                <div
                                  className="progress-bar"
                                  style={{ width: `${operation.progress}%` }}
                                ></div>
                              </div>
                              <small className="text-muted">{operation.progress}%</small>
                            </div>
                          </td>
                          <td>
                            <small className="text-muted">
                              {new Date(operation.startTime).toLocaleString()}
                            </small>
                          </td>
                          <td>
                            <small className="text-muted">
                              {operation.endTime 
                                ? formatDuration(new Date(operation.endTime).getTime() - new Date(operation.startTime).getTime())
                                : operation.status === 'running' 
                                  ? formatDuration(Date.now() - new Date(operation.startTime).getTime())
                                  : '-'
                              }
                            </small>
                          </td>
                          <td>
                            <small className="text-muted">{operation.targetLocation}</small>
                          </td>
                          <td>
                            <button
                              className="btn btn-sm btn-outline-secondary"
                              title="View Logs"
                            >
                              <Eye size={14} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="card">
          <div className="card-body">
            <div className="text-center py-4">
              <Settings className="mx-auto mb-3 text-muted" size={48} />
              <h5>Backup Settings</h5>
              <p className="text-muted">Configure global backup and restore settings. Coming soon!</p>
            </div>
          </div>
        </div>
      )}

      {/* Create Backup Job Modal */}
      {showCreateJobModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Create Backup Job</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowCreateJobModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Job Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={newJob.name}
                        onChange={(e) => setNewJob(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g., Daily Database Backup"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Backup Type</label>
                      <select
                        className="form-select"
                        value={newJob.type}
                        onChange={(e) => setNewJob(prev => ({ ...prev, type: e.target.value as BackupJob['type'] }))}
                      >
                        <option value="full">Full Backup</option>
                        <option value="incremental">Incremental Backup</option>
                        <option value="differential">Differential Backup</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    value={newJob.description}
                    onChange={(e) => setNewJob(prev => ({ ...prev, description: e.target.value }))}
                    rows={2}
                    placeholder="Describe what this backup job does"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Backup Targets *</label>
                  <div className="row">
                    {availableTargets.map(target => (
                      <div key={target} className="col-md-6">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={newJob.targets.includes(target)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setNewJob(prev => ({ 
                                  ...prev, 
                                  targets: [...prev.targets, target] 
                                }));
                              } else {
                                setNewJob(prev => ({ 
                                  ...prev, 
                                  targets: prev.targets.filter(t => t !== target) 
                                }));
                              }
                            }}
                          />
                          <label className="form-check-label">
                            {target.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-4">
                    <div className="mb-3">
                      <label className="form-label">Schedule Frequency</label>
                      <select
                        className="form-select"
                        value={newJob.schedule.frequency}
                        onChange={(e) => setNewJob(prev => ({
                          ...prev,
                          schedule: { ...prev.schedule, frequency: e.target.value as BackupJob['schedule']['frequency'] }
                        }))}
                      >
                        <option value="manual">Manual Only</option>
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <label className="form-label">Time</label>
                      <input
                        type="time"
                        className="form-control"
                        value={newJob.schedule.time}
                        onChange={(e) => setNewJob(prev => ({
                          ...prev,
                          schedule: { ...prev.schedule, time: e.target.value }
                        }))}
                        disabled={newJob.schedule.frequency === 'manual'}
                      />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <label className="form-label">Retention (days)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={newJob.retentionDays}
                        onChange={(e) => setNewJob(prev => ({ ...prev, retentionDays: parseInt(e.target.value) || 30 }))}
                        min="1"
                        max="365"
                      />
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <div className="form-check mb-3">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={newJob.compression}
                        onChange={(e) => setNewJob(prev => ({ ...prev, compression: e.target.checked }))}
                      />
                      <label className="form-check-label">
                        Enable Compression
                      </label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-check mb-3">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={newJob.encryption}
                        onChange={(e) => setNewJob(prev => ({ ...prev, encryption: e.target.checked }))}
                      />
                      <label className="form-check-label">
                        Enable Encryption
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowCreateJobModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={createBackupJob}
                  disabled={!newJob.name.trim() || newJob.targets.length === 0 || loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Creating...
                    </>
                  ) : (
                    'Create Job'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Restore Modal */}
      {showRestoreModal && selectedFile && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Restore Backup</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowRestoreModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="alert alert-info">
                  <strong>Selected File:</strong> {selectedFile.name}<br />
                  <strong>Size:</strong> {formatFileSize(selectedFile.size)}<br />
                  <strong>Created:</strong> {new Date(selectedFile.createdAt).toLocaleString()}
                </div>

                <div className="mb-3">
                  <label className="form-label">Target Location *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={restoreOptions.targetLocation}
                    onChange={(e) => setRestoreOptions(prev => ({ ...prev, targetLocation: e.target.value }))}
                    placeholder="/restore/temp/"
                  />
                </div>

                <div className="mb-3">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={restoreOptions.overwriteExisting}
                      onChange={(e) => setRestoreOptions(prev => ({ ...prev, overwriteExisting: e.target.checked }))}
                    />
                    <label className="form-check-label">
                      Overwrite existing files
                    </label>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={restoreOptions.restorePermissions}
                      onChange={(e) => setRestoreOptions(prev => ({ ...prev, restorePermissions: e.target.checked }))}
                    />
                    <label className="form-check-label">
                      Restore file permissions
                    </label>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={restoreOptions.restoreOwnership}
                      onChange={(e) => setRestoreOptions(prev => ({ ...prev, restoreOwnership: e.target.checked }))}
                    />
                    <label className="form-check-label">
                      Restore file ownership
                    </label>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowRestoreModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-warning"
                  onClick={startRestore}
                  disabled={!restoreOptions.targetLocation.trim() || loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Starting...
                    </>
                  ) : (
                    'Start Restore'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BackupRestore;