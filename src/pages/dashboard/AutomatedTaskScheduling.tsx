import React, { useState, useEffect } from 'react';
import {
  Clock,
  Plus,
  Edit3,
  Trash2,
  Copy,
  Eye,
  Play,
  Pause,
  RefreshCw,
  Settings,
  Search,
  Filter,
  Save,
  X,
  Calendar,
  CheckCircle,
  XCircle,
  AlertTriangle,
  User,
  Bell,
  Activity,
  Target,
  Zap,
  RotateCcw,
  FastForward,
  Layers,
  Database,
  Mail,
  Webhook,
  FileText,
  Hash,
  ArrowRight,
  Timer
} from 'lucide-react';

interface ScheduledTask {
  id: string;
  name: string;
  description: string;
  type: 'data_sync' | 'report_generation' | 'notification' | 'maintenance' | 'backup' | 'cleanup' | 'analysis' | 'custom';
  category: 'system' | 'business' | 'maintenance' | 'reporting' | 'integration';
  schedule: TaskSchedule;
  action: TaskAction;
  isActive: boolean;
  priority: 'low' | 'normal' | 'high' | 'critical';
  dependencies: string[];
  retryConfig: {
    maxRetries: number;
    retryDelay: number;
    backoffStrategy: 'linear' | 'exponential';
  };
  timeouts: {
    executionTimeout: number;
    warningTimeout: number;
  };
  metadata: {
    executionCount: number;
    lastExecution: string | null;
    nextExecution: string | null;
    averageExecutionTime: number;
    successRate: number;
    failureCount: number;
    lastFailure: string | null;
  };
  notifications: {
    onSuccess: boolean;
    onFailure: boolean;
    onTimeout: boolean;
    recipients: string[];
  };
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  tags: string[];
}

interface TaskSchedule {
  type: 'once' | 'recurring' | 'cron';
  startDate: string;
  endDate?: string;
  frequency?: 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly';
  interval?: number;
  daysOfWeek?: number[];
  daysOfMonth?: number[];
  monthsOfYear?: number[];
  cronExpression?: string;
  timezone: string;
  executionWindow?: {
    start: string;
    end: string;
  };
}

interface TaskAction {
  type: 'http_request' | 'database_query' | 'email' | 'file_operation' | 'script_execution' | 'api_call' | 'webhook' | 'report_generation';
  config: Record<string, any>;
  inputParameters: TaskParameter[];
  outputMapping?: Record<string, string>;
}

interface TaskParameter {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'date' | 'json';
  required: boolean;
  defaultValue?: any;
  description: string;
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    enum?: any[];
  };
}

interface TaskExecution {
  id: string;
  taskId: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled' | 'timeout';
  startTime: string;
  endTime?: string;
  executionTime?: number;
  output?: any;
  error?: string;
  retryCount: number;
  triggeredBy: 'scheduler' | 'manual' | 'dependency' | 'webhook';
  logs: TaskLog[];
}

interface TaskLog {
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
  data?: any;
}

interface TaskTemplate {
  id: string;
  name: string;
  description: string;
  type: ScheduledTask['type'];
  category: ScheduledTask['category'];
  schedule: Partial<TaskSchedule>;
  action: Partial<TaskAction>;
  tags: string[];
}

