import React, { useState, useEffect } from 'react';
import {
  Activity,
  BarChart3,
  PieChart,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Users,
  Target,
  Zap,
  GitBranch,
  Calendar,
  Filter,
  Download,
  RefreshCw,
  Search,
  Eye,
  Settings,
  Play,
  Pause,
  Timer,
  ArrowUp,
  ArrowDown,
  Hash,
  Layers,
  Database,
  Bell,
  Flag,
  Shield
} from 'lucide-react';

interface WorkflowMetrics {
  totalWorkflows: number;
  activeWorkflows: number;
  completedToday: number;
  averageCompletionTime: number;
  successRate: number;
  bottlenecks: number;
  pendingApprovals: number;
  escalations: number;
}

interface WorkflowPerformance {
  workflowId: string;
  workflowName: string;
  category: string;
  totalExecutions: number;
  successfulExecutions: number;
  failedExecutions: number;
  averageExecutionTime: number;
  averageStepTime: number;
  bottleneckStep: string | null;
  lastExecution: string;
  trend: 'up' | 'down' | 'stable';
  efficiency: number;
  userSatisfaction: number;
}

interface WorkflowExecution {
  id: string;
  workflowId: string;
  workflowName: string;
  status: 'running' | 'completed' | 'failed' | 'paused' | 'cancelled';
  startTime: string;
  endTime?: string;
  duration?: number;
  currentStep: string;
  totalSteps: number;
  completedSteps: number;
  assignedTo: string;
  priority: 'low' | 'normal' | 'high' | 'critical';
  initiatedBy: string;
  metadata: Record<string, any>;
}

interface StepAnalytics {
  stepId: string;
  stepName: string;
  averageTime: number;
  completionRate: number;
  bottleneckFrequency: number;
  errorRate: number;
  userRating: number;
  executionCount: number;
  trends: {
    timeChange: 'improving' | 'degrading' | 'stable';
    errorChange: 'improving' | 'degrading' | 'stable';
    volumeChange: 'increasing' | 'decreasing' | 'stable';
  };
}

interface BottleneckAlert {
  id: string;
  workflowId: string;
  workflowName: string;
  stepId: string;
  stepName: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  impact: string;
  suggestions: string[];
  detectedAt: string;
  resolved: boolean;
  resolvedAt?: string;
}

interface UserProductivity {
  userId: string;
  userName: string;
  role: string;
  assignedTasks: number;
  completedTasks: number;
  averageCompletionTime: number;
  qualityScore: number;
  workflowsInvolved: string[];
  productivity: number;
  trend: 'up' | 'down' | 'stable';
}

interface TimeSeriesData {
  timestamp: string;
  value: number;
  label?: string;
}

