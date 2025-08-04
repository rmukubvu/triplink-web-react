import React, { useState, useEffect } from 'react';
import { 
  Download, 
  FileText, 
  FileSpreadsheet, 
  Database, 
  Calendar,
  Settings,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Play,
  Trash2,
  Filter,
  Search,
  Plus,
  Eye
} from 'lucide-react';
import customReportsService from '../../services/customReportsService';
import {
  CustomReport,
  CustomDashboard,
  ExportRequest,
  ExportResult,
  ExportFormat,
  ExportStatus,
  ReportCategory,
  DashboardCategory
} from '../../types/customReports';

interface DataExportProps {}

interface ExportItem {
  id: string;
  name: string;
  type: 'report' | 'dashboard';
  category: string;
  lastModified: string;
  size?: string;
}

interface ExportConfiguration {
  format: ExportFormat;
  dateRange?: {
    start: string;
    end: string;
  };
  filters?: Record<string, any>;
  includeCharts: boolean;
  includeData: boolean;
  pageSettings?: {
    size: 'a4' | 'letter' | 'a3';
    orientation: 'portrait' | 'landscape';
    margins: { top: number; right: number; bottom: number; left: number };
  };
  compression?: 'none' | 'zip';
  password?: string;
}

interface BulkExportConfig {
  items: string[];
  format: ExportFormat;
  packaging: 'individual' | 'combined' | 'zip';
  naming: 'default' | 'custom';
  customPrefix?: string;
}

