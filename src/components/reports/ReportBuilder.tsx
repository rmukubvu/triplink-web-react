import React, { useState, useEffect, useCallback } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import {
  Plus,
  Trash2,
  Eye,
  Save,
  Download,
  Settings,
  BarChart3,
  PieChart,
  LineChart,
  Table,
  Type,
  Image,
  Layout,
  Filter,
  SortAsc,
  Palette,
  Grid,
  Move,
  Copy,
  Edit3
} from 'lucide-react';

import customReportsService from '../../services/customReportsService';
import {
  CustomReport,
  ReportConfiguration,
  FieldDefinition,
  ChartTypeDefinition,
  ComponentDefinition,
  ReportColumn,
  ChartConfiguration,
  ReportFilter,
  ChartType,
  ComponentType,
  DataType,
  FilterOperator,
  AggregationType,
  ReportType,
  ReportCategory
} from '../../types/customReports';

interface ReportBuilderProps {
  reportId?: string;
  onSave?: (report: CustomReport) => void;
  onCancel?: () => void;
}

interface DragItem {
  type: string;
  id: string;
  data: any;
}

const DRAG_TYPES = {
  FIELD: 'field',
  CHART: 'chart',
  COMPONENT: 'component',
  COLUMN: 'column',
  FILTER: 'filter',
};