const WorkflowMonitoring: React.FC = () => {
  const [metrics, setMetrics] = useState<WorkflowMetrics | null>(null);
  const [performances, setPerformances] = useState<WorkflowPerformance[]>([]);
  const [executions, setExecutions] = useState<WorkflowExecution[]>([]);
  const [stepAnalytics, setStepAnalytics] = useState<StepAnalytics[]>([]);
  const [bottlenecks, setBottlenecks] = useState<BottleneckAlert[]>([]);
  const [userProductivity, setUserProductivity] = useState<UserProductivity[]>([]);
  const [timeSeriesData, setTimeSeriesData] = useState<TimeSeriesData[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'performance' | 'executions' | 'bottlenecks' | 'users' | 'analytics'>('overview');
  const [timeRange, setTimeRange] = useState<'1h' | '24h' | '7d' | '30d' | '90d'>('24h');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, [timeRange]);

  const loadData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadMetrics(),
        loadPerformances(),
        loadExecutions(),
        loadStepAnalytics(),
        loadBottlenecks(),
        loadUserProductivity(),
        loadTimeSeriesData()
      ]);
    } catch (error) {
      console.error('Failed to load workflow monitoring data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMetrics = async () => {
    const mockMetrics: WorkflowMetrics = {
      totalWorkflows: 47,
      activeWorkflows: 23,
      completedToday: 156,
      averageCompletionTime: 4.2, // hours
      successRate: 94.8,
      bottlenecks: 5,
      pendingApprovals: 18,
      escalations: 3
    };
    setMetrics(mockMetrics);
  };

  const loadPerformances = async () => {
    const mockPerformances: WorkflowPerformance[] = [
      {
        workflowId: '1',
        workflowName: 'Trip Approval Process',
        category: 'Operations',
        totalExecutions: 1247,
        successfulExecutions: 1182,
        failedExecutions: 65,
        averageExecutionTime: 2.3,
        averageStepTime: 0.8,
        bottleneckStep: 'Manager Approval',
        lastExecution: '2024-03-15T14:30:00Z',
        trend: 'up',
        efficiency: 89.2,
        userSatisfaction: 4.2
      },
      {
        workflowId: '2',
        workflowName: 'Expense Reimbursement',
        category: 'Finance',
        totalExecutions: 892,
        successfulExecutions: 856,
        failedExecutions: 36,
        averageExecutionTime: 5.7,
        averageStepTime: 1.4,
        bottleneckStep: 'Receipt Verification',
        lastExecution: '2024-03-15T16:45:00Z',
        trend: 'down',
        efficiency: 76.5,
        userSatisfaction: 3.8
      },
      {
        workflowId: '3',
        workflowName: 'Vehicle Maintenance Request',
        category: 'Maintenance',
        totalExecutions: 456,
        successfulExecutions: 445,
        failedExecutions: 11,
        averageExecutionTime: 1.8,
        averageStepTime: 0.6,
        bottleneckStep: null,
        lastExecution: '2024-03-15T12:20:00Z',
        trend: 'stable',
        efficiency: 95.1,
        userSatisfaction: 4.6
      },
      {
        workflowId: '4',
        workflowName: 'Driver Onboarding',
        category: 'HR',
        totalExecutions: 78,
        successfulExecutions: 72,
        failedExecutions: 6,
        averageExecutionTime: 12.5,
        averageStepTime: 2.1,
        bottleneckStep: 'Background Check',
        lastExecution: '2024-03-15T10:15:00Z',
        trend: 'up',
        efficiency: 82.3,
        userSatisfaction: 4.1
      }
    ];
    setPerformances(mockPerformances);
  };

  const loadExecutions = async () => {
    const mockExecutions: WorkflowExecution[] = [
      {
        id: '1',
        workflowId: '1',
        workflowName: 'Trip Approval Process',
        status: 'running',
        startTime: '2024-03-15T14:30:00Z',
        currentStep: 'Manager Approval',
        totalSteps: 5,
        completedSteps: 3,
        assignedTo: 'john.manager',
        priority: 'high',
        initiatedBy: 'driver.smith',
        metadata: {
          tripId: 'TRP-12345',
          destination: 'New York',
          estimatedCost: 450
        }
      },
      {
        id: '2',
        workflowId: '2',
        workflowName: 'Expense Reimbursement',
        status: 'completed',
        startTime: '2024-03-15T09:15:00Z',
        endTime: '2024-03-15T15:30:00Z',
        duration: 375, // minutes
        currentStep: 'Completed',
        totalSteps: 4,
        completedSteps: 4,
        assignedTo: 'finance.team',
        priority: 'normal',
        initiatedBy: 'driver.jones',
        metadata: {
          expenseId: 'EXP-789',
          amount: 125.50,
          category: 'fuel'
        }
      },
      {
        id: '3',
        workflowId: '4',
        workflowName: 'Driver Onboarding',
        status: 'paused',
        startTime: '2024-03-14T08:00:00Z',
        currentStep: 'Background Check',
        totalSteps: 8,
        completedSteps: 5,
        assignedTo: 'hr.specialist',
        priority: 'normal',
        initiatedBy: 'hr.manager',
        metadata: {
          candidateId: 'CAND-456',
          position: 'Commercial Driver',
          startDate: '2024-03-20'
        }
      },
      {
        id: '4',
        workflowId: '3',
        workflowName: 'Vehicle Maintenance Request',
        status: 'failed',
        startTime: '2024-03-15T11:00:00Z',
        endTime: '2024-03-15T11:45:00Z',
        duration: 45,
        currentStep: 'Parts Availability Check',
        totalSteps: 4,
        completedSteps: 2,
        assignedTo: 'maintenance.team',
        priority: 'critical',
        initiatedBy: 'fleet.manager',
        metadata: {
          vehicleId: 'VH-789',
          issueType: 'Engine Problem',
          urgency: 'high'
        }
      }
    ];
    setExecutions(mockExecutions);
  };

  const loadStepAnalytics = async () => {
    const mockStepAnalytics: StepAnalytics[] = [
      {
        stepId: '1',
        stepName: 'Trip Request Submission',
        averageTime: 5.2,
        completionRate: 98.5,
        bottleneckFrequency: 2.1,
        errorRate: 1.5,
        userRating: 4.3,
        executionCount: 1247,
        trends: {
          timeChange: 'improving',
          errorChange: 'stable',
          volumeChange: 'increasing'
        }
      },
      {
        stepId: '2',
        stepName: 'Manager Approval',
        averageTime: 45.8,
        completionRate: 85.3,
        bottleneckFrequency: 78.9,
        errorRate: 12.1,
        userRating: 3.1,
        executionCount: 1182,
        trends: {
          timeChange: 'degrading',
          errorChange: 'degrading',
          volumeChange: 'stable'
        }
      },
      {
        stepId: '3',
        stepName: 'Receipt Verification',
        averageTime: 125.6,
        completionRate: 92.4,
        bottleneckFrequency: 65.7,
        errorRate: 7.6,
        userRating: 3.5,
        executionCount: 892,
        trends: {
          timeChange: 'stable',
          errorChange: 'improving',
          volumeChange: 'decreasing'
        }
      },
      {
        stepId: '4',
        stepName: 'Background Check',
        averageTime: 4320, // 3 days
        completionRate: 95.2,
        bottleneckFrequency: 89.3,
        errorRate: 4.8,
        userRating: 3.8,
        executionCount: 78,
        trends: {
          timeChange: 'improving',
          errorChange: 'stable',
          volumeChange: 'increasing'
        }
      }
    ];
    setStepAnalytics(mockStepAnalytics);
  };

  const loadBottlenecks = async () => {
    const mockBottlenecks: BottleneckAlert[] = [
      {
        id: '1',
        workflowId: '1',
        workflowName: 'Trip Approval Process',
        stepId: '2',
        stepName: 'Manager Approval',
        severity: 'high',
        description: 'Average approval time has increased by 35% over the past week',
        impact: 'Delays in trip approvals affecting customer satisfaction',
        suggestions: [
          'Implement automated approval for trips under $200',
          'Add backup approvers for busy managers',
          'Send reminder notifications after 2 hours'
        ],
        detectedAt: '2024-03-15T10:30:00Z',
        resolved: false
      },
      {
        id: '2',
        workflowId: '2',
        workflowName: 'Expense Reimbursement',
        stepId: '3',
        stepName: 'Receipt Verification',
        severity: 'medium',
        description: 'High error rate in receipt verification step',
        impact: 'Increased processing time and user frustration',
        suggestions: [
          'Improve receipt upload guidelines',
          'Add OCR validation for common receipt formats',
          'Provide real-time feedback during upload'
        ],
        detectedAt: '2024-03-15T08:45:00Z',
        resolved: false
      },
      {
        id: '3',
        workflowId: '4',
        workflowName: 'Driver Onboarding',
        stepId: '4',
        stepName: 'Background Check',
        severity: 'critical',
        description: 'Background check process taking longer than SLA',
        impact: 'Delayed driver onboarding affecting operations capacity',
        suggestions: [
          'Switch to faster background check provider',
          'Parallelize background and other checks',
          'Pre-screen candidates before formal background check'
        ],
        detectedAt: '2024-03-14T16:20:00Z',
        resolved: false
      },
      {
        id: '4',
        workflowId: '3',
        workflowName: 'Vehicle Maintenance Request',
        stepId: '2',
        stepName: 'Parts Availability Check',
        severity: 'low',
        description: 'Occasional delays in parts availability confirmation',
        impact: 'Minor delays in maintenance scheduling',
        suggestions: [
          'Integrate with parts supplier APIs',
          'Maintain buffer stock for common parts',
          'Implement predictive maintenance'
        ],
        detectedAt: '2024-03-15T12:15:00Z',
        resolved: true,
        resolvedAt: '2024-03-15T14:30:00Z'
      }
    ];
    setBottlenecks(mockBottlenecks);
  };

  const loadUserProductivity = async () => {
    const mockUserProductivity: UserProductivity[] = [
      {
        userId: '1',
        userName: 'John Manager',
        role: 'Operations Manager',
        assignedTasks: 45,
        completedTasks: 42,
        averageCompletionTime: 2.3,
        qualityScore: 4.2,
        workflowsInvolved: ['Trip Approval Process', 'Vehicle Maintenance Request'],
        productivity: 93.3,
        trend: 'up'
      },
      {
        userId: '2',
        userName: 'Sarah Finance',
        role: 'Finance Specialist',
        assignedTasks: 38,
        completedTasks: 35,
        averageCompletionTime: 1.8,
        qualityScore: 4.5,
        workflowsInvolved: ['Expense Reimbursement'],
        productivity: 92.1,
        trend: 'stable'
      },
      {
        userId: '3',
        userName: 'Mike HR',
        role: 'HR Specialist',
        assignedTasks: 15,
        completedTasks: 12,
        averageCompletionTime: 6.7,
        qualityScore: 3.9,
        workflowsInvolved: ['Driver Onboarding'],
        productivity: 80.0,
        trend: 'down'
      }
    ];
    setUserProductivity(mockUserProductivity);
  };

  const loadTimeSeriesData = async () => {
    const mockTimeSeriesData: TimeSeriesData[] = [
      { timestamp: '2024-03-15T00:00:00Z', value: 23 },
      { timestamp: '2024-03-15T04:00:00Z', value: 18 },
      { timestamp: '2024-03-15T08:00:00Z', value: 42 },
      { timestamp: '2024-03-15T12:00:00Z', value: 67 },
      { timestamp: '2024-03-15T16:00:00Z', value: 89 },
      { timestamp: '2024-03-15T20:00:00Z', value: 34 }
    ];
    setTimeSeriesData(mockTimeSeriesData);
  };

  const getStatusBadge = (status: WorkflowExecution['status']) => {
    const badges = {
      running: <span className="badge bg-primary">Running</span>,
      completed: <span className="badge bg-success">Completed</span>,
      failed: <span className="badge bg-danger">Failed</span>,
      paused: <span className="badge bg-warning">Paused</span>,
      cancelled: <span className="badge bg-secondary">Cancelled</span>
    };
    return badges[status];
  };

  const getPriorityBadge = (priority: WorkflowExecution['priority']) => {
    const badges = {
      low: <span className="badge bg-secondary">Low</span>,
      normal: <span className="badge bg-primary">Normal</span>,
      high: <span className="badge bg-warning">High</span>,
      critical: <span className="badge bg-danger">Critical</span>
    };
    return badges[priority];
  };

  const getSeverityBadge = (severity: BottleneckAlert['severity']) => {
    const badges = {
      low: <span className="badge bg-secondary">Low</span>,
      medium: <span className="badge bg-warning">Medium</span>,
      high: <span className="badge bg-danger">High</span>,
      critical: <span className="badge bg-danger">Critical</span>
    };
    return badges[severity];
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    const icons = {
      up: <TrendingUp className="text-success" size={16} />,
      down: <TrendingDown className="text-danger" size={16} />,
      stable: <Activity className="text-muted" size={16} />
    };
    return icons[trend];
  };

  const getChangeIcon = (change: 'improving' | 'degrading' | 'stable' | 'increasing' | 'decreasing') => {
    const icons = {
      improving: <ArrowUp className="text-success" size={14} />,
      degrading: <ArrowDown className="text-danger" size={14} />,
      increasing: <ArrowUp className="text-primary" size={14} />,
      decreasing: <ArrowDown className="text-secondary" size={14} />,
      stable: <Activity className="text-muted" size={14} />
    };
    return icons[change];
  };

  const filteredExecutions = executions.filter(execution => {
    const matchesSearch = execution.workflowName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         execution.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         execution.initiatedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || execution.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const filteredPerformances = performances.filter(performance => {
    const matchesSearch = performance.workflowName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         performance.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || performance.category.toLowerCase() === filterCategory.toLowerCase();
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Workflow Monitoring & Analytics</h1>
          <p className="text-muted mb-0">Monitor workflow performance, identify bottlenecks, and track productivity</p>
        </div>
        <div className="d-flex gap-2">
          <select
            className="form-select"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
          <button
            className="btn btn-outline-secondary"
            onClick={loadData}
            disabled={loading}
          >
            <RefreshCw className="me-2" size={16} />
            Refresh
          </button>
          <button className="btn btn-outline-info">
            <Download className="me-2" size={16} />
            Export
          </button>
        </div>
      </div>

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <BarChart3 className="me-2" size={16} />
            Overview
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'performance' ? 'active' : ''}`}
            onClick={() => setActiveTab('performance')}
          >
            <Target className="me-2" size={16} />
            Performance
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'executions' ? 'active' : ''}`}
            onClick={() => setActiveTab('executions')}
          >
            <Activity className="me-2" size={16} />
            Live Executions
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'bottlenecks' ? 'active' : ''}`}
            onClick={() => setActiveTab('bottlenecks')}
          >
            <AlertTriangle className="me-2" size={16} />
            Bottlenecks ({bottlenecks.filter(b => !b.resolved).length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <Users className="me-2" size={16} />
            User Productivity
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <PieChart className="me-2" size={16} />
            Analytics
          </button>
        </li>
      </ul>

      {activeTab === 'overview' && metrics && (
        <>
          {/* Key Metrics */}
          <div className="row mb-4">
            <div className="col-md-3">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="card-subtitle mb-1 text-muted">Total Workflows</h6>
                      <h3 className="card-title mb-0">{metrics.totalWorkflows}</h3>
                    </div>
                    <GitBranch className="text-primary" size={32} />
                  </div>
                  <small className="text-success">
                    <ArrowUp size={12} className="me-1" />
                    {metrics.activeWorkflows} active
                  </small>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="card-subtitle mb-1 text-muted">Completed Today</h6>
                      <h3 className="card-title mb-0">{metrics.completedToday}</h3>
                    </div>
                    <CheckCircle className="text-success" size={32} />
                  </div>
                  <small className="text-success">
                    <ArrowUp size={12} className="me-1" />
                    +12% from yesterday
                  </small>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="card-subtitle mb-1 text-muted">Avg Completion</h6>
                      <h3 className="card-title mb-0">{metrics.averageCompletionTime}h</h3>
                    </div>
                    <Timer className="text-info" size={32} />
                  </div>
                  <small className="text-danger">
                    <ArrowUp size={12} className="me-1" />
                    +8% from last week
                  </small>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="card-subtitle mb-1 text-muted">Success Rate</h6>
                      <h3 className="card-title mb-0">{metrics.successRate}%</h3>
                    </div>
                    <Target className="text-success" size={32} />
                  </div>
                  <small className="text-success">
                    <ArrowUp size={12} className="me-1" />
                    +2.1% from last month
                  </small>
                </div>
              </div>
            </div>
          </div>

          {/* Alert Summary */}
          <div className="row mb-4">
            <div className="col-md-3">
              <div className="card border-left-warning">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="text-warning mb-1">Bottlenecks</h6>
                      <h4 className="mb-0">{metrics.bottlenecks}</h4>
                    </div>
                    <AlertTriangle className="text-warning" size={24} />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-left-info">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="text-info mb-1">Pending Approvals</h6>
                      <h4 className="mb-0">{metrics.pendingApprovals}</h4>
                    </div>
                    <Clock className="text-info" size={24} />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-left-danger">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="text-danger mb-1">Escalations</h6>
                      <h4 className="mb-0">{metrics.escalations}</h4>
                    </div>
                    <Flag className="text-danger" size={24} />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-left-success">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="text-success mb-1">SLA Compliance</h6>
                      <h4 className="mb-0">92%</h4>
                    </div>
                    <Shield className="text-success" size={24} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Time Series Chart Placeholder */}
          <div className="card mb-4">
            <div className="card-header">
              <h5 className="card-title mb-0">Workflow Execution Trends</h5>
            </div>
            <div className="card-body">
              <div className="text-center py-4">
                <BarChart3 className="mx-auto mb-3 text-muted" size={48} />
                <p className="text-muted">Interactive time series chart would be displayed here showing workflow execution trends over time.</p>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'performance' && (
        <>
          {/* Filters */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="input-group">
                    <span className="input-group-text">
                      <Search size={16} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search workflows..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-3">
                  <select
                    className="form-select"
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                  >
                    <option value="all">All Categories</option>
                    <option value="operations">Operations</option>
                    <option value="finance">Finance</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="hr">HR</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <div className="text-muted small d-flex align-items-center h-100">
                    {filteredPerformances.length} workflow{filteredPerformances.length !== 1 ? 's' : ''} found
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Table */}
          <div className="card">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Workflow</th>
                      <th>Executions</th>
                      <th>Success Rate</th>
                      <th>Avg Time</th>
                      <th>Efficiency</th>
                      <th>Satisfaction</th>
                      <th>Bottleneck</th>
                      <th>Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPerformances.map(performance => (
                      <tr key={performance.workflowId}>
                        <td>
                          <div>
                            <div className="fw-medium">{performance.workflowName}</div>
                            <small className="text-muted">{performance.category}</small>
                          </div>
                        </td>
                        <td>
                          <div>
                            <div className="fw-medium">{performance.totalExecutions.toLocaleString()}</div>
                            <small className="text-success">{performance.successfulExecutions} success</small>
                            {performance.failedExecutions > 0 && (
                              <small className="text-danger ms-2">{performance.failedExecutions} failed</small>
                            )}
                          </div>
                        </td>
                        <td>
                          <span className={`badge bg-${
                            (performance.successfulExecutions / performance.totalExecutions) * 100 > 95 ? 'success' :
                            (performance.successfulExecutions / performance.totalExecutions) * 100 > 85 ? 'warning' : 'danger'
                          }`}>
                            {((performance.successfulExecutions / performance.totalExecutions) * 100).toFixed(1)}%
                          </span>
                        </td>
                        <td>
                          <small className="text-muted">{performance.averageExecutionTime}h</small>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="progress me-2" style={{ width: '60px', height: '6px' }}>
                              <div
                                className={`progress-bar bg-${
                                  performance.efficiency > 90 ? 'success' :
                                  performance.efficiency > 75 ? 'warning' : 'danger'
                                }`}
                                style={{ width: `${performance.efficiency}%` }}
                              ></div>
                            </div>
                            <small>{performance.efficiency.toFixed(1)}%</small>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <span className="me-1">★</span>
                            <small>{performance.userSatisfaction.toFixed(1)}</small>
                          </div>
                        </td>
                        <td>
                          {performance.bottleneckStep ? (
                            <span className="badge bg-warning text-dark">{performance.bottleneckStep}</span>
                          ) : (
                            <span className="text-muted">None</span>
                          )}
                        </td>
                        <td>{getTrendIcon(performance.trend)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'executions' && (
        <>
          {/* Filters */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="input-group">
                    <span className="input-group-text">
                      <Search size={16} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search executions..."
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
                    <option value="running">Running</option>
                    <option value="completed">Completed</option>
                    <option value="failed">Failed</option>
                    <option value="paused">Paused</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <div className="text-muted small d-flex align-items-center h-100">
                    {filteredExecutions.length} execution{filteredExecutions.length !== 1 ? 's' : ''} found
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Executions Table */}
          <div className="card">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Execution ID</th>
                      <th>Workflow</th>
                      <th>Status</th>
                      <th>Progress</th>
                      <th>Assigned To</th>
                      <th>Priority</th>
                      <th>Duration</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredExecutions.map(execution => (
                      <tr key={execution.id}>
                        <td>
                          <code className="small">{execution.id}</code>
                        </td>
                        <td>
                          <div">
                            <div className="fw-medium">{execution.workflowName}</div>
                            <small className="text-muted">by {execution.initiatedBy}</small>
                          </div>
                        </td>
                        <td>{getStatusBadge(execution.status)}</td>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="progress me-2" style={{ width: '80px', height: '6px' }}>
                              <div
                                className="progress-bar bg-primary"
                                style={{ width: `${(execution.completedSteps / execution.totalSteps) * 100}%` }}
                              ></div>
                            </div>
                            <small>{execution.completedSteps}/{execution.totalSteps}</small>
                          </div>
                          <small className="text-muted d-block">{execution.currentStep}</small>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <User size={16} className="me-2 text-muted" />
                            <span>{execution.assignedTo}</span>
                          </div>
                        </td>
                        <td>{getPriorityBadge(execution.priority)}</td>
                        <td>
                          {execution.duration ? (
                            <small className="text-muted">{execution.duration} min</small>
                          ) : (
                            <small className="text-muted">
                              {Math.floor((new Date().getTime() - new Date(execution.startTime).getTime()) / 60000)} min
                            </small>
                          )}
                        </td>
                        <td>
                          <div className="d-flex gap-1">
                            <button
                              className="btn btn-sm btn-outline-secondary"
                              title="View Details"
                            >
                              <Eye size={14} />
                            </button>
                            {execution.status === 'running' && (
                              <button
                                className="btn btn-sm btn-outline-warning"
                                title="Pause"
                              >
                                <Pause size={14} />
                              </button>
                            )}
                            {execution.status === 'paused' && (
                              <button
                                className="btn btn-sm btn-outline-success"
                                title="Resume"
                              >
                                <Play size={14} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'bottlenecks' && (
        <div className="row">
          {bottlenecks.map(bottleneck => (
            <div key={bottleneck.id} className="col-md-6 mb-4">
              <div className={`card border-left-${
                bottleneck.severity === 'critical' ? 'danger' :
                bottleneck.severity === 'high' ? 'warning' :
                bottleneck.severity === 'medium' ? 'info' : 'secondary'
              }`}>
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h6 className="card-title mb-0">{bottleneck.workflowName}</h6>
                    <div className="d-flex align-items-center gap-2">
                      {getSeverityBadge(bottleneck.severity)}
                      {bottleneck.resolved && (
                        <span className="badge bg-success">Resolved</span>
                      )}
                    </div>
                  </div>
                  <p className="text-muted mb-2">
                    <strong>Step:</strong> {bottleneck.stepName}
                  </p>
                  <p className="card-text mb-3">{bottleneck.description}</p>
                  <div className="mb-3">
                    <strong className="text-danger">Impact:</strong>
                    <p className="mb-0 small">{bottleneck.impact}</p>
                  </div>
                  <div className="mb-3">
                    <strong className="text-info">Suggestions:</strong>
                    <ul className="mb-0 small">
                      {bottleneck.suggestions.map((suggestion, index) => (
                        <li key={index}>{suggestion}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      Detected: {new Date(bottleneck.detectedAt).toLocaleString()}
                    </small>
                    {!bottleneck.resolved && (
                      <button className="btn btn-sm btn-primary">
                        Mark Resolved
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'users' && (
        <div className="card">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Tasks</th>
                    <th>Completion Rate</th>
                    <th>Avg Time</th>
                    <th>Quality Score</th>
                    <th>Productivity</th>
                    <th>Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {userProductivity.map(user => (
                    <tr key={user.userId}>
                      <td>
                        <div className="d-flex align-items-center">
                          <User size={16} className="me-2 text-muted" />
                          <span>{user.userName}</span>
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-info">{user.role}</span>
                      </td>
                      <td>
                        <div>
                          <div className="fw-medium">{user.completedTasks}/{user.assignedTasks}</div>
                          <small className="text-muted">
                            {((user.completedTasks / user.assignedTasks) * 100).toFixed(1)}% completion
                          </small>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="progress me-2" style={{ width: '60px', height: '6px' }}>
                            <div
                              className={`progress-bar bg-${
                                (user.completedTasks / user.assignedTasks) * 100 > 90 ? 'success' :
                                (user.completedTasks / user.assignedTasks) * 100 > 75 ? 'warning' : 'danger'
                              }`}
                              style={{ width: `${(user.completedTasks / user.assignedTasks) * 100}%` }}
                            ></div>
                          </div>
                          <small>{((user.completedTasks / user.assignedTasks) * 100).toFixed(1)}%</small>
                        </div>
                      </td>
                      <td>
                        <small className="text-muted">{user.averageCompletionTime}h</small>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <span className="me-1">★</span>
                          <small>{user.qualityScore.toFixed(1)}</small>
                        </div>
                      </td>
                      <td>
                        <span className={`badge bg-${
                          user.productivity > 90 ? 'success' :
                          user.productivity > 75 ? 'warning' : 'danger'
                        }`}>
                          {user.productivity.toFixed(1)}%
                        </span>
                      </td>
                      <td>{getTrendIcon(user.trend)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <>
          {/* Step Analytics */}
          <div className="card mb-4">
            <div className="card-header">
              <h5 className="card-title mb-0">Step Performance Analytics</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Step Name</th>
                      <th>Avg Time</th>
                      <th>Completion Rate</th>
                      <th>Error Rate</th>
                      <th>Bottleneck Freq</th>
                      <th>User Rating</th>
                      <th>Trends</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stepAnalytics.map(step => (
                      <tr key={step.stepId}>
                        <td>
                          <div className="fw-medium">{step.stepName}</div>
                          <small className="text-muted">{step.executionCount} executions</small>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            {getChangeIcon(step.trends.timeChange)}
                            <span className="ms-2">{step.averageTime < 60 ? `${step.averageTime}min` : `${(step.averageTime / 60).toFixed(1)}h`}</span>
                          </div>
                        </td>
                        <td>
                          <span className={`badge bg-${step.completionRate > 95 ? 'success' : step.completionRate > 85 ? 'warning' : 'danger'}`}>
                            {step.completionRate.toFixed(1)}%
                          </span>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            {getChangeIcon(step.trends.errorChange)}
                            <span className={`ms-2 text-${step.errorRate > 10 ? 'danger' : step.errorRate > 5 ? 'warning' : 'success'}`}>
                              {step.errorRate.toFixed(1)}%
                            </span>
                          </div>
                        </td>
                        <td>
                          <span className={`badge bg-${step.bottleneckFrequency > 50 ? 'danger' : step.bottleneckFrequency > 25 ? 'warning' : 'success'}`}>
                            {step.bottleneckFrequency.toFixed(1)}%
                          </span>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <span className="me-1">★</span>
                            <small>{step.userRating.toFixed(1)}</small>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <div className="d-flex align-items-center">
                              <Clock size={12} className="me-1" />
                              {getChangeIcon(step.trends.timeChange)}
                            </div>
                            <div className="d-flex align-items-center">
                              <XCircle size={12} className="me-1" />
                              {getChangeIcon(step.trends.errorChange)}
                            </div>
                            <div className="d-flex align-items-center">
                              <Hash size={12} className="me-1" />
                              {getChangeIcon(step.trends.volumeChange)}
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Charts Placeholder */}
          <div className="row">
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h5 className="card-title mb-0">Workflow Distribution</h5>
                </div>
                <div className="card-body">
                  <div className="text-center py-4">
                    <PieChart className="mx-auto mb-3 text-muted" size={48} />
                    <p className="text-muted">Pie chart showing workflow distribution by category would be displayed here.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h5 className="card-title mb-0">Performance Trends</h5>
                </div>
                <div className="card-body">
                  <div className="text-center py-4">
                    <TrendingUp className="mx-auto mb-3 text-muted" size={48} />
                    <p className="text-muted">Line chart showing performance trends over time would be displayed here.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default WorkflowMonitoring;