const DataExport: React.FC<DataExportProps> = () => {
  const [reports, setReports] = useState<CustomReport[]>([]);
  const [dashboards, setDashboards] = useState<CustomDashboard[]>([]);
  const [exportQueue, setExportQueue] = useState<ExportResult[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'single' | 'bulk' | 'queue' | 'templates'>('single');
  const [showExportModal, setShowExportModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [selectedExportItem, setSelectedExportItem] = useState<ExportItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'report' | 'dashboard'>('all');

  const [exportConfig, setExportConfig] = useState<ExportConfiguration>({
    format: ExportFormat.PDF,
    includeCharts: true,
    includeData: true,
    pageSettings: {
      size: 'a4',
      orientation: 'portrait',
      margins: { top: 20, right: 20, bottom: 20, left: 20 }
    }
  });

  const [bulkConfig, setBulkConfig] = useState<BulkExportConfig>({
    items: [],
    format: ExportFormat.PDF,
    packaging: 'zip',
    naming: 'default'
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [reportsData, dashboardsData, queueData] = await Promise.all([
        customReportsService.getMockReports(),
        customReportsService.getMockDashboards(),
        customReportsService.getMockExportQueue()
      ]);
      
      setReports(reportsData);
      setDashboards(dashboardsData);
      setExportQueue(queueData);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getExportItems = (): ExportItem[] => {
    const reportItems: ExportItem[] = reports.map(report => ({
      id: report.id,
      name: report.name,
      type: 'report' as const,
      category: report.category,
      lastModified: report.updatedAt,
      size: report.metadata?.size ? `${Math.round(report.metadata.size / 1024)}KB` : undefined
    }));

    const dashboardItems: ExportItem[] = dashboards.map(dashboard => ({
      id: dashboard.id,
      name: dashboard.name,
      type: 'dashboard' as const,
      category: dashboard.category,
      lastModified: dashboard.updatedAt
    }));

    return [...reportItems, ...dashboardItems]
      .filter(item => {
        if (filterType !== 'all' && item.type !== filterType) return false;
        if (searchTerm && !item.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
        return true;
      })
      .sort((a, b) => new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime());
  };

  const handleSingleExport = async (item: ExportItem) => {
    setSelectedExportItem(item);
    setShowExportModal(true);
  };

  const handleBulkExport = () => {
    if (selectedItems.length === 0) {
      alert('Please select items to export');
      return;
    }
    setBulkConfig(prev => ({ ...prev, items: selectedItems }));
    setShowBulkModal(true);
  };

  const executeExport = async () => {
    if (!selectedExportItem) return;

    try {
      setLoading(true);
      const exportRequest: ExportRequest = {
        id: selectedExportItem.id,
        type: selectedExportItem.type === 'report' ? 'report' : 'dashboard',
        format: exportConfig.format,
        configuration: {
          includeCharts: exportConfig.includeCharts,
          includeData: exportConfig.includeData,
          dateRange: exportConfig.dateRange,
          filters: exportConfig.filters,
          pageSettings: exportConfig.pageSettings,
          compression: exportConfig.compression,
          password: exportConfig.password
        }
      };

      const result = await customReportsService.exportReport(exportRequest);
      setExportQueue(prev => [result, ...prev]);
      setShowExportModal(false);
      setSelectedExportItem(null);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const executeBulkExport = async () => {
    try {
      setLoading(true);
      const results = await Promise.all(
        bulkConfig.items.map(async itemId => {
          const item = getExportItems().find(i => i.id === itemId);
          if (!item) return null;

          const exportRequest: ExportRequest = {
            id: itemId,
            type: item.type === 'report' ? 'report' : 'dashboard',
            format: bulkConfig.format,
            configuration: {
              includeCharts: true,
              includeData: true,
              packaging: bulkConfig.packaging,
              customPrefix: bulkConfig.customPrefix
            }
          };

          return customReportsService.exportReport(exportRequest);
        })
      );

      const validResults = results.filter(r => r !== null) as ExportResult[];
      setExportQueue(prev => [...validResults, ...prev]);
      setShowBulkModal(false);
      setSelectedItems([]);
    } catch (error) {
      console.error('Bulk export failed:', error);
      alert('Bulk export failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const downloadExport = async (exportId: string) => {
    try {
      const blob = await customReportsService.downloadExport(exportId);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `export-${exportId}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed. Please try again.');
    }
  };

  const retryExport = async (exportId: string) => {
    try {
      await customReportsService.retryExport(exportId);
      loadData();
    } catch (error) {
      console.error('Retry failed:', error);
      alert('Retry failed. Please try again.');
    }
  };

  const cancelExport = async (exportId: string) => {
    try {
      await customReportsService.cancelExport(exportId);
      loadData();
    } catch (error) {
      console.error('Cancel failed:', error);
      alert('Cancel failed. Please try again.');
    }
  };

  const getStatusIcon = (status: ExportStatus) => {
    switch (status) {
      case ExportStatus.COMPLETED:
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case ExportStatus.FAILED:
        return <XCircle className="h-4 w-4 text-red-500" />;
      case ExportStatus.PROCESSING:
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getFormatIcon = (format: ExportFormat) => {
    switch (format) {
      case ExportFormat.PDF:
        return <FileText className="h-4 w-4 text-red-500" />;
      case ExportFormat.EXCEL:
        return <FileSpreadsheet className="h-4 w-4 text-green-500" />;
      case ExportFormat.CSV:
        return <Database className="h-4 w-4 text-blue-500" />;
      default:
        return <FileText className="h-4 w-4 text-gray-500" />;
    }
  };

  const exportItems = getExportItems();

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Data Export</h1>
          <p className="text-muted mb-0">Export reports and dashboards in multiple formats</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-primary"
            onClick={handleBulkExport}
            disabled={selectedItems.length === 0}
          >
            <Download className="me-2" size={16} />
            Bulk Export ({selectedItems.length})
          </button>
          <button className="btn btn-primary" onClick={() => loadData()}>
            Refresh
          </button>
        </div>
      </div>

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'single' ? 'active' : ''}`}
            onClick={() => setActiveTab('single')}
          >
            Single Export
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'bulk' ? 'active' : ''}`}
            onClick={() => setActiveTab('bulk')}
          >
            Bulk Export
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'queue' ? 'active' : ''}`}
            onClick={() => setActiveTab('queue')}
          >
            Export Queue ({exportQueue.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'templates' ? 'active' : ''}`}
            onClick={() => setActiveTab('templates')}
          >
            Templates
          </button>
        </li>
      </ul>

      {/* Single Export Tab */}
      {activeTab === 'single' && (
        <div>
          {/* Filters */}
          <div className="row mb-3">
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search reports and dashboards..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
              >
                <option value="all">All Types</option>
                <option value="report">Reports Only</option>
                <option value="dashboard">Dashboards Only</option>
              </select>
            </div>
          </div>

          {/* Export Items List */}
          <div className="card">
            <div className="card-body">
              {loading ? (
                <div className="text-center py-4">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : exportItems.length === 0 ? (
                <div className="text-center py-4">
                  <Database className="mx-auto mb-3 text-muted" size={48} />
                  <h5>No items found</h5>
                  <p className="text-muted">No reports or dashboards match your criteria.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Category</th>
                        <th>Last Modified</th>
                        <th>Size</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {exportItems.map(item => (
                        <tr key={item.id}>
                          <td>
                            <div className="d-flex align-items-center">
                              {item.type === 'report' ? (
                                <FileText className="me-2 text-primary" size={16} />
                              ) : (
                                <Database className="me-2 text-success" size={16} />
                              )}
                              {item.name}
                            </div>
                          </td>
                          <td>
                            <span className={`badge ${item.type === 'report' ? 'bg-primary' : 'bg-success'}`}>
                              {item.type}
                            </span>
                          </td>
                          <td>{item.category}</td>
                          <td>{new Date(item.lastModified).toLocaleDateString()}</td>
                          <td>{item.size || '-'}</td>
                          <td>
                            <div className="d-flex gap-1">
                              <button
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => handleSingleExport(item)}
                                title="Export"
                              >
                                <Download size={14} />
                              </button>
                              <button
                                className="btn btn-sm btn-outline-secondary"
                                title="Preview"
                              >
                                <Eye size={14} />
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
        </div>
      )}

      {/* Bulk Export Tab */}
      {activeTab === 'bulk' && (
        <div>
          <div className="row mb-3">
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search items to select..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
              >
                <option value="all">All Types</option>
                <option value="report">Reports Only</option>
                <option value="dashboard">Dashboards Only</option>
              </select>
            </div>
            <div className="col-md-3">
              <div className="d-flex gap-2">
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setSelectedItems(exportItems.map(i => i.id))}
                >
                  Select All
                </button>
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setSelectedItems([])}
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th width="40">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={selectedItems.length === exportItems.length && exportItems.length > 0}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedItems(exportItems.map(i => i.id));
                            } else {
                              setSelectedItems([]);
                            }
                          }}
                        />
                      </th>
                      <th>Name</th>
                      <th>Type</th>
                      <th>Category</th>
                      <th>Last Modified</th>
                    </tr>
                  </thead>
                  <tbody>
                    {exportItems.map(item => (
                      <tr key={item.id}>
                        <td>
                          <input
                            type="checkbox"
                            className="form-check-input"
                            checked={selectedItems.includes(item.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedItems(prev => [...prev, item.id]);
                              } else {
                                setSelectedItems(prev => prev.filter(id => id !== item.id));
                              }
                            }}
                          />
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            {item.type === 'report' ? (
                              <FileText className="me-2 text-primary" size={16} />
                            ) : (
                              <Database className="me-2 text-success" size={16} />
                            )}
                            {item.name}
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${item.type === 'report' ? 'bg-primary' : 'bg-success'}`}>
                            {item.type}
                          </span>
                        </td>
                        <td>{item.category}</td>
                        <td>{new Date(item.lastModified).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Export Queue Tab */}
      {activeTab === 'queue' && (
        <div className="card">
          <div className="card-body">
            {exportQueue.length === 0 ? (
              <div className="text-center py-4">
                <Clock className="mx-auto mb-3 text-muted" size={48} />
                <h5>No exports in queue</h5>
                <p className="text-muted">Your export history will appear here.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Format</th>
                      <th>Status</th>
                      <th>Created</th>
                      <th>Progress</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {exportQueue.map(export_ => (
                      <tr key={export_.id}>
                        <td>
                          <div className="d-flex align-items-center">
                            {getFormatIcon(export_.format)}
                            <div className="ms-2">
                              <div className="fw-medium">{export_.fileName || `Export ${export_.id}`}</div>
                              <small className="text-muted">{export_.itemName}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-info">{export_.format}</span>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            {getStatusIcon(export_.status)}
                            <span className="ms-1">{export_.status}</span>
                          </div>
                        </td>
                        <td>{new Date(export_.createdAt).toLocaleString()}</td>
                        <td>
                          {export_.status === ExportStatus.PROCESSING && (
                            <div className="progress" style={{ width: '100px' }}>
                              <div
                                className="progress-bar"
                                style={{ width: `${export_.progress || 0}%` }}
                              >
                                {export_.progress || 0}%
                              </div>
                            </div>
                          )}
                          {export_.status === ExportStatus.COMPLETED && (
                            <span className="text-success">Complete</span>
                          )}
                          {export_.status === ExportStatus.FAILED && (
                            <span className="text-danger">Failed</span>
                          )}
                        </td>
                        <td>
                          <div className="d-flex gap-1">
                            {export_.status === ExportStatus.COMPLETED && (
                              <button
                                className="btn btn-sm btn-success"
                                onClick={() => downloadExport(export_.id)}
                                title="Download"
                              >
                                <Download size={14} />
                              </button>
                            )}
                            {export_.status === ExportStatus.FAILED && (
                              <button
                                className="btn btn-sm btn-warning"
                                onClick={() => retryExport(export_.id)}
                                title="Retry"
                              >
                                <Play size={14} />
                              </button>
                            )}
                            {export_.status === ExportStatus.PROCESSING && (
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => cancelExport(export_.id)}
                                title="Cancel"
                              >
                                <XCircle size={14} />
                              </button>
                            )}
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

      {/* Templates Tab */}
      {activeTab === 'templates' && (
        <div className="card">
          <div className="card-body">
            <div className="text-center py-4">
              <Settings className="mx-auto mb-3 text-muted" size={48} />
              <h5>Export Templates</h5>
              <p className="text-muted">Save and reuse export configurations. Coming soon!</p>
            </div>
          </div>
        </div>
      )}

      {/* Single Export Modal */}
      {showExportModal && selectedExportItem && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Export: {selectedExportItem.name}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowExportModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Export Format</label>
                      <select
                        className="form-select"
                        value={exportConfig.format}
                        onChange={(e) => setExportConfig(prev => ({ ...prev, format: e.target.value as ExportFormat }))}
                      >
                        <option value={ExportFormat.PDF}>PDF</option>
                        <option value={ExportFormat.EXCEL}>Excel</option>
                        <option value={ExportFormat.CSV}>CSV</option>
                        <option value={ExportFormat.JSON}>JSON</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Page Size</label>
                      <select
                        className="form-select"
                        value={exportConfig.pageSettings?.size || 'a4'}
                        onChange={(e) => setExportConfig(prev => ({
                          ...prev,
                          pageSettings: { ...prev.pageSettings!, size: e.target.value as any }
                        }))}
                      >
                        <option value="a4">A4</option>
                        <option value="letter">Letter</option>
                        <option value="a3">A3</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <div className="form-check mb-3">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={exportConfig.includeCharts}
                        onChange={(e) => setExportConfig(prev => ({ ...prev, includeCharts: e.target.checked }))}
                      />
                      <label className="form-check-label">Include Charts</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-check mb-3">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={exportConfig.includeData}
                        onChange={(e) => setExportConfig(prev => ({ ...prev, includeData: e.target.checked }))}
                      />
                      <label className="form-check-label">Include Data Tables</label>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Date Range (Optional)</label>
                  <div className="row">
                    <div className="col-md-6">
                      <input
                        type="date"
                        className="form-control"
                        placeholder="Start Date"
                        value={exportConfig.dateRange?.start || ''}
                        onChange={(e) => setExportConfig(prev => ({
                          ...prev,
                          dateRange: { ...prev.dateRange!, start: e.target.value }
                        }))}
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="date"
                        className="form-control"
                        placeholder="End Date"
                        value={exportConfig.dateRange?.end || ''}
                        onChange={(e) => setExportConfig(prev => ({
                          ...prev,
                          dateRange: { ...prev.dateRange!, end: e.target.value }
                        }))}
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Password Protection (Optional)</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={exportConfig.password || ''}
                    onChange={(e) => setExportConfig(prev => ({ ...prev, password: e.target.value }))}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowExportModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={executeExport}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Exporting...
                    </>
                  ) : (
                    <>
                      <Download className="me-2" size={16} />
                      Export
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Export Modal */}
      {showBulkModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Bulk Export ({bulkConfig.items.length} items)</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowBulkModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Export Format</label>
                  <select
                    className="form-select"
                    value={bulkConfig.format}
                    onChange={(e) => setBulkConfig(prev => ({ ...prev, format: e.target.value as ExportFormat }))}
                  >
                    <option value={ExportFormat.PDF}>PDF</option>
                    <option value={ExportFormat.EXCEL}>Excel</option>
                    <option value={ExportFormat.CSV}>CSV</option>
                    <option value={ExportFormat.JSON}>JSON</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Packaging</label>
                  <select
                    className="form-select"
                    value={bulkConfig.packaging}
                    onChange={(e) => setBulkConfig(prev => ({ ...prev, packaging: e.target.value as any }))}
                  >
                    <option value="individual">Individual Files</option>
                    <option value="combined">Combined File</option>
                    <option value="zip">ZIP Archive</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">File Naming</label>
                  <select
                    className="form-select"
                    value={bulkConfig.naming}
                    onChange={(e) => setBulkConfig(prev => ({ ...prev, naming: e.target.value as any }))}
                  >
                    <option value="default">Default Names</option>
                    <option value="custom">Custom Prefix</option>
                  </select>
                </div>

                {bulkConfig.naming === 'custom' && (
                  <div className="mb-3">
                    <label className="form-label">Custom Prefix</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter prefix"
                      value={bulkConfig.customPrefix || ''}
                      onChange={(e) => setBulkConfig(prev => ({ ...prev, customPrefix: e.target.value }))}
                    />
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowBulkModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={executeBulkExport}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Exporting...
                    </>
                  ) : (
                    <>
                      <Download className="me-2" size={16} />
                      Export All
                    </>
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

export default DataExport;