const ReportBuilder: React.FC<ReportBuilderProps> = ({
  reportId,
  onSave,
  onCancel,
}) => {
  const [report, setReport] = useState<CustomReport | null>(null);
  const [availableFields, setAvailableFields] = useState<FieldDefinition[]>([]);
  const [availableCharts, setAvailableCharts] = useState<ChartTypeDefinition[]>([]);
  const [availableComponents, setAvailableComponents] = useState<ComponentDefinition[]>([]);
  const [previewMode, setPreviewMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('design');

  useEffect(() => {
    loadBuilderData();
  }, [reportId]);

  const loadBuilderData = async () => {
    setLoading(true);
    try {
      const [fields, charts, components] = await Promise.all([
        customReportsService.getMockAvailableFields(),
        customReportsService.getMockChartTypes(),
        customReportsService.getMockComponents(),
      ]);

      setAvailableFields(fields);
      setAvailableCharts(charts);
      setAvailableComponents(components);

      if (reportId) {
        const existingReport = await customReportsService.getReport(reportId);
        setReport(existingReport);
      } else {
        // Create new report
        setReport(createNewReport());
      }
    } catch (error) {
      console.error('Failed to load builder data:', error);
    } finally {
      setLoading(false);
    }
  };

  const createNewReport = (): CustomReport => ({
    id: '',
    name: 'New Report',
    description: '',
    type: ReportType.MIXED,
    category: ReportCategory.CUSTOM,
    createdBy: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPublic: false,
    isTemplate: false,
    tags: [],
    configuration: {
      dataSource: {
        type: 'database' as any,
        tables: [],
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
          orientation: 'portrait' as any,
          margins: { top: 20, right: 20, bottom: 20, left: 20 },
          showPageNumbers: true,
        },
        headerFooter: {},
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
      allowedUsers: [],
      allowedRoles: [],
      permissions: [],
    },
    metadata: {
      version: 1,
      size: 0,
      dependencies: [],
    },
  });

  const updateReport = (updates: Partial<CustomReport>) => {
    if (!report) return;
    setReport({ ...report, ...updates });
  };

  const updateConfiguration = (updates: Partial<ReportConfiguration>) => {
    if (!report) return;
    setReport({
      ...report,
      configuration: { ...report.configuration, ...updates },
    });
  };

  const addColumn = (field: FieldDefinition) => {
    if (!report) return;

    const newColumn: ReportColumn = {
      id: `col-${Date.now()}`,
      field: field.name,
      label: field.label,
      dataType: field.dataType,
      alignment: 'left' as any,
      isVisible: true,
      isGroupable: true,
      isSortable: true,
      format: field.format,
    };

    updateConfiguration({
      columns: [...report.configuration.columns, newColumn],
    });
  };

  const removeColumn = (columnId: string) => {
    if (!report) return;
    updateConfiguration({
      columns: report.configuration.columns.filter(col => col.id !== columnId),
    });
  };

  const addChart = (chartType: ChartType) => {
    if (!report) return;

    const newChart: ChartConfiguration = {
      id: `chart-${Date.now()}`,
      type: chartType,
      title: `New ${chartType} Chart`,
      position: { x: 0, y: 0, width: 12, height: 6 },
      size: { width: 800, height: 400, responsive: true },
      dataConfig: {
        xAxis: '',
        yAxis: [],
        aggregation: AggregationType.SUM,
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
    };

    updateConfiguration({
      charts: [...report.configuration.charts, newChart],
    });
  };

  const removeChart = (chartId: string) => {
    if (!report) return;
    updateConfiguration({
      charts: report.configuration.charts.filter(chart => chart.id !== chartId),
    });
  };

  const addFilter = (field: FieldDefinition) => {
    if (!report) return;

    const newFilter: ReportFilter = {
      id: `filter-${Date.now()}`,
      field: field.name,
      operator: FilterOperator.EQUALS,
      value: '',
      dataType: field.dataType,
      isRequired: false,
      isUserEditable: true,
      label: field.label,
    };

    updateConfiguration({
      filters: [...report.configuration.filters, newFilter],
    });
  };

  const removeFilter = (filterId: string) => {
    if (!report) return;
    updateConfiguration({
      filters: report.configuration.filters.filter(filter => filter.id !== filterId),
    });
  };

  const handleSave = async () => {
    if (!report) return;

    try {
      setLoading(true);
      let savedReport: CustomReport;

      if (reportId) {
        savedReport = await customReportsService.updateReport(reportId, report);
      } else {
        savedReport = await customReportsService.createReport(report);
      }

      setReport(savedReport);
      onSave?.(savedReport);
    } catch (error) {
      console.error('Failed to save report:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePreview = async () => {
    if (!report) return;

    try {
      setLoading(true);
      const previewData = await customReportsService.previewReport(report.configuration);
      console.log('Preview data:', previewData);
      setPreviewMode(true);
    } catch (error) {
      console.error('Failed to generate preview:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !report) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading report builder...</p>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-gray-600">Failed to load report builder</p>
      </div>
    );
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="border-b bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Input
                value={report.name}
                onChange={(e) => updateReport({ name: e.target.value })}
                className="text-lg font-semibold border-none p-0 h-auto"
                placeholder="Report Name"
              />
              <Badge variant="outline">{report.type}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={handlePreview}
                disabled={loading}
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
              <Button
                onClick={handleSave}
                disabled={loading}
              >
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
              {onCancel && (
                <Button variant="outline" onClick={onCancel}>
                  Cancel
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex">
          {/* Sidebar - Components Palette */}
          <div className="w-80 border-r bg-gray-50 overflow-y-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
              <TabsList className="grid w-full grid-cols-4 m-2">
                <TabsTrigger value="fields">Fields</TabsTrigger>
                <TabsTrigger value="charts">Charts</TabsTrigger>
                <TabsTrigger value="filters">Filters</TabsTrigger>
                <TabsTrigger value="style">Style</TabsTrigger>
              </TabsList>

              <TabsContent value="fields" className="p-4 space-y-2">
                <h3 className="font-semibold mb-3">Available Fields</h3>
                {availableFields.map((field) => (
                  <FieldItem key={field.name} field={field} onAdd={addColumn} />
                ))}
              </TabsContent>

              <TabsContent value="charts" className="p-4 space-y-2">
                <h3 className="font-semibold mb-3">Chart Types</h3>
                {availableCharts.map((chart) => (
                  <ChartItem key={chart.type} chart={chart} onAdd={addChart} />
                ))}
              </TabsContent>

              <TabsContent value="filters" className="p-4 space-y-2">
                <h3 className="font-semibold mb-3">Add Filters</h3>
                {availableFields.map((field) => (
                  <FilterItem key={field.name} field={field} onAdd={addFilter} />
                ))}
              </TabsContent>

              <TabsContent value="style" className="p-4 space-y-4">
                <h3 className="font-semibold mb-3">Styling Options</h3>
                <div className="space-y-4">
                  <div>
                    <Label>Theme</Label>
                    <Select
                      value={report.configuration.styling.theme}
                      onValueChange={(value) => updateConfiguration({
                        styling: {
                          ...report.configuration.styling,
                          theme: value as any,
                        },
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">Default</SelectItem>
                        <SelectItem value="corporate">Corporate</SelectItem>
                        <SelectItem value="modern">Modern</SelectItem>
                        <SelectItem value="minimal">Minimal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Primary Color</Label>
                    <Input
                      type="color"
                      value={report.configuration.styling.colors.primary}
                      onChange={(e) => updateConfiguration({
                        styling: {
                          ...report.configuration.styling,
                          colors: {
                            ...report.configuration.styling.colors,
                            primary: e.target.value,
                          },
                        },
                      })}
                    />
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Main Canvas */}
          <div className="flex-1 p-6 overflow-y-auto">
            <ReportCanvas
              report={report}
              onUpdateReport={setReport}
              onRemoveColumn={removeColumn}
              onRemoveChart={removeChart}
              onRemoveFilter={removeFilter}
            />
          </div>
        </div>
      </div>
    </DndProvider>
  );
};

// Field Item Component
interface FieldItemProps {
  field: FieldDefinition;
  onAdd: (field: FieldDefinition) => void;
}

const FieldItem: React.FC<FieldItemProps> = ({ field, onAdd }) => {
  const [{ isDragging }, drag] = useDrag({
    type: DRAG_TYPES.FIELD,
    item: { type: DRAG_TYPES.FIELD, id: field.name, data: field },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const getFieldIcon = (dataType: DataType) => {
    switch (dataType) {
      case DataType.STRING:
        return <Type className="h-4 w-4" />;
      case DataType.NUMBER:
      case DataType.CURRENCY:
        return <BarChart3 className="h-4 w-4" />;
      case DataType.DATE:
        return <Grid className="h-4 w-4" />;
      default:
        return <Type className="h-4 w-4" />;
    }
  };

  return (
    <div
      ref={drag}
      className={`p-3 border rounded-lg cursor-move hover:bg-white transition-colors ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {getFieldIcon(field.dataType)}
          <div>
            <p className="font-medium text-sm">{field.label}</p>
            <p className="text-xs text-gray-500">{field.dataType}</p>
          </div>
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onAdd(field)}
        >
          <Plus className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
};

// Chart Item Component
interface ChartItemProps {
  chart: ChartTypeDefinition;
  onAdd: (chartType: ChartType) => void;
}

const ChartItem: React.FC<ChartItemProps> = ({ chart, onAdd }) => {
  const getChartIcon = (type: ChartType) => {
    switch (type) {
      case ChartType.BAR:
        return <BarChart3 className="h-4 w-4" />;
      case ChartType.LINE:
        return <LineChart className="h-4 w-4" />;
      case ChartType.PIE:
        return <PieChart className="h-4 w-4" />;
      default:
        return <BarChart3 className="h-4 w-4" />;
    }
  };

  return (
    <div className="p-3 border rounded-lg hover:bg-white transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {getChartIcon(chart.type)}
          <div>
            <p className="font-medium text-sm">{chart.name}</p>
            <p className="text-xs text-gray-500">{chart.description}</p>
          </div>
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onAdd(chart.type)}
        >
          <Plus className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
};

// Filter Item Component
interface FilterItemProps {
  field: FieldDefinition;
  onAdd: (field: FieldDefinition) => void;
}

const FilterItem: React.FC<FilterItemProps> = ({ field, onAdd }) => {
  return (
    <div className="p-3 border rounded-lg hover:bg-white transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          <div>
            <p className="font-medium text-sm">{field.label}</p>
            <p className="text-xs text-gray-500">{field.dataType}</p>
          </div>
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onAdd(field)}
        >
          <Plus className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
};

// Report Canvas Component
interface ReportCanvasProps {
  report: CustomReport;
  onUpdateReport: (report: CustomReport) => void;
  onRemoveColumn: (columnId: string) => void;
  onRemoveChart: (chartId: string) => void;
  onRemoveFilter: (filterId: string) => void;
}

const ReportCanvas: React.FC<ReportCanvasProps> = ({
  report,
  onUpdateReport,
  onRemoveColumn,
  onRemoveChart,
  onRemoveFilter,
}) => {
  const [{ isOver }, drop] = useDrop({
    accept: [DRAG_TYPES.FIELD, DRAG_TYPES.CHART, DRAG_TYPES.COMPONENT],
    drop: (item: DragItem) => {
      console.log('Dropped item:', item);
      // Handle drop logic here
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      ref={drop}
      className={`min-h-96 border-2 border-dashed rounded-lg p-6 ${
        isOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
      }`}
    >
      <div className="space-y-6">
        {/* Report Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Report Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Report Type</Label>
                <Select
                  value={report.type}
                  onValueChange={(value) => onUpdateReport({ ...report, type: value as ReportType })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tabular">Tabular</SelectItem>
                    <SelectItem value="chart">Chart</SelectItem>
                    <SelectItem value="dashboard">Dashboard</SelectItem>
                    <SelectItem value="mixed">Mixed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Category</Label>
                <Select
                  value={report.category}
                  onValueChange={(value) => onUpdateReport({ ...report, category: value as ReportCategory })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="financial">Financial</SelectItem>
                    <SelectItem value="operational">Operational</SelectItem>
                    <SelectItem value="fleet">Fleet</SelectItem>
                    <SelectItem value="customer">Customer</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Description</Label>
              <Input
                value={report.description}
                onChange={(e) => onUpdateReport({ ...report, description: e.target.value })}
                placeholder="Enter report description"
              />
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        {report.configuration.filters.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters ({report.configuration.filters.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {report.configuration.filters.map((filter) => (
                  <div key={filter.id} className="flex items-center justify-between p-2 border rounded">
                    <span className="font-medium">{filter.label}</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onRemoveFilter(filter.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Columns */}
        {report.configuration.columns.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Table className="h-5 w-5" />
                Columns ({report.configuration.columns.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {report.configuration.columns.map((column) => (
                  <div key={column.id} className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <span className="font-medium">{column.label}</span>
                      <Badge variant="outline" className="ml-2">{column.dataType}</Badge>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onRemoveColumn(column.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Charts */}
        {report.configuration.charts.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Charts ({report.configuration.charts.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {report.configuration.charts.map((chart) => (
                  <div key={chart.id} className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <span className="font-medium">{chart.title}</span>
                      <Badge variant="outline" className="ml-2">{chart.type}</Badge>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onRemoveChart(chart.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Empty State */}
        {report.configuration.columns.length === 0 && 
         report.configuration.charts.length === 0 && 
         report.configuration.filters.length === 0 && (
          <div className="text-center py-12">
            <Layout className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Start Building Your Report</h3>
            <p className="text-gray-500 mb-4">
              Drag and drop fields, charts, and components from the sidebar to build your report.
            </p>
            <div className="flex justify-center gap-2">
              <Badge variant="outline">Drag fields to add columns</Badge>
              <Badge variant="outline">Drag charts to add visualizations</Badge>
              <Badge variant="outline">Drag filters to add interactivity</Badge>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportBuilder;