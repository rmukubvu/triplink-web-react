import {
  CustomReport,
  CustomDashboard,
  ReportBuilder,
  FieldDefinition,
  ChartTypeDefinition,
  ComponentDefinition,
  ExportRequest,
  ExportResult,
  ReportConfiguration,
  DashboardWidget,
  DashboardFilter,
  ReportType,
  ReportCategory,
  DashboardCategory,
  ChartType,
  WidgetType,
  DataType,
  ExportFormat,
  ExportStatus,
  FilterOperator,
  AggregationType,
  ComponentType,
  ScheduleFrequency,
  RecipientType,
  DeliveryMethod
} from '../types/customReports';

class CustomReportsService {
  private baseUrl = '/api';

  // Report Management
  async getReports(filters?: {
    category?: ReportCategory;
    type?: ReportType;
    createdBy?: number;
    isPublic?: boolean;
    tags?: string[];
  }): Promise<CustomReport[]> {
    const queryParams = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          if (Array.isArray(value)) {
            value.forEach(v => queryParams.append(key, v.toString()));
          } else {
            queryParams.append(key, value.toString());
          }
        }
      });
    }

    const response = await fetch(`${this.baseUrl}/reports?${queryParams}`);
    if (!response.ok) {
      throw new Error('Failed to fetch reports');
    }
    return response.json();
  }

  async getReport(id: string): Promise<CustomReport> {
    const response = await fetch(`${this.baseUrl}/reports/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch report');
    }
    return response.json();
  }

  async createReport(report: Partial<CustomReport>): Promise<CustomReport> {
    const response = await fetch(`${this.baseUrl}/reports`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(report),
    });

    if (!response.ok) {
      throw new Error('Failed to create report');
    }
    return response.json();
  }

  async updateReport(id: string, report: Partial<CustomReport>): Promise<CustomReport> {
    const response = await fetch(`${this.baseUrl}/reports/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(report),
    });

    if (!response.ok) {
      throw new Error('Failed to update report');
    }
    return response.json();
  }

  async deleteReport(id: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/reports/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete report');
    }
  }

  async duplicateReport(id: string, name: string): Promise<CustomReport> {
    const response = await fetch(`${this.baseUrl}/reports/${id}/duplicate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name }),
    });

    if (!response.ok) {
      throw new Error('Failed to duplicate report');
    }
    return response.json();
  }

  // Dashboard Management
  async getDashboards(filters?: {
    category?: DashboardCategory;
    createdBy?: number;
    isPublic?: boolean;
    tags?: string[];
  }): Promise<CustomDashboard[]> {
    const queryParams = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          if (Array.isArray(value)) {
            value.forEach(v => queryParams.append(key, v.toString()));
          } else {
            queryParams.append(key, value.toString());
          }
        }
      });
    }

    const response = await fetch(`${this.baseUrl}/dashboards?${queryParams}`);
    if (!response.ok) {
      throw new Error('Failed to fetch dashboards');
    }
    return response.json();
  }

  async getDashboard(id: string): Promise<CustomDashboard> {
    const response = await fetch(`${this.baseUrl}/dashboards/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch dashboard');
    }
    return response.json();
  }

  async createDashboard(dashboard: Partial<CustomDashboard>): Promise<CustomDashboard> {
    const response = await fetch(`${this.baseUrl}/dashboards`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dashboard),
    });

    if (!response.ok) {
      throw new Error('Failed to create dashboard');
    }
    return response.json();
  }

  async updateDashboard(id: string, dashboard: Partial<CustomDashboard>): Promise<CustomDashboard> {
    const response = await fetch(`${this.baseUrl}/dashboards/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dashboard),
    });

    if (!response.ok) {
      throw new Error('Failed to update dashboard');
    }
    return response.json();
  }

  async deleteDashboard(id: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/dashboards/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete dashboard');
    }
  }

  // Report Builder
  async getReportBuilder(): Promise<ReportBuilder> {
    const response = await fetch(`${this.baseUrl}/report-builder/config`);
    if (!response.ok) {
      throw new Error('Failed to fetch report builder configuration');
    }
    return response.json();
  }

  async getAvailableFields(dataSource?: string): Promise<FieldDefinition[]> {
    const url = dataSource 
      ? `${this.baseUrl}/report-builder/fields?dataSource=${dataSource}`
      : `${this.baseUrl}/report-builder/fields`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch available fields');
    }
    return response.json();
  }

  async getAvailableChartTypes(): Promise<ChartTypeDefinition[]> {
    const response = await fetch(`${this.baseUrl}/report-builder/chart-types`);
    if (!response.ok) {
      throw new Error('Failed to fetch available chart types');
    }
    return response.json();
  }

  async getAvailableComponents(): Promise<ComponentDefinition[]> {
    const response = await fetch(`${this.baseUrl}/report-builder/components`);
    if (!response.ok) {
      throw new Error('Failed to fetch available components');
    }
    return response.json();
  }

  async previewReport(configuration: ReportConfiguration): Promise<any> {
    const response = await fetch(`${this.baseUrl}/report-builder/preview`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(configuration),
    });

    if (!response.ok) {
      throw new Error('Failed to generate report preview');
    }
    return response.json();
  }

  async validateReportConfiguration(configuration: ReportConfiguration): Promise<{
    isValid: boolean;
    errors: string[];
    warnings: string[];
  }> {
    const response = await fetch(`${this.baseUrl}/report-builder/validate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(configuration),
    });

    if (!response.ok) {
      throw new Error('Failed to validate report configuration');
    }
    return response.json();
  }

  // Data and Query
  async executeQuery(query: string, parameters?: Record<string, any>): Promise<any> {
    const response = await fetch(`${this.baseUrl}/report-builder/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, parameters }),
    });

    if (!response.ok) {
      throw new Error('Failed to execute query');
    }
    return response.json();
  }

  async getDataPreview(
    dataSource: string,
    filters?: any[],
    limit: number = 100
  ): Promise<any> {
    const response = await fetch(`${this.baseUrl}/report-builder/data-preview`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ dataSource, filters, limit }),
    });

    if (!response.ok) {
      throw new Error('Failed to get data preview');
    }
    return response.json();
  }

  // Export and Sharing
  async exportReport(request: ExportRequest): Promise<ExportResult> {
    const response = await fetch(`${this.baseUrl}/reports/export`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error('Failed to export report');
    }
    return response.json();
  }

  async exportDashboard(request: ExportRequest): Promise<ExportResult> {
    const response = await fetch(`${this.baseUrl}/dashboards/export`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error('Failed to export dashboard');
    }
    return response.json();
  }

  async getExportStatus(exportId: string): Promise<ExportResult> {
    const response = await fetch(`${this.baseUrl}/exports/${exportId}/status`);
    if (!response.ok) {
      throw new Error('Failed to get export status');
    }
    return response.json();
  }

  async downloadExport(exportId: string): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/exports/${exportId}/download`);
    if (!response.ok) {
      throw new Error('Failed to download export');
    }
    return response.blob();
  }

  async shareReport(reportId: string, sharing: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/reports/${reportId}/share`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sharing),
    });

    if (!response.ok) {
      throw new Error('Failed to share report');
    }
    return response.json();
  }

  async shareDashboard(dashboardId: string, sharing: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/dashboards/${dashboardId}/share`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sharing),
    });

    if (!response.ok) {
      throw new Error('Failed to share dashboard');
    }
    return response.json();
  }

  // Sharing and Collaboration Methods
  async getSharedReports(): Promise<any[]> {
    // For development, use mock data
    if (process.env.NODE_ENV === 'development') {
      return this.getMockSharedReports();
    }
    
    const response = await fetch(`${this.baseUrl}/shared-reports`);
    if (!response.ok) {
      throw new Error('Failed to fetch shared reports');
    }
    return response.json();
  }

  async shareReportAdvanced(reportId: string, sharing: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/reports/${reportId}/share-advanced`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sharing),
    });

    if (!response.ok) {
      throw new Error('Failed to share report');
    }
    return response.json();
  }

  async shareDashboardAdvanced(dashboardId: string, sharing: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/dashboards/${dashboardId}/share-advanced`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sharing),
    });

    if (!response.ok) {
      throw new Error('Failed to share dashboard');
    }
    return response.json();
  }

  async updateSharingPermissions(shareId: string, permissions: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/shares/${shareId}/permissions`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(permissions),
    });

    if (!response.ok) {
      throw new Error('Failed to update sharing permissions');
    }
    return response.json();
  }

  async revokeSharingAccess(shareId: string, userId: number): Promise<void> {
    const response = await fetch(`${this.baseUrl}/shares/${shareId}/revoke/${userId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to revoke sharing access');
    }
  }

  async removeShare(shareId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/shares/${shareId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to remove share');
    }
  }

  // Public Share Links
  async createShareLink(reportId: string, linkData: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/reports/${reportId}/share-links`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(linkData),
    });

    if (!response.ok) {
      throw new Error('Failed to create share link');
    }
    return response.json();
  }

  async createDashboardShareLink(dashboardId: string, linkData: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/dashboards/${dashboardId}/share-links`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(linkData),
    });

    if (!response.ok) {
      throw new Error('Failed to create dashboard share link');
    }
    return response.json();
  }

  async getShareLinks(reportId: string): Promise<any[]> {
    const response = await fetch(`${this.baseUrl}/reports/${reportId}/share-links`);
    if (!response.ok) {
      throw new Error('Failed to fetch share links');
    }
    return response.json();
  }

  async updateShareLink(linkId: string, linkData: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/share-links/${linkId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(linkData),
    });

    if (!response.ok) {
      throw new Error('Failed to update share link');
    }
    return response.json();
  }

  async deleteShareLink(linkId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/share-links/${linkId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete share link');
    }
  }

  async getShareLinkStats(linkId: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/share-links/${linkId}/stats`);
    if (!response.ok) {
      throw new Error('Failed to fetch share link stats');
    }
    return response.json();
  }

  // Comments and Collaboration
  async getComments(reportId: string): Promise<any[]> {
    // For development, use mock data
    if (process.env.NODE_ENV === 'development') {
      return this.getMockComments(reportId);
    }
    
    const response = await fetch(`${this.baseUrl}/reports/${reportId}/comments`);
    if (!response.ok) {
      throw new Error('Failed to fetch comments');
    }
    return response.json();
  }

  async addComment(reportId: string, comment: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/reports/${reportId}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(comment),
    });

    if (!response.ok) {
      throw new Error('Failed to add comment');
    }
    return response.json();
  }

  async updateComment(commentId: string, comment: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/comments/${commentId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(comment),
    });

    if (!response.ok) {
      throw new Error('Failed to update comment');
    }
    return response.json();
  }

  async deleteComment(commentId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/comments/${commentId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete comment');
    }
  }

  async resolveComment(commentId: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/comments/${commentId}/resolve`, {
      method: 'PUT',
    });

    if (!response.ok) {
      throw new Error('Failed to resolve comment');
    }
    return response.json();
  }

  async addAnnotation(reportId: string, annotation: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/reports/${reportId}/annotations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(annotation),
    });

    if (!response.ok) {
      throw new Error('Failed to add annotation');
    }
    return response.json();
  }

  async getAnnotations(reportId: string): Promise<any[]> {
    const response = await fetch(`${this.baseUrl}/reports/${reportId}/annotations`);
    if (!response.ok) {
      throw new Error('Failed to fetch annotations');
    }
    return response.json();
  }

  // Activity and Audit Logs
  async getActivityLog(reportId: string): Promise<any[]> {
    // For development, use mock data
    if (process.env.NODE_ENV === 'development') {
      return this.getMockActivityLog(reportId);
    }
    
    const response = await fetch(`${this.baseUrl}/reports/${reportId}/activity`);
    if (!response.ok) {
      throw new Error('Failed to fetch activity log');
    }
    return response.json();
  }

  async getSharingHistory(reportId: string): Promise<any[]> {
    const response = await fetch(`${this.baseUrl}/reports/${reportId}/sharing-history`);
    if (!response.ok) {
      throw new Error('Failed to fetch sharing history');
    }
    return response.json();
  }

  // User Management for Sharing
  async getAvailableUsers(): Promise<any[]> {
    // For development, use mock data
    if (process.env.NODE_ENV === 'development') {
      return this.getMockUsers();
    }
    
    const response = await fetch(`${this.baseUrl}/users/available-for-sharing`);
    if (!response.ok) {
      throw new Error('Failed to fetch available users');
    }
    return response.json();
  }

  async getAvailableRoles(): Promise<any[]> {
    // For development, use mock data
    if (process.env.NODE_ENV === 'development') {
      return [
        { id: 'admin', name: 'Admin', description: 'System administrators' },
        { id: 'manager', name: 'Manager', description: 'Fleet managers' },
        { id: 'finance', name: 'Finance', description: 'Finance team' },
        { id: 'driver', name: 'Driver', description: 'Drivers' }
      ];
    }
    
    const response = await fetch(`${this.baseUrl}/roles/available-for-sharing`);
    if (!response.ok) {
      throw new Error('Failed to fetch available roles');
    }
    return response.json();
  }

  // Templates
  async getReportTemplates(category?: ReportCategory): Promise<CustomReport[]> {
    const url = category 
      ? `${this.baseUrl}/report-templates?category=${category}`
      : `${this.baseUrl}/report-templates`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch report templates');
    }
    return response.json();
  }

  async getDashboardTemplates(category?: DashboardCategory): Promise<CustomDashboard[]> {
    const url = category 
      ? `${this.baseUrl}/dashboard-templates?category=${category}`
      : `${this.baseUrl}/dashboard-templates`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch dashboard templates');
    }
    return response.json();
  }

  async createReportFromTemplate(templateId: string, name: string): Promise<CustomReport> {
    const response = await fetch(`${this.baseUrl}/report-templates/${templateId}/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name }),
    });

    if (!response.ok) {
      throw new Error('Failed to create report from template');
    }
    return response.json();
  }

  async createDashboardFromTemplate(templateId: string, name: string): Promise<CustomDashboard> {
    const response = await fetch(`${this.baseUrl}/dashboard-templates/${templateId}/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name }),
    });

    if (!response.ok) {
      throw new Error('Failed to create dashboard from template');
    }
    return response.json();
  }

  // Scheduling
  async scheduleReport(reportId: string, schedule: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/reports/${reportId}/schedule`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(schedule),
    });

    if (!response.ok) {
      throw new Error('Failed to schedule report');
    }
    return response.json();
  }

  async getScheduledReports(): Promise<any[]> {
    // For development, use mock data
    if (process.env.NODE_ENV === 'development') {
      return this.getMockScheduledReports();
    }
    
    const response = await fetch(`${this.baseUrl}/scheduled-reports`);
    if (!response.ok) {
      throw new Error('Failed to fetch scheduled reports');
    }
    return response.json();
  }

  async updateSchedule(scheduleId: string, schedule: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/scheduled-reports/${scheduleId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(schedule),
    });

    if (!response.ok) {
      throw new Error('Failed to update schedule');
    }
    return response.json();
  }

  async deleteSchedule(scheduleId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/scheduled-reports/${scheduleId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete schedule');
    }
  }

  // Export Queue Management
  async getMockExportQueue(): Promise<ExportResult[]> {
    await new Promise(resolve => setTimeout(resolve, 300));

    return [
      {
        id: 'exp-001',
        fileName: 'monthly_revenue_report.pdf',
        itemName: 'Monthly Revenue Report',
        format: ExportFormat.PDF,
        status: ExportStatus.COMPLETED,
        createdAt: new Date().toISOString(),
        completedAt: new Date(Date.now() - 300000).toISOString(),
        downloadUrl: '/api/exports/exp-001/download',
        fileSize: 2048576,
        progress: 100,
      },
      {
        id: 'exp-002', 
        fileName: 'driver_performance.xlsx',
        itemName: 'Driver Performance Dashboard',
        format: ExportFormat.EXCEL,
        status: ExportStatus.PROCESSING,
        createdAt: new Date(Date.now() - 120000).toISOString(),
        progress: 65,
      },
      {
        id: 'exp-003',
        fileName: 'fleet_data.csv',
        itemName: 'Fleet Analytics Report',
        format: ExportFormat.CSV,
        status: ExportStatus.FAILED,
        createdAt: new Date(Date.now() - 600000).toISOString(),
        error: 'Database timeout error',
      },
    ];
  }

  async retryExport(exportId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/exports/${exportId}/retry`, {
      method: 'POST',
    });

    if (!response.ok) {
      throw new Error('Failed to retry export');
    }
  }

  async cancelExport(exportId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/exports/${exportId}/cancel`, {
      method: 'POST',
    });

    if (!response.ok) {
      throw new Error('Failed to cancel export');
    }
  }

  async getScheduleExecutions(scheduleId: string): Promise<any[]> {
    const response = await fetch(`${this.baseUrl}/scheduled-reports/${scheduleId}/executions`);
    if (!response.ok) {
      throw new Error('Failed to fetch schedule executions');
    }
    return response.json();
  }

  async executeScheduleNow(scheduleId: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/scheduled-reports/${scheduleId}/execute`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    if (!response.ok) {
      throw new Error('Failed to execute schedule');
    }
    return response.json();
  }

  async getMockScheduledReports(): Promise<any[]> {
    await new Promise(resolve => setTimeout(resolve, 500));

    return [
      {
        id: 'sched-001',
        reportId: 'rpt-001',
        reportName: 'Monthly Revenue Report',
        report: {
          name: 'Monthly Revenue Report',
          category: ReportCategory.FINANCIAL
        },
        schedule: {
          id: 'sched-001',
          enabled: true,
          frequency: ScheduleFrequency.MONTHLY,
          timezone: 'America/New_York',
          startDate: '2024-01-01T09:00:00Z',
          endDate: undefined,
          recipients: [
            { type: RecipientType.EMAIL, address: 'finance@triplink.com', name: 'Finance Team' },
            { type: RecipientType.EMAIL, address: 'cfo@triplink.com', name: 'CFO' }
          ],
          format: ExportFormat.PDF,
          deliveryMethod: DeliveryMethod.EMAIL,
          parameters: {
            emailSubject: 'Monthly Revenue Report - {{reportName}}',
            emailBody: 'Please find the attached monthly revenue report.'
          }
        },
        lastRun: '2024-03-01T09:00:00Z',
        nextRun: '2024-04-01T09:00:00Z',
        enabled: true,
        lastExecutionStatus: 'success',
        createdBy: 1,
        createdAt: '2024-01-01T10:00:00Z',
        updatedAt: '2024-03-01T10:00:00Z'
      },
      {
        id: 'sched-002',
        reportId: 'rpt-002',
        reportName: 'Driver Performance Dashboard',
        report: {
          name: 'Driver Performance Dashboard',
          category: ReportCategory.OPERATIONAL
        },
        schedule: {
          id: 'sched-002',
          enabled: true,
          frequency: ScheduleFrequency.WEEKLY,
          timezone: 'America/New_York',
          startDate: '2024-02-01T08:00:00Z',
          endDate: undefined,
          recipients: [
            { type: RecipientType.EMAIL, address: 'operations@triplink.com', name: 'Operations Team' },
            { type: RecipientType.EMAIL, address: 'hr@triplink.com', name: 'HR Team' }
          ],
          format: ExportFormat.EXCEL,
          deliveryMethod: DeliveryMethod.EMAIL,
          parameters: {
            emailSubject: 'Weekly Driver Performance Report',
            emailBody: 'Please find the attached weekly driver performance report.'
          }
        },
        lastRun: '2024-03-11T08:00:00Z',
        nextRun: '2024-03-18T08:00:00Z',
        enabled: true,
        lastExecutionStatus: 'success',
        createdBy: 1,
        createdAt: '2024-02-01T10:00:00Z',
        updatedAt: '2024-03-11T10:00:00Z'
      },
      {
        id: 'sched-003',
        reportId: 'rpt-003',
        reportName: 'Fleet Maintenance Report',
        report: {
          name: 'Fleet Maintenance Report',
          category: ReportCategory.FLEET
        },
        schedule: {
          id: 'sched-003',
          enabled: false,
          frequency: ScheduleFrequency.DAILY,
          timezone: 'America/New_York',
          startDate: '2024-03-01T06:00:00Z',
          endDate: undefined,
          recipients: [
            { type: RecipientType.EMAIL, address: 'maintenance@triplink.com', name: 'Maintenance Team' }
          ],
          format: ExportFormat.CSV,
          deliveryMethod: DeliveryMethod.EMAIL,
          parameters: {
            emailSubject: 'Daily Fleet Maintenance Report',
            emailBody: 'Please find the attached daily fleet maintenance report.'
          }
        },
        lastRun: '2024-03-05T06:00:00Z',
        nextRun: '2024-03-16T06:00:00Z',
        enabled: false,
        lastExecutionStatus: 'failed',
        createdBy: 1,
        createdAt: '2024-03-01T10:00:00Z',
        updatedAt: '2024-03-05T10:00:00Z'
      }
    ];
  }

  // Mock Data Methods for Sharing and Collaboration
  async getMockSharedReports(): Promise<any[]> {
    await new Promise(resolve => setTimeout(resolve, 500));

    return [
      {
        id: 'share-001',
        reportId: 'rpt-001',
        itemType: 'report',
        name: 'Monthly Revenue Report',
        category: 'Financial',
        description: 'Comprehensive monthly revenue analysis',
        sharedBy: 1,
        sharedByName: 'John Admin',
        sharedWith: [
          {
            id: 'sw-001',
            type: 'user',
            targetId: 2,
            name: 'Jane Manager',
            email: 'jane@triplink.com',
            permissions: ['view', 'export'],
            addedAt: '2024-03-01T10:00:00Z',
            addedBy: 1,
            lastAccessed: '2024-03-15T14:30:00Z',
            status: 'active'
          },
          {
            id: 'sw-002',
            type: 'role',
            targetId: 'finance',
            name: 'Finance Team',
            permissions: ['view', 'edit'],
            addedAt: '2024-03-01T10:00:00Z',
            addedBy: 1,
            status: 'active'
          }
        ],
        permissions: [],
        shareLinks: [
          {
            id: 'link-001',
            url: 'https://triplink.com/shared/abc123',
            token: 'abc123',
            name: 'Public Link',
            isPublic: true,
            expiresAt: '2024-04-01T00:00:00Z',
            accessCount: 25,
            allowedDomains: [],
            embedCode: '<iframe src="https://triplink.com/embed/abc123" width="800" height="600"></iframe>',
            createdAt: '2024-03-01T10:00:00Z',
            lastAccessed: '2024-03-15T14:30:00Z',
            isActive: true
          }
        ],
        isPublic: false,
        createdAt: '2024-03-01T10:00:00Z',
        updatedAt: '2024-03-15T14:30:00Z',
        lastAccessed: '2024-03-15T14:30:00Z',
        accessCount: 45,
        comments: [],
        collaborationEnabled: true,
        tags: ['revenue', 'monthly', 'financial']
      },
      {
        id: 'share-002',
        dashboardId: 'dash-001',
        itemType: 'dashboard',
        name: 'Executive Dashboard',
        category: 'Executive',
        description: 'High-level KPIs and metrics',
        sharedBy: 2,
        sharedByName: 'Jane Manager',
        sharedWith: [
          {
            id: 'sw-003',
            type: 'role',
            targetId: 'executive',
            name: 'Executive Team',
            permissions: ['view'],
            addedAt: '2024-03-05T09:00:00Z',
            addedBy: 2,
            status: 'active'
          }
        ],
        permissions: [],
        shareLinks: [],
        isPublic: true,
        createdAt: '2024-03-05T09:00:00Z',
        updatedAt: '2024-03-10T16:45:00Z',
        accessCount: 120,
        comments: [],
        collaborationEnabled: false,
        tags: ['executive', 'kpi', 'overview']
      }
    ];
  }

  async getMockUsers(): Promise<any[]> {
    await new Promise(resolve => setTimeout(resolve, 300));

    return [
      { id: 1, name: 'John Admin', email: 'john@triplink.com', role: 'admin' },
      { id: 2, name: 'Jane Manager', email: 'jane@triplink.com', role: 'manager' },
      { id: 3, name: 'Bob Driver', email: 'bob@triplink.com', role: 'driver' },
      { id: 4, name: 'Alice Finance', email: 'alice@triplink.com', role: 'finance' },
      { id: 5, name: 'Charlie Operations', email: 'charlie@triplink.com', role: 'operations' }
    ];
  }

  async getMockComments(reportId: string): Promise<any[]> {
    await new Promise(resolve => setTimeout(resolve, 300));

    return [
      {
        id: 'comm-001',
        reportId,
        userId: 2,
        userName: 'Jane Manager',
        userEmail: 'jane@triplink.com',
        content: 'The revenue numbers look great this month! Can we get a breakdown by region?',
        createdAt: '2024-03-10T15:30:00Z',
        updatedAt: '2024-03-10T15:30:00Z',
        isResolved: false,
        mentions: []
      },
      {
        id: 'comm-002',
        reportId,
        userId: 4,
        userName: 'Alice Finance',
        userEmail: 'alice@triplink.com',
        content: 'I can provide the regional breakdown. Will update the report tomorrow.',
        parentId: 'comm-001',
        createdAt: '2024-03-11T09:15:00Z',
        updatedAt: '2024-03-11T09:15:00Z',
        isResolved: false,
        mentions: ['Jane Manager']
      },
      {
        id: 'comm-003',
        reportId,
        userId: 1,
        userName: 'John Admin',
        userEmail: 'john@triplink.com',
        content: 'Great work on this report! The visualizations are very clear and actionable.',
        createdAt: '2024-03-12T11:20:00Z',
        updatedAt: '2024-03-12T11:20:00Z',
        isResolved: false,
        mentions: []
      }
    ];
  }

  async getMockActivityLog(reportId: string): Promise<any[]> {
    await new Promise(resolve => setTimeout(resolve, 300));

    return [
      {
        id: 'act-001',
        reportId,
        userId: 2,
        userName: 'Jane Manager',
        action: 'accessed',
        details: 'Viewed the report',
        timestamp: '2024-03-15T14:30:00Z',
        ipAddress: '192.168.1.100'
      },
      {
        id: 'act-002',
        reportId,
        userId: 4,
        userName: 'Alice Finance',
        action: 'commented',
        details: 'Added a comment about regional breakdown',
        timestamp: '2024-03-11T09:15:00Z',
        ipAddress: '192.168.1.102'
      },
      {
        id: 'act-003',
        reportId,
        userId: 1,
        userName: 'John Admin',
        action: 'shared',
        details: 'Shared with Finance Team',
        timestamp: '2024-03-01T10:00:00Z',
        ipAddress: '192.168.1.101'
      },
      {
        id: 'act-004',
        reportId,
        userId: 3,
        userName: 'Bob Driver',
        action: 'exported',
        details: 'Exported report as PDF',
        timestamp: '2024-03-08T16:45:00Z',
        ipAddress: '192.168.1.103'
      },
      {
        id: 'act-005',
        reportId,
        userId: 1,
        userName: 'John Admin',
        action: 'link_created',
        details: 'Created public share link',
        timestamp: '2024-03-01T10:05:00Z',
        ipAddress: '192.168.1.101'
      }
    ];
  }

  // Mock Data Methods (for development/testing)
  async getMockReports(): Promise<CustomReport[]> {
    await new Promise(resolve => setTimeout(resolve, 500));

    return [
      {
        id: 'rpt-001',
        name: 'Monthly Revenue Report',
        description: 'Comprehensive monthly revenue analysis with trends and breakdowns',
        type: ReportType.MIXED,
        category: ReportCategory.FINANCIAL,
        createdBy: 1,
        createdAt: '2024-03-01T10:00:00Z',
        updatedAt: '2024-03-15T14:30:00Z',
        isPublic: false,
        isTemplate: false,
        tags: ['revenue', 'monthly', 'financial'],
        configuration: {
          dataSource: {
            type: 'database' as any,
            tables: ['trips', 'loads', 'invoices'],
            refreshInterval: 3600,
          },
          filters: [
            {
              id: 'date-filter',
              field: 'created_at',
              operator: FilterOperator.BETWEEN,
              value: ['2024-03-01', '2024-03-31'],
              dataType: DataType.DATE,
              isRequired: true,
              isUserEditable: true,
              label: 'Date Range',
            },
          ],
          groupBy: ['month', 'route'],
          sortBy: [
            {
              field: 'revenue',
              direction: 'desc' as any,
              priority: 1,
            },
          ],
          columns: [
            {
              id: 'col-1',
              field: 'route',
              label: 'Route',
              dataType: DataType.STRING,
              alignment: 'left' as any,
              isVisible: true,
              isGroupable: true,
              isSortable: true,
            },
            {
              id: 'col-2',
              field: 'revenue',
              label: 'Revenue',
              dataType: DataType.CURRENCY,
              alignment: 'right' as any,
              aggregation: AggregationType.SUM,
              isVisible: true,
              isGroupable: false,
              isSortable: true,
              format: {
                type: 'currency' as any,
                currency: 'USD',
                decimals: 2,
              },
            },
          ],
          charts: [
            {
              id: 'chart-1',
              type: ChartType.BAR,
              title: 'Revenue by Route',
              position: { x: 0, y: 0, width: 12, height: 6 },
              size: { width: 800, height: 400, responsive: true },
              dataConfig: {
                xAxis: 'route',
                yAxis: ['revenue'],
                aggregation: AggregationType.SUM,
                limit: 10,
              },
              styling: {
                colors: ['#0088FE', '#00C49F', '#FFBB28'],
                theme: 'default' as any,
                showLegend: true,
                showGrid: true,
                showLabels: true,
              },
              interactivity: {
                enableZoom: false,
                enablePan: false,
                enableTooltips: true,
                enableDrillDown: false,
              },
            },
          ],
          layout: {
            type: 'grid' as any,
            sections: [],
            pageSettings: {
              size: 'a4' as any,
              orientation: 'portrait' as any,
              margins: { top: 20, right: 20, bottom: 20, left: 20 },
              showPageNumbers: true,
            },
            headerFooter: {
              header: {
                enabled: true,
                content: 'Monthly Revenue Report',
                height: 50,
                styling: {},
              },
            },
          },
          styling: {
            theme: 'default' as any,
            colors: {
              primary: '#0088FE',
              secondary: '#00C49F',
              accent: '#FFBB28',
              background: '#FFFFFF',
              text: '#333333',
              border: '#E0E0E0',
              success: '#4CAF50',
              warning: '#FF9800',
              error: '#F44336',
            },
            fonts: {
              primary: {
                family: 'Arial',
                size: 12,
                weight: 'normal',
                lineHeight: 1.4,
              },
              secondary: {
                family: 'Arial',
                size: 10,
                weight: 'normal',
                lineHeight: 1.2,
              },
              monospace: {
                family: 'Courier New',
                size: 10,
                weight: 'normal',
                lineHeight: 1.2,
              },
            },
          },
          parameters: [],
        },
        sharing: {
          isPublic: false,
          allowedUsers: [1, 2, 3],
          allowedRoles: ['admin', 'manager'],
          permissions: [],
        },
        metadata: {
          version: 1,
          size: 2048,
          lastGenerated: '2024-03-15T14:30:00Z',
          generationTime: 1500,
          recordCount: 245,
          dependencies: ['trips', 'loads', 'invoices'],
        },
      },
      {
        id: 'rpt-002',
        name: 'Driver Performance Dashboard',
        description: 'Real-time driver performance metrics and KPIs',
        type: ReportType.DASHBOARD,
        category: ReportCategory.OPERATIONAL,
        createdBy: 1,
        createdAt: '2024-02-15T09:00:00Z',
        updatedAt: '2024-03-10T16:45:00Z',
        isPublic: true,
        isTemplate: false,
        tags: ['drivers', 'performance', 'kpi'],
        configuration: {
          dataSource: {
            type: 'database' as any,
            tables: ['drivers', 'trips', 'deliveries'],
            refreshInterval: 1800,
          },
          filters: [],
          groupBy: [],
          sortBy: [],
          columns: [],
          charts: [],
          layout: {
            type: 'grid' as any,
            sections: [],
            pageSettings: {
              size: 'a4' as any,
              orientation: 'landscape' as any,
              margins: { top: 10, right: 10, bottom: 10, left: 10 },
              showPageNumbers: false,
            },
            headerFooter: {},
          },
          styling: {
            theme: 'modern' as any,
            colors: {
              primary: '#2196F3',
              secondary: '#4CAF50',
              accent: '#FF9800',
              background: '#F5F5F5',
              text: '#212121',
              border: '#E0E0E0',
              success: '#4CAF50',
              warning: '#FF9800',
              error: '#F44336',
            },
            fonts: {
              primary: {
                family: 'Roboto',
                size: 14,
                weight: 'normal',
                lineHeight: 1.5,
              },
              secondary: {
                family: 'Roboto',
                size: 12,
                weight: 'normal',
                lineHeight: 1.3,
              },
              monospace: {
                family: 'Roboto Mono',
                size: 12,
                weight: 'normal',
                lineHeight: 1.2,
              },
            },
          },
          parameters: [],
        },
        sharing: {
          isPublic: true,
          allowedUsers: [],
          allowedRoles: [],
          permissions: [],
        },
        metadata: {
          version: 3,
          size: 4096,
          lastGenerated: '2024-03-10T16:45:00Z',
          generationTime: 2300,
          recordCount: 156,
          dependencies: ['drivers', 'trips', 'deliveries'],
        },
      },
    ];
  }

  async getMockDashboards(): Promise<CustomDashboard[]> {
    await new Promise(resolve => setTimeout(resolve, 500));

    return [
      {
        id: 'dash-001',
        name: 'Executive Overview',
        description: 'High-level KPIs and metrics for executive team',
        category: DashboardCategory.EXECUTIVE,
        createdBy: 1,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-03-15T14:30:00Z',
        isPublic: false,
        isTemplate: false,
        tags: ['executive', 'kpi', 'overview'],
        layout: {
          type: 'grid' as any,
          columns: 12,
          rows: 8,
          gridSize: { width: 100, height: 100 },
          responsive: true,
          breakpoints: [
            { name: 'desktop', width: 1200, columns: 12 },
            { name: 'tablet', width: 768, columns: 8 },
            { name: 'mobile', width: 480, columns: 4 },
          ],
        },
        widgets: [
          {
            id: 'widget-1',
            type: WidgetType.KPI,
            title: 'Total Revenue',
            description: 'Monthly total revenue',
            position: { x: 0, y: 0, row: 0, column: 0 },
            size: { width: 3, height: 2, minWidth: 2, minHeight: 1 },
            configuration: {
              displayMode: 'card' as any,
              showHeader: true,
              showFooter: false,
              customSettings: {
                value: 2450000,
                change: 15.3,
                trend: 'up',
                format: 'currency',
              },
            },
            dataSource: {
              type: 'api' as any,
              endpoint: '/api/analytics/revenue/total',
              caching: { enabled: true, ttl: 3600, refreshOnSchedule: false },
            },
            styling: {
              theme: 'card' as any,
              colors: ['#0088FE'],
              backgroundColor: '#FFFFFF',
              borderColor: '#E0E0E0',
              borderWidth: 1,
              borderRadius: 8,
              padding: 16,
            },
            interactivity: {
              enableClick: true,
              enableHover: true,
              enableSelection: false,
              clickAction: {
                type: 'navigate' as any,
                target: '/analytics/financial',
              },
              hoverAction: {
                type: 'none' as any,
                showTooltip: true,
                tooltipTemplate: 'Revenue: {{value}} ({{change}}% change)',
              },
              drillDownConfig: {
                enabled: false,
                levels: [],
                returnToParent: false,
              },
            },
            refreshSettings: {
              autoRefresh: true,
              interval: 3600,
              refreshOnLoad: true,
              refreshOnFilter: true,
            },
          },
          {
            id: 'widget-2',
            type: WidgetType.CHART,
            title: 'Revenue Trend',
            description: 'Monthly revenue trend over time',
            position: { x: 3, y: 0, row: 0, column: 3 },
            size: { width: 6, height: 4, minWidth: 4, minHeight: 3 },
            configuration: {
              chartType: ChartType.LINE,
              displayMode: 'chart' as any,
              showHeader: true,
              showFooter: false,
              customSettings: {
                xAxis: 'month',
                yAxis: 'revenue',
                showGrid: true,
                showLegend: false,
              },
            },
            dataSource: {
              type: 'api' as any,
              endpoint: '/api/analytics/revenue/trend',
              caching: { enabled: true, ttl: 1800, refreshOnSchedule: false },
            },
            styling: {
              theme: 'default' as any,
              colors: ['#0088FE', '#00C49F'],
              backgroundColor: '#FFFFFF',
              borderColor: '#E0E0E0',
              borderWidth: 1,
              borderRadius: 8,
              padding: 16,
            },
            interactivity: {
              enableClick: false,
              enableHover: true,
              enableSelection: false,
              clickAction: { type: 'none' as any },
              hoverAction: {
                type: 'none' as any,
                showTooltip: true,
              },
              drillDownConfig: {
                enabled: false,
                levels: [],
                returnToParent: false,
              },
            },
            refreshSettings: {
              autoRefresh: true,
              interval: 1800,
              refreshOnLoad: true,
              refreshOnFilter: true,
            },
          },
        ],
        filters: [
          {
            id: 'date-filter',
            name: 'dateRange',
            label: 'Date Range',
            type: 'date_range' as any,
            dataType: DataType.DATE,
            source: {
              type: 'static' as any,
              staticValues: [],
            },
            defaultValue: {
              start: '2024-01-01',
              end: '2024-03-31',
            },
            isGlobal: true,
            affectedWidgets: ['widget-1', 'widget-2'],
            position: {
              area: 'top' as any,
              order: 1,
            },
            styling: {
              width: 300,
              inline: true,
            },
          },
        ],
        sharing: {
          isPublic: false,
          allowedUsers: [1, 2],
          allowedRoles: ['admin', 'executive'],
          permissions: [],
          embedSettings: {
            enabled: false,
            allowedDomains: [],
            showHeader: true,
            showFilters: true,
            theme: 'light' as any,
          },
        },
        settings: {
          autoRefresh: true,
          refreshInterval: 300,
          showFilters: true,
          showExportButton: true,
          showShareButton: true,
          allowFullscreen: true,
          theme: 'light' as any,
          timezone: 'America/New_York',
        },
        metadata: {
          version: 2,
          lastViewed: '2024-03-15T14:30:00Z',
          viewCount: 156,
          favoriteCount: 12,
          widgetCount: 2,
          dataSourceCount: 2,
          dependencies: ['revenue', 'analytics'],
        },
      },
    ];
  }

  async getMockAvailableFields(): Promise<FieldDefinition[]> {
    await new Promise(resolve => setTimeout(resolve, 300));

    return [
      {
        name: 'trip_id',
        label: 'Trip ID',
        dataType: DataType.STRING,
        table: 'trips',
        description: 'Unique identifier for the trip',
        isCalculated: false,
        aggregations: [AggregationType.COUNT, AggregationType.COUNT_DISTINCT],
      },
      {
        name: 'revenue',
        label: 'Revenue',
        dataType: DataType.CURRENCY,
        table: 'trips',
        description: 'Total revenue for the trip',
        isCalculated: false,
        aggregations: [AggregationType.SUM, AggregationType.AVERAGE, AggregationType.MIN, AggregationType.MAX],
        format: {
          type: 'currency' as any,
          currency: 'USD',
          decimals: 2,
        },
      },
      {
        name: 'distance',
        label: 'Distance (miles)',
        dataType: DataType.DECIMAL,
        table: 'trips',
        description: 'Total distance of the trip in miles',
        isCalculated: false,
        aggregations: [AggregationType.SUM, AggregationType.AVERAGE, AggregationType.MIN, AggregationType.MAX],
      },
      {
        name: 'driver_name',
        label: 'Driver Name',
        dataType: DataType.STRING,
        table: 'drivers',
        description: 'Name of the driver',
        isCalculated: false,
        aggregations: [AggregationType.COUNT, AggregationType.COUNT_DISTINCT],
      },
      {
        name: 'customer_name',
        label: 'Customer Name',
        dataType: DataType.STRING,
        table: 'customers',
        description: 'Name of the customer',
        isCalculated: false,
        aggregations: [AggregationType.COUNT, AggregationType.COUNT_DISTINCT],
      },
      {
        name: 'created_at',
        label: 'Created Date',
        dataType: DataType.DATE,
        table: 'trips',
        description: 'Date when the trip was created',
        isCalculated: false,
        aggregations: [AggregationType.COUNT, AggregationType.MIN, AggregationType.MAX],
        format: {
          type: 'date' as any,
          dateFormat: 'YYYY-MM-DD',
        },
      },
      {
        name: 'profit_margin',
        label: 'Profit Margin',
        dataType: DataType.PERCENTAGE,
        table: 'trips',
        description: 'Calculated profit margin percentage',
        isCalculated: true,
        formula: '(revenue - costs) / revenue * 100',
        aggregations: [AggregationType.AVERAGE, AggregationType.MIN, AggregationType.MAX],
        format: {
          type: 'percentage' as any,
          decimals: 1,
        },
      },
    ];
  }

  async getMockChartTypes(): Promise<ChartTypeDefinition[]> {
    await new Promise(resolve => setTimeout(resolve, 200));

    return [
      {
        type: ChartType.BAR,
        name: 'Bar Chart',
        description: 'Compare values across categories',
        icon: 'bar-chart',
        requiredFields: [
          {
            name: 'category',
            dataTypes: [DataType.STRING, DataType.DATE],
            minCount: 1,
            maxCount: 1,
          },
          {
            name: 'value',
            dataTypes: [DataType.NUMBER, DataType.CURRENCY, DataType.PERCENTAGE],
            minCount: 1,
            maxCount: 5,
          },
        ],
        optionalFields: [
          {
            name: 'series',
            dataTypes: [DataType.STRING],
            minCount: 0,
            maxCount: 1,
          },
        ],
        supportedAggregations: [
          AggregationType.SUM,
          AggregationType.COUNT,
          AggregationType.AVERAGE,
          AggregationType.MIN,
          AggregationType.MAX,
        ],
      },
      {
        type: ChartType.LINE,
        name: 'Line Chart',
        description: 'Show trends over time',
        icon: 'line-chart',
        requiredFields: [
          {
            name: 'x-axis',
            dataTypes: [DataType.DATE, DataType.DATETIME, DataType.NUMBER],
            minCount: 1,
            maxCount: 1,
          },
          {
            name: 'y-axis',
            dataTypes: [DataType.NUMBER, DataType.CURRENCY, DataType.PERCENTAGE],
            minCount: 1,
            maxCount: 3,
          },
        ],
        optionalFields: [],
        supportedAggregations: [
          AggregationType.SUM,
          AggregationType.AVERAGE,
          AggregationType.COUNT,
        ],
      },
      {
        type: ChartType.PIE,
        name: 'Pie Chart',
        description: 'Show proportions of a whole',
        icon: 'pie-chart',
        requiredFields: [
          {
            name: 'category',
            dataTypes: [DataType.STRING],
            minCount: 1,
            maxCount: 1,
          },
          {
            name: 'value',
            dataTypes: [DataType.NUMBER, DataType.CURRENCY, DataType.PERCENTAGE],
            minCount: 1,
            maxCount: 1,
          },
        ],
        optionalFields: [],
        supportedAggregations: [
          AggregationType.SUM,
          AggregationType.COUNT,
          AggregationType.AVERAGE,
        ],
      },
    ];
  }

  async getMockComponents(): Promise<ComponentDefinition[]> {
    await new Promise(resolve => setTimeout(resolve, 200));

    return [
      {
        type: ComponentType.KPI_CARD,
        name: 'KPI Card',
        description: 'Display a key performance indicator with trend',
        icon: 'trending-up',
        category: 'data' as any,
        defaultProps: {
          title: 'KPI Title',
          value: 0,
          change: 0,
          trend: 'stable',
          format: 'number',
        },
        configSchema: {
          properties: {
            title: {
              type: 'string',
              title: 'Title',
              description: 'The title of the KPI card',
              default: 'KPI Title',
            },
            format: {
              type: 'string',
              title: 'Format',
              description: 'How to format the value',
              enum: ['number', 'currency', 'percentage'],
              default: 'number',
            },
            showTrend: {
              type: 'boolean',
              title: 'Show Trend',
              description: 'Whether to show the trend indicator',
              default: true,
            },
          },
          required: ['title'],
        },
      },
      {
        type: ComponentType.TEXT,
        name: 'Text',
        description: 'Add formatted text content',
        icon: 'type',
        category: 'text' as any,
        defaultProps: {
          content: 'Enter your text here',
          fontSize: 14,
          fontWeight: 'normal',
          color: '#333333',
        },
        configSchema: {
          properties: {
            content: {
              type: 'string',
              title: 'Content',
              description: 'The text content',
              default: 'Enter your text here',
            },
            fontSize: {
              type: 'number',
              title: 'Font Size',
              description: 'Font size in pixels',
              minimum: 8,
              maximum: 72,
              default: 14,
            },
            fontWeight: {
              type: 'string',
              title: 'Font Weight',
              enum: ['normal', 'bold', 'lighter', 'bolder'],
              default: 'normal',
            },
          },
          required: ['content'],
        },
      },
    ];
  }
}

export const customReportsService = new CustomReportsService();
export default customReportsService;