const AutomatedTaskScheduling: React.FC = () => {
  const [tasks, setTasks] = useState<ScheduledTask[]>([]);
  const [templates, setTemplates] = useState<TaskTemplate[]>([]);
  const [executions, setExecutions] = useState<TaskExecution[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showExecutionModal, setShowExecutionModal] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<ScheduledTask | null>(null);
  const [selectedExecution, setSelectedExecution] = useState<TaskExecution | null>(null);
  const [activeTab, setActiveTab] = useState<'tasks' | 'executions' | 'templates' | 'calendar'>('tasks');

  const [newTask, setNewTask] = useState({
    name: '',
    description: '',
    type: 'data_sync' as ScheduledTask['type'],
    category: 'system' as ScheduledTask['category'],
    priority: 'normal' as ScheduledTask['priority'],
    isActive: true,
    schedule: {
      type: 'recurring' as TaskSchedule['type'],
      frequency: 'daily' as TaskSchedule['frequency'],
      interval: 1,
      startDate: new Date().toISOString().split('T')[0],
      timezone: 'UTC'
    },
    action: {
      type: 'http_request' as TaskAction['type'],
      config: {},
      inputParameters: []
    },
    dependencies: [] as string[],
    retryConfig: {
      maxRetries: 3,
      retryDelay: 60000,
      backoffStrategy: 'exponential' as const
    },
    timeouts: {
      executionTimeout: 300000,
      warningTimeout: 240000
    },
    notifications: {
      onSuccess: false,
      onFailure: true,
      onTimeout: true,
      recipients: []
    },
    tags: [] as string[]
  });

  useEffect(() => {
    loadTasks();
    loadTemplates();
    loadExecutions();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const mockTasks: ScheduledTask[] = [
        {
          id: '1',
          name: 'Daily Fleet Report Generation',
          description: 'Generate comprehensive daily fleet performance reports',
          type: 'report_generation',
          category: 'reporting',
          schedule: {
            type: 'recurring',
            frequency: 'daily',
            interval: 1,
            startDate: '2024-01-01',
            timezone: 'UTC',
            executionWindow: { start: '06:00', end: '08:00' }
          },
          action: {
            type: 'report_generation',
            config: {
              reportType: 'fleet_performance',
              format: 'pdf',
              recipients: ['fleet.manager@triplink.com']
            },
            inputParameters: [
              {
                name: 'dateRange',
                type: 'string',
                required: true,
                defaultValue: 'yesterday',
                description: 'Date range for the report'
              }
            ]
          },
          isActive: true,
          priority: 'high',
          dependencies: [],
          retryConfig: {
            maxRetries: 2,
            retryDelay: 300000,
            backoffStrategy: 'linear'
          },
          timeouts: {
            executionTimeout: 600000,
            warningTimeout: 480000
          },
          metadata: {
            executionCount: 89,
            lastExecution: '2024-03-15T06:30:00Z',
            nextExecution: '2024-03-16T06:00:00Z',
            averageExecutionTime: 145000,
            successRate: 98.9,
            failureCount: 1,
            lastFailure: '2024-03-10T06:30:00Z'
          },
          notifications: {
            onSuccess: true,
            onFailure: true,
            onTimeout: true,
            recipients: ['fleet.manager@triplink.com', 'admin@triplink.com']
          },
          createdAt: '2024-01-15T10:00:00Z',
          updatedAt: '2024-03-01T14:30:00Z',
          createdBy: 'admin',
          tags: ['reporting', 'fleet', 'daily']
        },
        {
          id: '2',
          name: 'Vehicle Data Synchronization',
          description: 'Sync vehicle telemetry data from external GPS providers',
          type: 'data_sync',
          category: 'integration',
          schedule: {
            type: 'recurring',
            frequency: 'hourly',
            interval: 1,
            startDate: '2024-01-01',
            timezone: 'UTC'
          },
          action: {
            type: 'api_call',
            config: {
              url: 'https://api.gps-provider.com/vehicles/sync',
              method: 'POST',
              headers: { 'Authorization': 'Bearer {{GPS_API_TOKEN}}' },
              timeout: 30000
            },
            inputParameters: [
              {
                name: 'lastSyncTime',
                type: 'date',
                required: true,
                description: 'Timestamp of last successful sync'
              }
            ]
          },
          isActive: true,
          priority: 'critical',
          dependencies: [],
          retryConfig: {
            maxRetries: 5,
            retryDelay: 120000,
            backoffStrategy: 'exponential'
          },
          timeouts: {
            executionTimeout: 180000,
            warningTimeout: 150000
          },
          metadata: {
            executionCount: 2147,
            lastExecution: '2024-03-15T14:00:00Z',
            nextExecution: '2024-03-15T15:00:00Z',
            averageExecutionTime: 8500,
            successRate: 99.7,
            failureCount: 6,
            lastFailure: '2024-03-12T10:15:00Z'
          },
          notifications: {
            onSuccess: false,
            onFailure: true,
            onTimeout: true,
            recipients: ['tech@triplink.com']
          },
          createdAt: '2024-01-10T09:00:00Z',
          updatedAt: '2024-02-20T11:45:00Z',
          createdBy: 'tech_lead',
          tags: ['sync', 'vehicle', 'gps', 'integration']
        },
        {
          id: '3',
          name: 'Weekly Database Cleanup',
          description: 'Clean up old logs and temporary data from the database',
          type: 'cleanup',
          category: 'maintenance',
          schedule: {
            type: 'recurring',
            frequency: 'weekly',
            interval: 1,
            daysOfWeek: [0], // Sunday
            startDate: '2024-01-01',
            timezone: 'UTC',
            executionWindow: { start: '02:00', end: '04:00' }
          },
          action: {
            type: 'database_query',
            config: {
              queries: [
                'DELETE FROM logs WHERE created_at < NOW() - INTERVAL 90 DAY',
                'DELETE FROM temp_data WHERE created_at < NOW() - INTERVAL 7 DAY',
                'OPTIMIZE TABLE logs, temp_data'
              ]
            },
            inputParameters: []
          },
          isActive: true,
          priority: 'normal',
          dependencies: [],
          retryConfig: {
            maxRetries: 1,
            retryDelay: 1800000,
            backoffStrategy: 'linear'
          },
          timeouts: {
            executionTimeout: 3600000,
            warningTimeout: 3000000
          },
          metadata: {
            executionCount: 12,
            lastExecution: '2024-03-10T02:30:00Z',
            nextExecution: '2024-03-17T02:00:00Z',
            averageExecutionTime: 185000,
            successRate: 100,
            failureCount: 0,
            lastFailure: null
          },
          notifications: {
            onSuccess: true,
            onFailure: true,
            onTimeout: true,
            recipients: ['dba@triplink.com']
          },
          createdAt: '2024-01-01T12:00:00Z',
          updatedAt: '2024-01-01T12:00:00Z',
          createdBy: 'dba',
          tags: ['cleanup', 'database', 'maintenance', 'weekly']
        },
        {
          id: '4',
          name: 'Driver Performance Analysis',
          description: 'Analyze driver performance metrics and generate insights',
          type: 'analysis',
          category: 'business',
          schedule: {
            type: 'cron',
            cronExpression: '0 8 * * 1', // Every Monday at 8 AM
            startDate: '2024-01-01',
            timezone: 'UTC'
          },
          action: {
            type: 'script_execution',
            config: {
              script: 'driver_performance_analysis.py',
              arguments: ['--period', 'weekly', '--output', 'json']
            },
            inputParameters: [
              {
                name: 'analysisType',
                type: 'string',
                required: false,
                defaultValue: 'comprehensive',
                description: 'Type of analysis to perform'
              }
            ]
          },
          isActive: true,
          priority: 'normal',
          dependencies: ['1'], // Depends on daily report generation
          retryConfig: {
            maxRetries: 2,
            retryDelay: 600000,
            backoffStrategy: 'linear'
          },
          timeouts: {
            executionTimeout: 1800000,
            warningTimeout: 1500000
          },
          metadata: {
            executionCount: 11,
            lastExecution: '2024-03-11T08:00:00Z',
            nextExecution: '2024-03-18T08:00:00Z',
            averageExecutionTime: 420000,
            successRate: 90.9,
            failureCount: 1,
            lastFailure: '2024-02-26T08:00:00Z'
          },
          notifications: {
            onSuccess: true,
            onFailure: true,
            onTimeout: true,
            recipients: ['analytics@triplink.com', 'management@triplink.com']
          },
          createdAt: '2024-01-05T16:00:00Z',
          updatedAt: '2024-02-15T10:30:00Z',
          createdBy: 'analyst',
          tags: ['analysis', 'driver', 'performance', 'weekly']
        }
      ];

      setTasks(mockTasks);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadTemplates = async () => {
    try {
      const mockTemplates: TaskTemplate[] = [
        {
          id: '1',
          name: 'Daily Report',
          description: 'Template for daily reporting tasks',
          type: 'report_generation',
          category: 'reporting',
          schedule: {
            type: 'recurring',
            frequency: 'daily',
            interval: 1
          },
          action: {
            type: 'report_generation',
            config: { format: 'pdf' }
          },
          tags: ['reporting', 'daily']
        },
        {
          id: '2',
          name: 'Data Sync',
          description: 'Template for data synchronization tasks',
          type: 'data_sync',
          category: 'integration',
          schedule: {
            type: 'recurring',
            frequency: 'hourly',
            interval: 1
          },
          action: {
            type: 'api_call',
            config: { method: 'POST' }
          },
          tags: ['sync', 'integration']
        }
      ];

      setTemplates(mockTemplates);
    } catch (error) {
      console.error('Failed to load templates:', error);
    }
  };

  const loadExecutions = async () => {
    try {
      const mockExecutions: TaskExecution[] = [
        {
          id: '1',
          taskId: '1',
          status: 'completed',
          startTime: '2024-03-15T06:30:00Z',
          endTime: '2024-03-15T06:45:00Z',
          executionTime: 145000,
          output: { reportGenerated: true, fileSize: '2.4MB' },
          retryCount: 0,
          triggeredBy: 'scheduler',
          logs: [
            { timestamp: '2024-03-15T06:30:00Z', level: 'info', message: 'Starting report generation' },
            { timestamp: '2024-03-15T06:35:00Z', level: 'info', message: 'Data collection completed' },
            { timestamp: '2024-03-15T06:45:00Z', level: 'info', message: 'Report generated successfully' }
          ]
        },
        {
          id: '2',
          taskId: '2',
          status: 'failed',
          startTime: '2024-03-15T14:00:00Z',
          endTime: '2024-03-15T14:02:00Z',
          executionTime: 120000,
          error: 'API timeout: Connection to GPS provider timed out',
          retryCount: 3,
          triggeredBy: 'scheduler',
          logs: [
            { timestamp: '2024-03-15T14:00:00Z', level: 'info', message: 'Starting data sync' },
            { timestamp: '2024-03-15T14:01:00Z', level: 'warn', message: 'API response slow' },
            { timestamp: '2024-03-15T14:02:00Z', level: 'error', message: 'Connection timeout' }
          ]
        }
      ];

      setExecutions(mockExecutions);
    } catch (error) {
      console.error('Failed to load executions:', error);
    }
  };

  const createTask = async () => {
    if (!newTask.name.trim()) {
      alert('Task name is required');
      return;
    }

    try {
      setLoading(true);
      
      const task: ScheduledTask = {
        id: Date.now().toString(),
        name: newTask.name,
        description: newTask.description,
        type: newTask.type,
        category: newTask.category,
        schedule: {
          ...newTask.schedule,
          startDate: newTask.schedule.startDate,
          timezone: newTask.schedule.timezone || 'UTC'
        },
        action: newTask.action,
        isActive: newTask.isActive,
        priority: newTask.priority,
        dependencies: newTask.dependencies,
        retryConfig: newTask.retryConfig,
        timeouts: newTask.timeouts,
        metadata: {
          executionCount: 0,
          lastExecution: null,
          nextExecution: calculateNextExecution(newTask.schedule),
          averageExecutionTime: 0,
          successRate: 0,
          failureCount: 0,
          lastFailure: null
        },
        notifications: newTask.notifications,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'current-user',
        tags: newTask.tags
      };

      setTasks(prev => [task, ...prev]);
      setShowCreateModal(false);
      resetNewTask();
    } catch (error) {
      console.error('Failed to create task:', error);
      alert('Failed to create task');
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async () => {
    if (!selectedTask) return;

    try {
      setLoading(true);
      
      const updatedTask = {
        ...selectedTask,
        updatedAt: new Date().toISOString(),
        metadata: {
          ...selectedTask.metadata,
          nextExecution: calculateNextExecution(selectedTask.schedule)
        }
      };

      setTasks(prev => prev.map(task => 
        task.id === selectedTask.id ? updatedTask : task
      ));
      
      setShowEditModal(false);
      setSelectedTask(null);
    } catch (error) {
      console.error('Failed to update task:', error);
      alert('Failed to update task');
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
      setTasks(prev => prev.filter(task => task.id !== taskId));
    } catch (error) {
      console.error('Failed to delete task:', error);
      alert('Failed to delete task');
    }
  };

  const duplicateTask = async (task: ScheduledTask) => {
    try {
      const duplicated: ScheduledTask = {
        ...task,
        id: Date.now().toString(),
        name: `${task.name} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        metadata: {
          ...task.metadata,
          executionCount: 0,
          lastExecution: null,
          nextExecution: calculateNextExecution(task.schedule)
        }
      };

      setTasks(prev => [duplicated, ...prev]);
    } catch (error) {
      console.error('Failed to duplicate task:', error);
      alert('Failed to duplicate task');
    }
  };

  const toggleTaskStatus = async (taskId: string) => {
    try {
      setTasks(prev => prev.map(task => 
        task.id === taskId 
          ? { ...task, isActive: !task.isActive, updatedAt: new Date().toISOString() }
          : task
      ));
    } catch (error) {
      console.error('Failed to toggle task status:', error);
    }
  };

  const executeTaskNow = async (taskId: string) => {
    try {
      setLoading(true);
      
      // Mock task execution
      const execution: TaskExecution = {
        id: Date.now().toString(),
        taskId,
        status: 'running',
        startTime: new Date().toISOString(),
        retryCount: 0,
        triggeredBy: 'manual',
        logs: [
          { timestamp: new Date().toISOString(), level: 'info', message: 'Task started manually' }
        ]
      };

      setExecutions(prev => [execution, ...prev]);
      
      // Simulate execution completion after a delay
      setTimeout(() => {
        setExecutions(prev => prev.map(exec => 
          exec.id === execution.id 
            ? {
                ...exec,
                status: 'completed',
                endTime: new Date().toISOString(),
                executionTime: 5000,
                output: { result: 'Manual execution completed' }
              }
            : exec
        ));
      }, 3000);

      alert('Task execution started');
    } catch (error) {
      console.error('Failed to execute task:', error);
      alert('Failed to execute task');
    } finally {
      setLoading(false);
    }
  };

  const calculateNextExecution = (schedule: TaskSchedule): string => {
    // Mock calculation - in real implementation would use proper cron/schedule library
    const now = new Date();
    const nextExecution = new Date(now.getTime() + 24 * 60 * 60 * 1000); // Add 1 day
    return nextExecution.toISOString();
  };

  const resetNewTask = () => {
    setNewTask({
      name: '',
      description: '',
      type: 'data_sync',
      category: 'system',
      priority: 'normal',
      isActive: true,
      schedule: {
        type: 'recurring',
        frequency: 'daily',
        interval: 1,
        startDate: new Date().toISOString().split('T')[0],
        timezone: 'UTC'
      },
      action: {
        type: 'http_request',
        config: {},
        inputParameters: []
      },
      dependencies: [],
      retryConfig: {
        maxRetries: 3,
        retryDelay: 60000,
        backoffStrategy: 'exponential'
      },
      timeouts: {
        executionTimeout: 300000,
        warningTimeout: 240000
      },
      notifications: {
        onSuccess: false,
        onFailure: true,
        onTimeout: true,
        recipients: []
      },
      tags: []
    });
  };

  const getTypeIcon = (type: ScheduledTask['type']) => {
    const icons = {
      data_sync: <Database className="text-primary" size={16} />,
      report_generation: <FileText className="text-success" size={16} />,
      notification: <Bell className="text-warning" size={16} />,
      maintenance: <Settings className="text-secondary" size={16} />,
      backup: <RotateCcw className="text-info" size={16} />,
      cleanup: <Trash2 className="text-danger" size={16} />,
      analysis: <Activity className="text-purple" size={16} />,
      custom: <Zap className="text-dark" size={16} />
    };
    return icons[type];
  };

  const getStatusBadge = (isActive: boolean) => {
    return isActive 
      ? <span className="badge bg-success">Active</span>
      : <span className="badge bg-secondary">Inactive</span>;
  };

  const getPriorityBadge = (priority: ScheduledTask['priority']) => {
    const badges = {
      low: <span className="badge bg-secondary">Low</span>,
      normal: <span className="badge bg-primary">Normal</span>,
      high: <span className="badge bg-warning">High</span>,
      critical: <span className="badge bg-danger">Critical</span>
    };
    return badges[priority];
  };

  const getExecutionStatusBadge = (status: TaskExecution['status']) => {
    const badges = {
      pending: <span className="badge bg-secondary">Pending</span>,
      running: <span className="badge bg-primary">Running</span>,
      completed: <span className="badge bg-success">Completed</span>,
      failed: <span className="badge bg-danger">Failed</span>,
      cancelled: <span className="badge bg-warning">Cancelled</span>,
      timeout: <span className="badge bg-warning">Timeout</span>
    };
    return badges[status];
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = filterType === 'all' || task.type === filterType;
    const matchesCategory = filterCategory === 'all' || task.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && task.isActive) ||
                         (filterStatus === 'inactive' && !task.isActive);
    
    return matchesSearch && matchesType && matchesCategory && matchesStatus;
  });

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Automated Task Scheduling</h1>
          <p className="text-muted mb-0">Schedule and manage automated tasks and workflows</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={loadTasks}
            disabled={loading}
          >
            <RefreshCw className="me-2" size={16} />
            Refresh
          </button>
          <button
            className="btn btn-outline-info"
            onClick={() => setShowTemplateModal(true)}
          >
            <Layers className="me-2" size={16} />
            Templates
          </button>
          <button
            className="btn btn-primary"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="me-2" size={16} />
            Create Task
          </button>
        </div>
      </div>

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('tasks')}
          >
            <Clock className="me-2" size={16} />
            Scheduled Tasks ({tasks.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'executions' ? 'active' : ''}`}
            onClick={() => setActiveTab('executions')}
          >
            <Activity className="me-2" size={16} />
            Executions ({executions.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'templates' ? 'active' : ''}`}
            onClick={() => setActiveTab('templates')}
          >
            <Layers className="me-2" size={16} />
            Templates ({templates.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'calendar' ? 'active' : ''}`}
            onClick={() => setActiveTab('calendar')}
          >
            <Calendar className="me-2" size={16} />
            Schedule Calendar
          </button>
        </li>
      </ul>

      {activeTab === 'tasks' && (
        <>
          {/* Filters */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="row">
                <div className="col-md-3">
                  <div className="input-group">
                    <span className="input-group-text">
                      <Search size={16} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search tasks..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-2">
                  <select
                    className="form-select"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                  >
                    <option value="all">All Types</option>
                    <option value="data_sync">Data Sync</option>
                    <option value="report_generation">Reports</option>
                    <option value="notification">Notifications</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="backup">Backup</option>
                    <option value="cleanup">Cleanup</option>
                    <option value="analysis">Analysis</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <select
                    className="form-select"
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                  >
                    <option value="all">All Categories</option>
                    <option value="system">System</option>
                    <option value="business">Business</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="reporting">Reporting</option>
                    <option value="integration">Integration</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <select
                    className="form-select"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <div className="text-muted small d-flex align-items-center h-100">
                    {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''} found
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tasks List */}
          <div className="card">
            <div className="card-body">
              {loading ? (
                <div className="text-center py-4">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : filteredTasks.length === 0 ? (
                <div className="text-center py-4">
                  <Clock className="mx-auto mb-3 text-muted" size={48} />
                  <h5>No scheduled tasks found</h5>
                  <p className="text-muted">Create your first automated task to get started.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Task</th>
                        <th>Type</th>
                        <th>Schedule</th>
                        <th>Status</th>
                        <th>Priority</th>
                        <th>Last Run</th>
                        <th>Next Run</th>
                        <th>Success Rate</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTasks.map(task => (
                        <tr key={task.id}>
                          <td>
                            <div>
                              <div className="fw-medium">{task.name}</div>
                              <small className="text-muted">{task.description}</small>
                              <div className="mt-1">
                                {task.tags.map(tag => (
                                  <span key={tag} className="badge bg-light text-dark me-1">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              {getTypeIcon(task.type)}
                              <span className="ms-2">{task.type}</span>
                            </div>
                          </td>
                          <td>
                            <small className="text-muted">
                              {task.schedule.type === 'cron' 
                                ? task.schedule.cronExpression 
                                : `${task.schedule.frequency} (${task.schedule.interval})`
                              }
                            </small>
                          </td>
                          <td>{getStatusBadge(task.isActive)}</td>
                          <td>{getPriorityBadge(task.priority)}</td>
                          <td>
                            {task.metadata.lastExecution ? (
                              <small className="text-muted">
                                {new Date(task.metadata.lastExecution).toLocaleDateString()}
                              </small>
                            ) : (
                              <small className="text-muted">Never</small>
                            )}
                          </td>
                          <td>
                            {task.metadata.nextExecution ? (
                              <small className="text-muted">
                                {new Date(task.metadata.nextExecution).toLocaleDateString()}
                              </small>
                            ) : (
                              <small className="text-muted">-</small>
                            )}
                          </td>
                          <td>
                            <small className={`text-${task.metadata.successRate > 95 ? 'success' : task.metadata.successRate > 80 ? 'warning' : 'danger'}`}>
                              {task.metadata.successRate.toFixed(1)}%
                            </small>
                          </td>
                          <td>
                            <div className="d-flex gap-1">
                              <button
                                className="btn btn-sm btn-outline-success"
                                onClick={() => executeTaskNow(task.id)}
                                title="Run Now"
                                disabled={loading}
                              >
                                <Play size={14} />
                              </button>
                              <button
                                className="btn btn-sm btn-outline-secondary"
                                onClick={() => {
                                  setSelectedTask(task);
                                  // Show execution history modal
                                }}
                                title="View Executions"
                              >
                                <Eye size={14} />
                              </button>
                              <button
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => {
                                  setSelectedTask(task);
                                  setShowEditModal(true);
                                }}
                                title="Edit"
                              >
                                <Edit3 size={14} />
                              </button>
                              <button
                                className="btn btn-sm btn-outline-info"
                                onClick={() => duplicateTask(task)}
                                title="Duplicate"
                              >
                                <Copy size={14} />
                              </button>
                              <button
                                className={`btn btn-sm ${task.isActive ? 'btn-outline-warning' : 'btn-outline-success'}`}
                                onClick={() => toggleTaskStatus(task.id)}
                                title={task.isActive ? 'Deactivate' : 'Activate'}
                              >
                                {task.isActive ? <Pause size={14} /> : <Play size={14} />}
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => deleteTask(task.id)}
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
        </>
      )}

      {activeTab === 'executions' && (
        <div className="card">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Execution ID</th>
                    <th>Task</th>
                    <th>Status</th>
                    <th>Duration</th>
                    <th>Started</th>
                    <th>Triggered By</th>
                    <th>Retries</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {executions.map(execution => {
                    const task = tasks.find(t => t.id === execution.taskId);
                    return (
                      <tr key={execution.id}>
                        <td>
                          <code className="small">{execution.id.slice(-8)}</code>
                        </td>
                        <td>
                          <div className="fw-medium">{task?.name || 'Unknown Task'}</div>
                        </td>
                        <td>{getExecutionStatusBadge(execution.status)}</td>
                        <td>
                          {execution.executionTime ? (
                            <small className="text-muted">{(execution.executionTime / 1000).toFixed(1)}s</small>
                          ) : (
                            <small className="text-muted">-</small>
                          )}
                        </td>
                        <td>
                          <small className="text-muted">
                            {new Date(execution.startTime).toLocaleString()}
                          </small>
                        </td>
                        <td>
                          <span className="badge bg-light text-dark">{execution.triggeredBy}</span>
                        </td>
                        <td>
                          <small className="text-muted">{execution.retryCount}</small>
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => {
                              setSelectedExecution(execution);
                              setShowExecutionModal(true);
                            }}
                            title="View Details"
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
          </div>
        </div>
      )}

      {activeTab === 'templates' && (
        <div className="card">
          <div className="card-body">
            <div className="row">
              {templates.map(template => (
                <div key={template.id} className="col-md-6 mb-3">
                  <div className="card">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h6 className="card-title mb-0">{template.name}</h6>
                        {getTypeIcon(template.type)}
                      </div>
                      <p className="card-text small text-muted">{template.description}</p>
                      <div className="mb-2">
                        {template.tags.map(tag => (
                          <span key={tag} className="badge bg-light text-dark me-1">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => {
                          setNewTask({
                            ...newTask,
                            type: template.type,
                            category: template.category,
                            schedule: { ...newTask.schedule, ...template.schedule },
                            action: { ...newTask.action, ...template.action },
                            tags: template.tags
                          });
                          setShowCreateModal(true);
                        }}
                      >
                        Use Template
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'calendar' && (
        <div className="card">
          <div className="card-body">
            <div className="text-center py-4">
              <Calendar className="mx-auto mb-3 text-muted" size={48} />
              <h5>Schedule Calendar View</h5>
              <p className="text-muted">Visual calendar view of scheduled tasks would be implemented here.</p>
            </div>
          </div>
        </div>
      )}

      {/* Create Task Modal */}
      {showCreateModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-xl">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Create Scheduled Task</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowCreateModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Task Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={newTask.name}
                        onChange={(e) => setNewTask(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g., Daily Fleet Report"
                      />
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="mb-3">
                      <label className="form-label">Type</label>
                      <select
                        className="form-select"
                        value={newTask.type}
                        onChange={(e) => setNewTask(prev => ({ ...prev, type: e.target.value as ScheduledTask['type'] }))}
                      >
                        <option value="data_sync">Data Sync</option>
                        <option value="report_generation">Report Generation</option>
                        <option value="notification">Notification</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="backup">Backup</option>
                        <option value="cleanup">Cleanup</option>
                        <option value="analysis">Analysis</option>
                        <option value="custom">Custom</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="mb-3">
                      <label className="form-label">Category</label>
                      <select
                        className="form-select"
                        value={newTask.category}
                        onChange={(e) => setNewTask(prev => ({ ...prev, category: e.target.value as ScheduledTask['category'] }))}
                      >
                        <option value="system">System</option>
                        <option value="business">Business</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="reporting">Reporting</option>
                        <option value="integration">Integration</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    value={newTask.description}
                    onChange={(e) => setNewTask(prev => ({ ...prev, description: e.target.value }))}
                    rows={2}
                    placeholder="Describe what this task does"
                  />
                </div>

                {/* Schedule Configuration */}
                <div className="mb-4">
                  <h6>Schedule Configuration</h6>
                  <div className="row">
                    <div className="col-md-3">
                      <div className="mb-3">
                        <label className="form-label">Schedule Type</label>
                        <select
                          className="form-select"
                          value={newTask.schedule.type}
                          onChange={(e) => setNewTask(prev => ({
                            ...prev,
                            schedule: { ...prev.schedule, type: e.target.value as TaskSchedule['type'] }
                          }))}
                        >
                          <option value="once">One Time</option>
                          <option value="recurring">Recurring</option>
                          <option value="cron">Cron Expression</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="mb-3">
                        <label className="form-label">Start Date</label>
                        <input
                          type="date"
                          className="form-control"
                          value={newTask.schedule.startDate}
                          onChange={(e) => setNewTask(prev => ({
                            ...prev,
                            schedule: { ...prev.schedule, startDate: e.target.value }
                          }))}
                        />
                      </div>
                    </div>
                    {newTask.schedule.type === 'recurring' && (
                      <>
                        <div className="col-md-3">
                          <div className="mb-3">
                            <label className="form-label">Frequency</label>
                            <select
                              className="form-select"
                              value={newTask.schedule.frequency}
                              onChange={(e) => setNewTask(prev => ({
                                ...prev,
                                schedule: { ...prev.schedule, frequency: e.target.value as TaskSchedule['frequency'] }
                              }))}
                            >
                              <option value="hourly">Hourly</option>
                              <option value="daily">Daily</option>
                              <option value="weekly">Weekly</option>
                              <option value="monthly">Monthly</option>
                              <option value="yearly">Yearly</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="mb-3">
                            <label className="form-label">Interval</label>
                            <input
                              type="number"
                              className="form-control"
                              value={newTask.schedule.interval}
                              onChange={(e) => setNewTask(prev => ({
                                ...prev,
                                schedule: { ...prev.schedule, interval: parseInt(e.target.value) }
                              }))}
                              min="1"
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Action Configuration */}
                <div className="mb-4">
                  <h6>Action Configuration</h6>
                  <div className="row">
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Action Type</label>
                        <select
                          className="form-select"
                          value={newTask.action.type}
                          onChange={(e) => setNewTask(prev => ({
                            ...prev,
                            action: { ...prev.action, type: e.target.value as TaskAction['type'] }
                          }))}
                        >
                          <option value="http_request">HTTP Request</option>
                          <option value="database_query">Database Query</option>
                          <option value="email">Send Email</option>
                          <option value="file_operation">File Operation</option>
                          <option value="script_execution">Script Execution</option>
                          <option value="api_call">API Call</option>
                          <option value="webhook">Webhook</option>
                          <option value="report_generation">Generate Report</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-8">
                      <div className="mb-3">
                        <label className="form-label">Configuration (JSON)</label>
                        <textarea
                          className="form-control font-monospace"
                          value={JSON.stringify(newTask.action.config, null, 2)}
                          onChange={(e) => {
                            try {
                              const config = JSON.parse(e.target.value);
                              setNewTask(prev => ({
                                ...prev,
                                action: { ...prev.action, config }
                              }));
                            } catch (error) {
                              // Invalid JSON
                            }
                          }}
                          rows={4}
                          placeholder='{"url": "https://api.example.com/sync", "method": "POST"}'
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-3">
                    <div className="mb-3">
                      <label className="form-label">Priority</label>
                      <select
                        className="form-select"
                        value={newTask.priority}
                        onChange={(e) => setNewTask(prev => ({ ...prev, priority: e.target.value as ScheduledTask['priority'] }))}
                      >
                        <option value="low">Low</option>
                        <option value="normal">Normal</option>
                        <option value="high">High</option>
                        <option value="critical">Critical</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="mb-3">
                      <label className="form-label">Max Retries</label>
                      <input
                        type="number"
                        className="form-control"
                        value={newTask.retryConfig.maxRetries}
                        onChange={(e) => setNewTask(prev => ({
                          ...prev,
                          retryConfig: { ...prev.retryConfig, maxRetries: parseInt(e.target.value) }
                        }))}
                        min="0"
                        max="10"
                      />
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="mb-3">
                      <label className="form-label">Execution Timeout (ms)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={newTask.timeouts.executionTimeout}
                        onChange={(e) => setNewTask(prev => ({
                          ...prev,
                          timeouts: { ...prev.timeouts, executionTimeout: parseInt(e.target.value) }
                        }))}
                        min="1000"
                      />
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="mb-3">
                      <div className="form-check mt-4">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={newTask.isActive}
                          onChange={(e) => setNewTask(prev => ({ ...prev, isActive: e.target.checked }))}
                        />
                        <label className="form-check-label">
                          Active
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={createTask}
                  disabled={!newTask.name.trim() || loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Creating...
                    </>
                  ) : (
                    'Create Task'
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

export default AutomatedTaskScheduling;