import React, { useState, useEffect, useCallback } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Badge } from '../../components/ui/badge';
import { Separator } from '../../components/ui/separator';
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
  Edit3,
  TrendingUp,
  Monitor,
  Gauge,
  List,
  Map,
  Calendar,
  Share2,
  Users
} from 'lucide-react';

import customReportsService from '../../services/customReportsService';
import {
  CustomDashboard,
  DashboardWidget,
  DashboardFilter,
  FieldDefinition,
  ChartTypeDefinition,
  ComponentDefinition,
  DashboardCategory,
  DashboardLayoutType,
  WidgetType,
  FilterType,
  DataType,
  ChartType,
  AggregationType,
  ComponentType,
  FilterArea,
  DashboardTheme,
  WidgetTheme,
  DisplayMode,
  ActionType
} from '../../types/customReports';

interface CustomDashboardBuilderProps {
  dashboardId?: string;
  onSave?: (dashboard: CustomDashboard) => void;
  onCancel?: () => void;
}

interface DragItem {
  type: string;
  id: string;
  data: any;
}

const DRAG_TYPES = {
  WIDGET: 'widget',
  COMPONENT: 'component',
  FILTER: 'filter',
  FIELD: 'field',
};

const CustomDashboardBuilder: React.FC<CustomDashboardBuilderProps> = ({
  dashboardId,
  onSave,
  onCancel,
}) => {
  const [dashboard, setDashboard] = useState<CustomDashboard | null>(null);
  const [availableFields, setAvailableFields] = useState<FieldDefinition[]>([]);
  const [availableCharts, setAvailableCharts] = useState<ChartTypeDefinition[]>([]);
  const [availableComponents, setAvailableComponents] = useState<ComponentDefinition[]>([]);
  const [previewMode, setPreviewMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('widgets');

  useEffect(() => {
    loadBuilderData();
  }, [dashboardId]);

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

      if (dashboardId) {
        const existingDashboard = await customReportsService.getDashboard(dashboardId);
        setDashboard(existingDashboard);
      } else {
        // Create new dashboard
        setDashboard(createNewDashboard());
      }
    } catch (error) {
      console.error('Failed to load builder data:', error);
    } finally {
      setLoading(false);
    }
  };

  const createNewDashboard = (): CustomDashboard => ({
    id: '',
    name: 'New Dashboard',
    description: '',
    category: DashboardCategory.CUSTOM,
    createdBy: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPublic: false,
    isTemplate: false,
    tags: [],
    layout: {
      type: DashboardLayoutType.GRID,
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
    widgets: [],
    filters: [],
    sharing: {
      isPublic: false,
      allowedUsers: [],
      allowedRoles: [],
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
      autoRefresh: false,
      refreshInterval: 300,
      showFilters: true,
      showExportButton: true,
      showShareButton: true,
      allowFullscreen: true,
      theme: DashboardTheme.LIGHT,
      timezone: 'America/New_York',
    },
    metadata: {
      version: 1,
      viewCount: 0,
      favoriteCount: 0,
      widgetCount: 0,
      dataSourceCount: 0,
      dependencies: [],
    },
  });

  const updateDashboard = (updates: Partial<CustomDashboard>) => {
    if (!dashboard) return;
    setDashboard({ ...dashboard, ...updates });
  };

  const addWidget = (widgetType: WidgetType, chartType?: ChartType) => {
    if (!dashboard) return;

    const newWidget: DashboardWidget = {
      id: `widget-${Date.now()}`,
      type: widgetType,
      title: getWidgetTitle(widgetType),
      position: findNextAvailablePosition(),
      size: getDefaultWidgetSize(widgetType),
      configuration: {
        displayMode: getDefaultDisplayMode(widgetType),
        showHeader: true,
        showFooter: false,
        chartType: chartType,
      },
      dataSource: {
        type: 'api' as any,
        caching: { enabled: true, ttl: 3600, refreshOnSchedule: false },
      },
      styling: {
        theme: WidgetTheme.DEFAULT,
        colors: ['#0088FE', '#00C49F', '#FFBB28'],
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
        clickAction: { type: ActionType.NONE },
        hoverAction: { type: ActionType.NONE, showTooltip: true },
        drillDownConfig: { enabled: false, levels: [], returnToParent: false },
      },
      refreshSettings: {
        autoRefresh: true,
        interval: 3600,
        refreshOnLoad: true,
        refreshOnFilter: true,
      },
    };

    updateDashboard({
      widgets: [...dashboard.widgets, newWidget],
      metadata: {
        ...dashboard.metadata,
        widgetCount: dashboard.widgets.length + 1,
      },
    });
  };

  const removeWidget = (widgetId: string) => {
    if (!dashboard) return;
    updateDashboard({
      widgets: dashboard.widgets.filter(widget => widget.id !== widgetId),
      metadata: {
        ...dashboard.metadata,
        widgetCount: dashboard.widgets.length - 1,
      },
    });
  };

  const updateWidget = (widgetId: string, updates: Partial<DashboardWidget>) => {
    if (!dashboard) return;
    updateDashboard({
      widgets: dashboard.widgets.map(widget =>
        widget.id === widgetId ? { ...widget, ...updates } : widget
      ),
    });
  };

  const addFilter = (field: FieldDefinition) => {
    if (!dashboard) return;

    const newFilter: DashboardFilter = {
      id: `filter-${Date.now()}`,
      name: field.name,
      label: field.label,
      type: getFilterTypeForDataType(field.dataType),
      dataType: field.dataType,
      source: {
        type: 'static' as any,
        staticValues: [],
      },
      isGlobal: true,
      affectedWidgets: dashboard.widgets.map(w => w.id),
      position: {
        area: FilterArea.TOP,
        order: dashboard.filters.length + 1,
      },
      styling: {
        width: 200,
        inline: true,
      },
    };

    updateDashboard({
      filters: [...dashboard.filters, newFilter],
    });
  };

  const removeFilter = (filterId: string) => {
    if (!dashboard) return;
    updateDashboard({
      filters: dashboard.filters.filter(filter => filter.id !== filterId),
    });
  };

  const getWidgetTitle = (type: WidgetType): string => {
    switch (type) {
      case WidgetType.KPI:
        return 'KPI Card';
      case WidgetType.CHART:
        return 'Chart Widget';
      case WidgetType.TABLE:
        return 'Data Table';
      case WidgetType.GAUGE:
        return 'Gauge';
      case WidgetType.METRIC:
        return 'Metric';
      case WidgetType.TEXT:
        return 'Text Widget';
      case WidgetType.MAP:
        return 'Map Widget';
      case WidgetType.LIST:
        return 'List Widget';
      default:
        return 'New Widget';
    }
  };

  const getDefaultWidgetSize = (type: WidgetType) => {
    switch (type) {
      case WidgetType.KPI:
      case WidgetType.METRIC:
        return { width: 3, height: 2, minWidth: 2, minHeight: 1 };
      case WidgetType.GAUGE:
        return { width: 4, height: 4, minWidth: 3, minHeight: 3 };
      case WidgetType.CHART:
        return { width: 6, height: 4, minWidth: 4, minHeight: 3 };
      case WidgetType.TABLE:
        return { width: 8, height: 5, minWidth: 6, minHeight: 4 };
      case WidgetType.TEXT:
        return { width: 4, height: 2, minWidth: 2, minHeight: 1 };
      case WidgetType.MAP:
        return { width: 8, height: 6, minWidth: 6, minHeight: 4 };
      default:
        return { width: 4, height: 3, minWidth: 3, minHeight: 2 };
    }
  };

  const getDefaultDisplayMode = (type: WidgetType): DisplayMode => {
    switch (type) {
      case WidgetType.KPI:
      case WidgetType.METRIC:
        return DisplayMode.CARD;
      case WidgetType.CHART:
        return DisplayMode.CHART;
      case WidgetType.TABLE:
        return DisplayMode.TABLE;
      default:
        return DisplayMode.CARD;
    }
  };

  const getFilterTypeForDataType = (dataType: DataType): FilterType => {
    switch (dataType) {
      case DataType.DATE:
      case DataType.DATETIME:
        return FilterType.DATE_RANGE;
      case DataType.NUMBER:
      case DataType.INTEGER:
      case DataType.DECIMAL:
      case DataType.CURRENCY:
        return FilterType.NUMBER_RANGE;
      case DataType.BOOLEAN:
        return FilterType.CHECKBOX;
      default:
        return FilterType.SELECT;
    }
  };

  const findNextAvailablePosition = () => {
    if (!dashboard) return { x: 0, y: 0, row: 0, column: 0 };

    const positions = dashboard.widgets.map(w => ({
      x: w.position.x,
      y: w.position.y,
      width: w.size.width,
      height: w.size.height,
    }));

    // Simple algorithm to find next available position
    let row = 0;
    let column = 0;

    while (true) {
      const isOccupied = positions.some(pos =>
        column < pos.x + pos.width &&
        column + 4 > pos.x &&
        row < pos.y + pos.height &&
        row + 3 > pos.y
      );

      if (!isOccupied) {
        return { x: column, y: row, row, column };
      }

      column += 4;
      if (column >= dashboard.layout.columns) {
        column = 0;
        row += 3;
      }
    }
  };

  const handleSave = async () => {
    if (!dashboard) return;

    try {
      setLoading(true);
      let savedDashboard: CustomDashboard;

      if (dashboardId) {
        savedDashboard = await customReportsService.updateDashboard(dashboardId, dashboard);
      } else {
        savedDashboard = await customReportsService.createDashboard(dashboard);
      }

      setDashboard(savedDashboard);
      onSave?.(savedDashboard);
    } catch (error) {
      console.error('Failed to save dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePreview = () => {
    setPreviewMode(true);
  };

  if (loading && !dashboard) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard builder...</p>
        </div>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-gray-600">Failed to load dashboard builder</p>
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
                value={dashboard.name}
                onChange={(e) => updateDashboard({ name: e.target.value })}
                className="text-lg font-semibold border-none p-0 h-auto"
                placeholder="Dashboard Name"
              />
              <Badge variant="outline">{dashboard.category}</Badge>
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
          {/* Sidebar - Widget Palette */}
          <div className="w-80 border-r bg-gray-50 overflow-y-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
              <TabsList className="grid w-full grid-cols-4 m-2">
                <TabsTrigger value="widgets">Widgets</TabsTrigger>
                <TabsTrigger value="filters">Filters</TabsTrigger>
                <TabsTrigger value="layout">Layout</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="widgets" className="p-4 space-y-2">
                <h3 className="font-semibold mb-3">Widget Types</h3>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">KPI & Metrics</h4>
                    <div className="space-y-2">
                      <WidgetTypeItem
                        type={WidgetType.KPI}
                        name="KPI Card"
                        description="Key performance indicator with trends"
                        icon={<TrendingUp className="h-4 w-4" />}
                        onAdd={() => addWidget(WidgetType.KPI)}
                      />
                      <WidgetTypeItem
                        type={WidgetType.METRIC}
                        name="Metric"
                        description="Simple numeric display"
                        icon={<Monitor className="h-4 w-4" />}
                        onAdd={() => addWidget(WidgetType.METRIC)}
                      />
                      <WidgetTypeItem
                        type={WidgetType.GAUGE}
                        name="Gauge"
                        description="Progress indicator gauge"
                        icon={<Gauge className="h-4 w-4" />}
                        onAdd={() => addWidget(WidgetType.GAUGE)}
                      />
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Charts</h4>
                    <div className="space-y-2">
                      {availableCharts.map((chart) => (
                        <ChartWidgetItem
                          key={chart.type}
                          chart={chart}
                          onAdd={(chartType) => addWidget(WidgetType.CHART, chartType)}
                        />
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Data & Content</h4>
                    <div className="space-y-2">
                      <WidgetTypeItem
                        type={WidgetType.TABLE}
                        name="Data Table"
                        description="Tabular data display"
                        icon={<Table className="h-4 w-4" />}
                        onAdd={() => addWidget(WidgetType.TABLE)}
                      />
                      <WidgetTypeItem
                        type={WidgetType.LIST}
                        name="List"
                        description="Simple list display"
                        icon={<List className="h-4 w-4" />}
                        onAdd={() => addWidget(WidgetType.LIST)}
                      />
                      <WidgetTypeItem
                        type={WidgetType.TEXT}
                        name="Text"
                        description="Rich text content"
                        icon={<Type className="h-4 w-4" />}
                        onAdd={() => addWidget(WidgetType.TEXT)}
                      />
                      <WidgetTypeItem
                        type={WidgetType.MAP}
                        name="Map"
                        description="Geographic visualization"
                        icon={<Map className="h-4 w-4" />}
                        onAdd={() => addWidget(WidgetType.MAP)}
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="filters" className="p-4 space-y-2">
                <h3 className="font-semibold mb-3">Dashboard Filters</h3>
                {availableFields.map((field) => (
                  <FilterItem key={field.name} field={field} onAdd={addFilter} />
                ))}
              </TabsContent>

              <TabsContent value="layout" className="p-4 space-y-4">
                <h3 className="font-semibold mb-3">Layout Settings</h3>
                <div className="space-y-4">
                  <div>
                    <Label>Layout Type</Label>
                    <Select
                      value={dashboard.layout.type}
                      onValueChange={(value) => updateDashboard({
                        layout: { ...dashboard.layout, type: value as DashboardLayoutType },
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="grid">Grid</SelectItem>
                        <SelectItem value="freeform">Freeform</SelectItem>
                        <SelectItem value="template">Template</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Grid Columns</Label>
                    <Input
                      type="number"
                      value={dashboard.layout.columns}
                      onChange={(e) => updateDashboard({
                        layout: { ...dashboard.layout, columns: parseInt(e.target.value) || 12 },
                      })}
                      min={6}
                      max={24}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="responsive"
                      checked={dashboard.layout.responsive}
                      onChange={(e) => updateDashboard({
                        layout: { ...dashboard.layout, responsive: e.target.checked },
                      })}
                    />
                    <Label htmlFor="responsive">Responsive Layout</Label>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="settings" className="p-4 space-y-4">
                <h3 className="font-semibold mb-3">Dashboard Settings</h3>
                <div className="space-y-4">
                  <div>
                    <Label>Theme</Label>
                    <Select
                      value={dashboard.settings.theme}
                      onValueChange={(value) => updateDashboard({
                        settings: { ...dashboard.settings, theme: value as DashboardTheme },
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="auto">Auto</SelectItem>
                        <SelectItem value="custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="autoRefresh"
                      checked={dashboard.settings.autoRefresh}
                      onChange={(e) => updateDashboard({
                        settings: { ...dashboard.settings, autoRefresh: e.target.checked },
                      })}
                    />
                    <Label htmlFor="autoRefresh">Auto Refresh</Label>
                  </div>
                  {dashboard.settings.autoRefresh && (
                    <div>
                      <Label>Refresh Interval (seconds)</Label>
                      <Input
                        type="number"
                        value={dashboard.settings.refreshInterval}
                        onChange={(e) => updateDashboard({
                          settings: { ...dashboard.settings, refreshInterval: parseInt(e.target.value) || 300 },
                        })}
                        min={30}
                        max={3600}
                      />
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="showExportButton"
                      checked={dashboard.settings.showExportButton}
                      onChange={(e) => updateDashboard({
                        settings: { ...dashboard.settings, showExportButton: e.target.checked },
                      })}
                    />
                    <Label htmlFor="showExportButton">Show Export Button</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="showShareButton"
                      checked={dashboard.settings.showShareButton}
                      onChange={(e) => updateDashboard({
                        settings: { ...dashboard.settings, showShareButton: e.target.checked },
                      })}
                    />
                    <Label htmlFor="showShareButton">Show Share Button</Label>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-semibold mb-3">Sharing Options</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="isPublic"
                        checked={dashboard.sharing.isPublic}
                        onChange={(e) => updateDashboard({
                          sharing: { ...dashboard.sharing, isPublic: e.target.checked },
                        })}
                      />
                      <Label htmlFor="isPublic">Make Public</Label>
                    </div>
                    {dashboard.sharing.embedSettings && (
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="enableEmbed"
                          checked={dashboard.sharing.embedSettings.enabled}
                          onChange={(e) => updateDashboard({
                            sharing: {
                              ...dashboard.sharing,
                              embedSettings: {
                                ...dashboard.sharing.embedSettings,
                                enabled: e.target.checked,
                              },
                            },
                          })}
                        />
                        <Label htmlFor="enableEmbed">Enable Embedding</Label>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Main Canvas */}
          <div className="flex-1 p-6 overflow-y-auto">
            <DashboardCanvas
              dashboard={dashboard}
              onUpdateDashboard={setDashboard}
              onRemoveWidget={removeWidget}
              onUpdateWidget={updateWidget}
              onRemoveFilter={removeFilter}
            />
          </div>
        </div>
      </div>
    </DndProvider>
  );
};

// Widget Type Item Component
interface WidgetTypeItemProps {
  type: WidgetType;
  name: string;
  description: string;
  icon: React.ReactNode;
  onAdd: () => void;
}

const WidgetTypeItem: React.FC<WidgetTypeItemProps> = ({ type, name, description, icon, onAdd }) => {
  const [{ isDragging }, drag] = useDrag({
    type: DRAG_TYPES.WIDGET,
    item: { type: DRAG_TYPES.WIDGET, id: type, data: { type } },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={drag}
      className={`p-3 border rounded-lg cursor-move hover:bg-white transition-colors ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon}
          <div>
            <p className="font-medium text-sm">{name}</p>
            <p className="text-xs text-gray-500">{description}</p>
          </div>
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={onAdd}
        >
          <Plus className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
};

// Chart Widget Item Component
interface ChartWidgetItemProps {
  chart: ChartTypeDefinition;
  onAdd: (chartType: ChartType) => void;
}

const ChartWidgetItem: React.FC<ChartWidgetItemProps> = ({ chart, onAdd }) => {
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

// Dashboard Canvas Component
interface DashboardCanvasProps {
  dashboard: CustomDashboard;
  onUpdateDashboard: (dashboard: CustomDashboard) => void;
  onRemoveWidget: (widgetId: string) => void;
  onUpdateWidget: (widgetId: string, updates: Partial<DashboardWidget>) => void;
  onRemoveFilter: (filterId: string) => void;
}

const DashboardCanvas: React.FC<DashboardCanvasProps> = ({
  dashboard,
  onUpdateDashboard,
  onRemoveWidget,
  onUpdateWidget,
  onRemoveFilter,
}) => {
  const [{ isOver }, drop] = useDrop({
    accept: [DRAG_TYPES.WIDGET, DRAG_TYPES.COMPONENT, DRAG_TYPES.FILTER],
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
        {/* Dashboard Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Dashboard Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Category</Label>
                <Select
                  value={dashboard.category}
                  onValueChange={(value) => onUpdateDashboard({ ...dashboard, category: value as DashboardCategory })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="executive">Executive</SelectItem>
                    <SelectItem value="operational">Operational</SelectItem>
                    <SelectItem value="financial">Financial</SelectItem>
                    <SelectItem value="fleet">Fleet</SelectItem>
                    <SelectItem value="driver">Driver</SelectItem>
                    <SelectItem value="customer">Customer</SelectItem>
                    <SelectItem value="analytics">Analytics</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isTemplate"
                  checked={dashboard.isTemplate}
                  onChange={(e) => onUpdateDashboard({ ...dashboard, isTemplate: e.target.checked })}
                />
                <Label htmlFor="isTemplate">Save as Template</Label>
              </div>
            </div>
            <div>
              <Label>Description</Label>
              <Input
                value={dashboard.description}
                onChange={(e) => onUpdateDashboard({ ...dashboard, description: e.target.value })}
                placeholder="Enter dashboard description"
              />
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        {dashboard.filters.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Dashboard Filters ({dashboard.filters.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {dashboard.filters.map((filter) => (
                  <div key={filter.id} className="flex items-center justify-between p-2 border rounded">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{filter.label}</span>
                      <Badge variant="outline">{filter.type}</Badge>
                      {filter.isGlobal && <Badge variant="secondary">Global</Badge>}
                    </div>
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

        {/* Widgets */}
        {dashboard.widgets.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layout className="h-5 w-5" />
                Dashboard Widgets ({dashboard.widgets.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {dashboard.widgets.map((widget) => (
                  <WidgetPreview
                    key={widget.id}
                    widget={widget}
                    onUpdate={(updates) => onUpdateWidget(widget.id, updates)}
                    onRemove={() => onRemoveWidget(widget.id)}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Empty State */}
        {dashboard.widgets.length === 0 && dashboard.filters.length === 0 && (
          <div className="text-center py-12">
            <Layout className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Start Building Your Dashboard</h3>
            <p className="text-gray-500 mb-4">
              Drag and drop widgets from the sidebar to build your dashboard.
            </p>
            <div className="flex justify-center gap-2 flex-wrap">
              <Badge variant="outline">Drag widgets to add visualizations</Badge>
              <Badge variant="outline">Drag filters to add interactivity</Badge>
              <Badge variant="outline">Configure layout and styling</Badge>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Widget Preview Component
interface WidgetPreviewProps {
  widget: DashboardWidget;
  onUpdate: (updates: Partial<DashboardWidget>) => void;
  onRemove: () => void;
}

const WidgetPreview: React.FC<WidgetPreviewProps> = ({ widget, onUpdate, onRemove }) => {
  const getWidgetIcon = (type: WidgetType) => {
    switch (type) {
      case WidgetType.KPI:
        return <TrendingUp className="h-4 w-4" />;
      case WidgetType.CHART:
        return <BarChart3 className="h-4 w-4" />;
      case WidgetType.TABLE:
        return <Table className="h-4 w-4" />;
      case WidgetType.GAUGE:
        return <Gauge className="h-4 w-4" />;
      case WidgetType.METRIC:
        return <Monitor className="h-4 w-4" />;
      case WidgetType.TEXT:
        return <Type className="h-4 w-4" />;
      case WidgetType.MAP:
        return <Map className="h-4 w-4" />;
      case WidgetType.LIST:
        return <List className="h-4 w-4" />;
      default:
        return <Layout className="h-4 w-4" />;
    }
  };

  return (
    <div className="border rounded-lg p-3 bg-white">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {getWidgetIcon(widget.type)}
          <span className="font-medium text-sm">{widget.title}</span>
        </div>
        <div className="flex items-center gap-1">
          <Button size="sm" variant="ghost" onClick={() => {}}>
            <Edit3 className="h-3 w-3" />
          </Button>
          <Button size="sm" variant="ghost" onClick={onRemove}>
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </div>
      <div className="text-xs text-gray-500 space-y-1">
        <div>Type: {widget.type}</div>
        <div>Size: {widget.size.width}x{widget.size.height}</div>
        <div>Position: ({widget.position.x}, {widget.position.y})</div>
        {widget.configuration.chartType && (
          <div>Chart: {widget.configuration.chartType}</div>
        )}
      </div>
    </div>
  );
};

export default CustomDashboardBuilder;