import React, { useState, useEffect } from 'react';
import {
  GitBranch,
  Plus,
  Edit3,
  Trash2,
  Copy,
  Eye,
  Play,
  Pause,
  RefreshCw,
  Settings,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  Move,
  User,
  Mail,
  Bell,
  Calendar,
  Filter,
  Search,
  Save,
  X,
  MessageSquare,
  FileText,
  Zap,
  Target,
  RotateCcw,
  Send
} from 'lucide-react';

interface WorkflowStep {
  id: string;
  name: string;
  type: 'approval' | 'notification' | 'condition' | 'action' | 'delay' | 'parallel' | 'merge';
  position: { x: number; y: number };
  config: {
    assigneeType: 'user' | 'role' | 'group' | 'auto';
    assignees: string[];
    dueHours?: number;
    escalationHours?: number;
    autoApprove?: boolean;
    conditions?: WorkflowCondition[];
    actions?: WorkflowAction[];
    notificationTemplate?: string;
    requireAllApprovals?: boolean;
  };
  connections: string[];
}

interface WorkflowCondition {
  field: string;
  operator: 'equals' | 'notEquals' | 'greaterThan' | 'lessThan' | 'contains' | 'in';
  value: any;
  logicOperator?: 'AND' | 'OR';
}

interface WorkflowAction {
  type: 'email' | 'webhook' | 'update_field' | 'create_task' | 'log';
  config: Record<string, any>;
}

interface ApprovalWorkflow {
  id: string;
  name: string;
  description: string;
  category: 'expense' | 'trip' | 'maintenance' | 'user' | 'document' | 'other';
  triggerType: 'manual' | 'automatic' | 'scheduled';
  triggerConditions: WorkflowCondition[];
  steps: WorkflowStep[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  version: number;
  usageCount: number;
  averageCompletionTime: number;
  successRate: number;
  metadata: {
    maxSteps: number;
    parallelSupport: boolean;
    escalationEnabled: boolean;
    notificationsEnabled: boolean;
  };
}

interface WorkflowExecution {
  id: string;
  workflowId: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed' | 'cancelled';
  currentStep: string;
  startedAt: string;
  completedAt?: string;
  initiatedBy: string;
  contextData: Record<string, any>;
  stepHistory: WorkflowStepExecution[];
}

interface WorkflowStepExecution {
  stepId: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed' | 'failed';
  assignee: string;
  startedAt: string;
  completedAt?: string;
  comments?: string;
  duration?: number;
}

const WorkflowConfiguration: React.FC = () => {
  const [workflows, setWorkflows] = useState<ApprovalWorkflow[]>([]);
  const [executions, setExecutions] = useState<WorkflowExecution[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'workflows' | 'executions' | 'templates'>('workflows');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDesignerModal, setShowDesignerModal] = useState(false);
  const [selectedWorkflow, setSelectedWorkflow] = useState<ApprovalWorkflow | null>(null);
  const [designerSteps, setDesignerSteps] = useState<WorkflowStep[]>([]);

  const [newWorkflow, setNewWorkflow] = useState({
    name: '',
    description: '',
    category: 'other' as ApprovalWorkflow['category'],
    triggerType: 'manual' as ApprovalWorkflow['triggerType'],
    isActive: true
  });

  const availableUsers = [
    { id: '1', name: 'John Admin', role: 'admin' },
    { id: '2', name: 'Jane Manager', role: 'manager' },
    { id: '3', name: 'Bob Supervisor', role: 'supervisor' },
    { id: '4', name: 'Alice HR', role: 'hr' }
  ];

  const availableRoles = [
    'admin', 'manager', 'supervisor', 'hr', 'finance', 'operations'
  ];

  useEffect(() => {
    loadWorkflows();
    loadExecutions();
  }, []);

  const loadWorkflows = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API call
      const mockWorkflows: ApprovalWorkflow[] = [
        {
          id: '1',
          name: 'Expense Approval Workflow',
          description: 'Multi-step approval process for expense claims',
          category: 'expense',
          triggerType: 'automatic',
          triggerConditions: [
            {
              field: 'amount',
              operator: 'greaterThan',
              value: 100
            }
          ],
          steps: [
            {
              id: 'step1',
              name: 'Manager Approval',
              type: 'approval',
              position: { x: 100, y: 100 },
              config: {
                assigneeType: 'role',
                assignees: ['manager'],
                dueHours: 24,
                escalationHours: 48,
                autoApprove: false
              },
              connections: ['step2']
            },
            {
              id: 'step2',
              name: 'Finance Review',
              type: 'approval',
              position: { x: 100, y: 200 },
              config: {
                assigneeType: 'role',
                assignees: ['finance'],
                dueHours: 48,
                escalationHours: 96,
                conditions: [
                  {
                    field: 'amount',
                    operator: 'greaterThan',
                    value: 500
                  }
                ]
              },
              connections: ['step3']
            },
            {
              id: 'step3',
              name: 'Final Notification',
              type: 'notification',
              position: { x: 100, y: 300 },
              config: {
                assigneeType: 'user',
                assignees: ['submitter'],
                notificationTemplate: 'expense_approved'
              },
              connections: []
            }
          ],
          isActive: true,
          createdAt: '2024-01-15T10:00:00Z',
          updatedAt: '2024-03-10T14:30:00Z',
          createdBy: 'admin',
          version: 3,
          usageCount: 142,
          averageCompletionTime: 28800, // 8 hours in seconds
          successRate: 94.5,
          metadata: {
            maxSteps: 5,
            parallelSupport: false,
            escalationEnabled: true,
            notificationsEnabled: true
          }
        },
        {
          id: '2',
          name: 'Trip Authorization Workflow',
          description: 'Approval process for trip bookings and changes',
          category: 'trip',
          triggerType: 'manual',
          triggerConditions: [],
          steps: [
            {
              id: 'step1',
              name: 'Supervisor Review',
              type: 'approval',
              position: { x: 100, y: 100 },
              config: {
                assigneeType: 'role',
                assignees: ['supervisor'],
                dueHours: 12,
                escalationHours: 24,
                autoApprove: false
              },
              connections: ['step2', 'step3']
            },
            {
              id: 'step2',
              name: 'Fleet Manager Approval',
              type: 'approval',
              position: { x: 50, y: 200 },
              config: {
                assigneeType: 'user',
                assignees: ['fleet_manager'],
                dueHours: 24,
                conditions: [
                  {
                    field: 'vehicle_type',
                    operator: 'equals',
                    value: 'premium'
                  }
                ]
              },
              connections: ['step4']
            },
            {
              id: 'step3',
              name: 'Safety Check',
              type: 'condition',
              position: { x: 150, y: 200 },
              config: {
                assigneeType: 'auto',
                assignees: [],
                conditions: [
                  {
                    field: 'driver_license_valid',
                    operator: 'equals',
                    value: true
                  }
                ]
              },
              connections: ['step4']
            },
            {
              id: 'step4',
              name: 'Booking Confirmation',
              type: 'action',
              position: { x: 100, y: 300 },
              config: {
                assigneeType: 'auto',
                assignees: [],
                actions: [
                  {
                    type: 'update_field',
                    config: { field: 'status', value: 'confirmed' }
                  },
                  {
                    type: 'email',
                    config: { template: 'trip_confirmed', recipient: 'customer' }
                  }
                ]
              },
              connections: []
            }
          ],
          isActive: true,
          createdAt: '2024-02-01T09:15:00Z',
          updatedAt: '2024-03-05T16:45:00Z',
          createdBy: 'admin',
          version: 2,
          usageCount: 89,
          averageCompletionTime: 7200, // 2 hours
          successRate: 98.2,
          metadata: {
            maxSteps: 8,
            parallelSupport: true,
            escalationEnabled: true,
            notificationsEnabled: true
          }
        },
        {
          id: '3',
          name: 'User Onboarding Workflow',
          description: 'Automated workflow for new user setup and training',
          category: 'user',
          triggerType: 'automatic',
          triggerConditions: [
            {
              field: 'user_status',
              operator: 'equals',
              value: 'new'
            }
          ],
          steps: [
            {
              id: 'step1',
              name: 'HR Documentation',
              type: 'approval',
              position: { x: 100, y: 100 },
              config: {
                assigneeType: 'role',
                assignees: ['hr'],
                dueHours: 48,
                escalationHours: 96
              },
              connections: ['step2']
            },
            {
              id: 'step2',
              name: 'System Setup',
              type: 'action',
              position: { x: 100, y: 200 },
              config: {
                assigneeType: 'auto',
                assignees: [],
                actions: [
                  {
                    type: 'create_task',
                    config: { title: 'Create user accounts', assignee: 'it_admin' }
                  }
                ]
              },
              connections: ['step3']
            },
            {
              id: 'step3',
              name: 'Training Assignment',
              type: 'notification',
              position: { x: 100, y: 300 },
              config: {
                assigneeType: 'user',
                assignees: ['new_user'],
                notificationTemplate: 'training_assignment'
              },
              connections: []
            }
          ],
          isActive: false,
          createdAt: '2024-02-15T11:30:00Z',
          updatedAt: '2024-02-20T08:20:00Z',
          createdBy: 'hr',
          version: 1,
          usageCount: 23,
          averageCompletionTime: 172800, // 48 hours
          successRate: 87.0,
          metadata: {
            maxSteps: 6,
            parallelSupport: false,
            escalationEnabled: true,
            notificationsEnabled: true
          }
        }
      ];

      setWorkflows(mockWorkflows);
    } catch (error) {
      console.error('Failed to load workflows:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadExecutions = async () => {
    try {
      // Mock execution data
      const mockExecutions: WorkflowExecution[] = [
        {
          id: 'exec1',
          workflowId: '1',
          status: 'in_progress',
          currentStep: 'step2',
          startedAt: '2024-03-15T10:30:00Z',
          initiatedBy: 'john_doe',
          contextData: {
            amount: 750,
            category: 'travel',
            description: 'Client meeting expenses'
          },
          stepHistory: [
            {
              stepId: 'step1',
              status: 'approved',
              assignee: 'manager1',
              startedAt: '2024-03-15T10:30:00Z',
              completedAt: '2024-03-15T11:15:00Z',
              comments: 'Approved - legitimate business expense',
              duration: 2700
            },
            {
              stepId: 'step2',
              status: 'pending',
              assignee: 'finance1',
              startedAt: '2024-03-15T11:15:00Z'
            }
          ]
        },
        {
          id: 'exec2',
          workflowId: '2',
          status: 'completed',
          currentStep: 'step4',
          startedAt: '2024-03-14T14:20:00Z',
          completedAt: '2024-03-14T16:30:00Z',
          initiatedBy: 'customer123',
          contextData: {
            vehicle_type: 'standard',
            pickup_time: '2024-03-16T09:00:00Z',
            destination: 'Airport'
          },
          stepHistory: [
            {
              stepId: 'step1',
              status: 'approved',
              assignee: 'supervisor1',
              startedAt: '2024-03-14T14:20:00Z',
              completedAt: '2024-03-14T15:00:00Z',
              duration: 2400
            },
            {
              stepId: 'step3',
              status: 'completed',
              assignee: 'system',
              startedAt: '2024-03-14T15:00:00Z',
              completedAt: '2024-03-14T15:01:00Z',
              duration: 60
            },
            {
              stepId: 'step4',
              status: 'completed',
              assignee: 'system',
              startedAt: '2024-03-14T15:01:00Z',
              completedAt: '2024-03-14T16:30:00Z',
              duration: 5340
            }
          ]
        }
      ];

      setExecutions(mockExecutions);
    } catch (error) {
      console.error('Failed to load executions:', error);
    }
  };

  const createWorkflow = async () => {
    if (!newWorkflow.name.trim()) {
      alert('Workflow name is required');
      return;
    }

    try {
      setLoading(true);
      const workflow: ApprovalWorkflow = {
        id: Date.now().toString(),
        name: newWorkflow.name,
        description: newWorkflow.description,
        category: newWorkflow.category,
        triggerType: newWorkflow.triggerType,
        triggerConditions: [],
        steps: [],
        isActive: newWorkflow.isActive,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'current-user',
        version: 1,
        usageCount: 0,
        averageCompletionTime: 0,
        successRate: 0,
        metadata: {
          maxSteps: 10,
          parallelSupport: true,
          escalationEnabled: true,
          notificationsEnabled: true
        }
      };

      setWorkflows(prev => [workflow, ...prev]);
      setShowCreateModal(false);
      resetNewWorkflow();
    } catch (error) {
      console.error('Failed to create workflow:', error);
      alert('Failed to create workflow');
    } finally {
      setLoading(false);
    }
  };

  const updateWorkflow = async () => {
    if (!selectedWorkflow) return;

    try {
      setLoading(true);
      const updatedWorkflow = {
        ...selectedWorkflow,
        steps: designerSteps,
        updatedAt: new Date().toISOString(),
        version: selectedWorkflow.version + 1
      };

      setWorkflows(prev => prev.map(workflow => 
        workflow.id === selectedWorkflow.id ? updatedWorkflow : workflow
      ));
      
      setShowEditModal(false);
      setShowDesignerModal(false);
      setSelectedWorkflow(null);
      setDesignerSteps([]);
    } catch (error) {
      console.error('Failed to update workflow:', error);
      alert('Failed to update workflow');
    } finally {
      setLoading(false);
    }
  };

  const deleteWorkflow = async (workflowId: string) => {
    if (!confirm('Are you sure you want to delete this workflow?')) return;

    try {
      setWorkflows(prev => prev.filter(workflow => workflow.id !== workflowId));
    } catch (error) {
      console.error('Failed to delete workflow:', error);
      alert('Failed to delete workflow');
    }
  };

  const duplicateWorkflow = async (workflow: ApprovalWorkflow) => {
    try {
      const duplicated: ApprovalWorkflow = {
        ...workflow,
        id: Date.now().toString(),
        name: `${workflow.name} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        usageCount: 0,
        version: 1
      };

      setWorkflows(prev => [duplicated, ...prev]);
    } catch (error) {
      console.error('Failed to duplicate workflow:', error);
      alert('Failed to duplicate workflow');
    }
  };

  const toggleWorkflowStatus = async (workflowId: string) => {
    try {
      setWorkflows(prev => prev.map(workflow => 
        workflow.id === workflowId 
          ? { ...workflow, isActive: !workflow.isActive, updatedAt: new Date().toISOString() }
          : workflow
      ));
    } catch (error) {
      console.error('Failed to toggle workflow status:', error);
    }
  };

  const openWorkflowDesigner = (workflow: ApprovalWorkflow) => {
    setSelectedWorkflow(workflow);
    setDesignerSteps([...workflow.steps]);
    setShowDesignerModal(true);
  };

  const addWorkflowStep = (type: WorkflowStep['type']) => {
    const newStep: WorkflowStep = {
      id: `step_${Date.now()}`,
      name: `New ${type.charAt(0).toUpperCase() + type.slice(1)} Step`,
      type,
      position: { x: 100 + designerSteps.length * 50, y: 100 + designerSteps.length * 100 },
      config: getDefaultStepConfig(type),
      connections: []
    };

    setDesignerSteps(prev => [...prev, newStep]);
  };

  const getDefaultStepConfig = (type: WorkflowStep['type']) => {
    switch (type) {
      case 'approval':
        return {
          assigneeType: 'role' as 'role',
          assignees: ['manager'],
          dueHours: 24,
          escalationHours: 48,
          autoApprove: false
        };
      case 'notification':
        return {
          assigneeType: 'user' as 'user',
          assignees: ['submitter'],
          notificationTemplate: 'default'
        };
      case 'condition':
        return {
          assigneeType: 'auto' as 'auto',
          assignees: [],
          conditions: []
        };
      case 'action':
        return {
          assigneeType: 'auto' as 'auto',
          assignees: [],
          actions: []
        };
      default:
        return {
          assigneeType: 'auto' as 'auto',
          assignees: []
        };
    }
  };

  const resetNewWorkflow = () => {
    setNewWorkflow({
      name: '',
      description: '',
      category: 'other',
      triggerType: 'manual',
      isActive: true
    });
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: <span className="badge bg-warning">Pending</span>,
      in_progress: <span className="badge bg-info">In Progress</span>,
      completed: <span className="badge bg-success">Completed</span>,
      failed: <span className="badge bg-danger">Failed</span>,
      cancelled: <span className="badge bg-secondary">Cancelled</span>,
      approved: <span className="badge bg-success">Approved</span>,
      rejected: <span className="badge bg-danger">Rejected</span>
    };
    return badges[status as keyof typeof badges] || <span className="badge bg-secondary">{status}</span>;
  };

  const getCategoryIcon = (category: ApprovalWorkflow['category']) => {
    const icons = {
      expense: <DollarSign className="text-success" size={16} />,
      trip: <Car className="text-primary" size={16} />,
      maintenance: <Settings className="text-warning" size={16} />,
      user: <User className="text-info" size={16} />,
      document: <FileText className="text-secondary" size={16} />,
      other: <GitBranch className="text-muted" size={16} />
    };
    return icons[category];
  };

  const getStepTypeIcon = (type: WorkflowStep['type']) => {
    const icons = {
      approval: <CheckCircle className="text-primary" size={16} />,
      notification: <Bell className="text-info" size={16} />,
      condition: <Target className="text-warning" size={16} />,
      action: <Zap className="text-success" size={16} />,
      delay: <Clock className="text-secondary" size={16} />,
      parallel: <GitBranch className="text-purple" size={16} />,
      merge: <Merge className="text-dark" size={16} />
    };
    return icons[type];
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m`;
    return `${seconds}s`;
  };

  const filteredWorkflows = workflows.filter(workflow => {
    const matchesSearch = workflow.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workflow.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || workflow.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && workflow.isActive) ||
                         (filterStatus === 'inactive' && !workflow.isActive);
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Workflow Configuration</h1>
          <p className="text-muted mb-0">Design and manage approval workflows and business processes</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={() => { loadWorkflows(); loadExecutions(); }}
            disabled={loading}
          >
            <RefreshCw className="me-2" size={16} />
            Refresh
          </button>
          <button
            className="btn btn-primary"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="me-2" size={16} />
            Create Workflow
          </button>
        </div>
      </div>

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'workflows' ? 'active' : ''}`}
            onClick={() => setActiveTab('workflows')}
          >
            <GitBranch className="me-2" size={16} />
            Workflows ({workflows.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'executions' ? 'active' : ''}`}
            onClick={() => setActiveTab('executions')}
          >
            <Play className="me-2" size={16} />
            Executions ({executions.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'templates' ? 'active' : ''}`}
            onClick={() => setActiveTab('templates')}
          >
            <FileText className="me-2" size={16} />
            Templates
          </button>
        </li>
      </ul>

      {/* Workflows Tab */}
      {activeTab === 'workflows' && (
        <>
          {/* Filters */}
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
                    <option value="expense">Expense</option>
                    <option value="trip">Trip</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="user">User</option>
                    <option value="document">Document</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="col-md-3">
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
                <div className="col-md-2">
                  <div className="text-muted small d-flex align-items-center h-100">
                    {filteredWorkflows.length} workflow{filteredWorkflows.length !== 1 ? 's' : ''}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Workflows List */}
          <div className="card">
            <div className="card-body">
              {loading ? (
                <div className="text-center py-4">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : filteredWorkflows.length === 0 ? (
                <div className="text-center py-4">
                  <GitBranch className="mx-auto mb-3 text-muted" size={48} />
                  <h5>No workflows found</h5>
                  <p className="text-muted">Create your first workflow to get started.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Workflow</th>
                        <th>Category</th>
                        <th>Status</th>
                        <th>Steps</th>
                        <th>Usage</th>
                        <th>Success Rate</th>
                        <th>Avg Time</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredWorkflows.map(workflow => (
                        <tr key={workflow.id}>
                          <td>
                            <div>
                              <div className="fw-medium d-flex align-items-center">
                                {getCategoryIcon(workflow.category)}
                                <span className="ms-2">{workflow.name}</span>
                              </div>
                              <small className="text-muted">{workflow.description}</small>
                              <div className="mt-1">
                                <span className="badge bg-light text-dark me-1">
                                  v{workflow.version}
                                </span>
                                <span className="badge bg-info text-white">
                                  {workflow.triggerType}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="badge bg-secondary text-capitalize">
                              {workflow.category}
                            </span>
                          </td>
                          <td>
                            {workflow.isActive ? (
                              <span className="badge bg-success">Active</span>
                            ) : (
                              <span className="badge bg-secondary">Inactive</span>
                            )}
                          </td>
                          <td>
                            <span className="badge bg-primary">
                              {workflow.steps.length} steps
                            </span>
                          </td>
                          <td>
                            <small className="text-muted">
                              {workflow.usageCount.toLocaleString()} times
                            </small>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '6px' }}>
                                <div
                                  className="progress-bar bg-success"
                                  style={{ width: `${workflow.successRate}%` }}
                                ></div>
                              </div>
                              <small className="text-muted">{workflow.successRate}%</small>
                            </div>
                          </td>
                          <td>
                            <small className="text-muted">
                              {formatDuration(workflow.averageCompletionTime)}
                            </small>
                          </td>
                          <td>
                            <div className="d-flex gap-1">
                              <button
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => openWorkflowDesigner(workflow)}
                                title="Design"
                              >
                                <Edit3 size={14} />
                              </button>
                              <button
                                className="btn btn-sm btn-outline-success"
                                onClick={() => duplicateWorkflow(workflow)}
                                title="Duplicate"
                              >
                                <Copy size={14} />
                              </button>
                              <button
                                className={`btn btn-sm ${workflow.isActive ? 'btn-outline-warning' : 'btn-outline-success'}`}
                                onClick={() => toggleWorkflowStatus(workflow.id)}
                                title={workflow.isActive ? 'Deactivate' : 'Activate'}
                              >
                                {workflow.isActive ? <Pause size={14} /> : <Play size={14} />}
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => deleteWorkflow(workflow.id)}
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

      {/* Executions Tab */}
      {activeTab === 'executions' && (
        <div className="card">
          <div className="card-body">
            {executions.length === 0 ? (
              <div className="text-center py-4">
                <Play className="mx-auto mb-3 text-muted" size={48} />
                <h5>No workflow executions found</h5>
                <p className="text-muted">Workflow execution history will appear here.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Execution</th>
                      <th>Workflow</th>
                      <th>Status</th>
                      <th>Current Step</th>
                      <th>Started</th>
                      <th>Duration</th>
                      <th>Initiated By</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {executions.map(execution => {
                      const workflow = workflows.find(w => w.id === execution.workflowId);
                      const duration = execution.completedAt 
                        ? new Date(execution.completedAt).getTime() - new Date(execution.startedAt).getTime()
                        : Date.now() - new Date(execution.startedAt).getTime();
                      
                      return (
                        <tr key={execution.id}>
                          <td>
                            <div>
                              <code className="text-primary">{execution.id}</code>
                            </div>
                          </td>
                          <td>
                            <div>
                              <div className="fw-medium">{workflow?.name || 'Unknown'}</div>
                              <small className="text-muted">{workflow?.category}</small>
                            </div>
                          </td>
                          <td>{getStatusBadge(execution.status)}</td>
                          <td>
                            <small className="text-muted">
                              {execution.currentStep || 'Completed'}
                            </small>
                          </td>
                          <td>
                            <small className="text-muted">
                              {new Date(execution.startedAt).toLocaleString()}
                            </small>
                          </td>
                          <td>
                            <small className="text-muted">
                              {formatDuration(Math.floor(duration / 1000))}
                            </small>
                          </td>
                          <td>
                            <small className="text-muted">{execution.initiatedBy}</small>
                          </td>
                          <td>
                            <button
                              className="btn btn-sm btn-outline-secondary"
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
            )}
          </div>
        </div>
      )}

      {/* Templates Tab */}
      {activeTab === 'templates' && (
        <div className="card">
          <div className="card-body">
            <div className="text-center py-4">
              <FileText className="mx-auto mb-3 text-muted" size={48} />
              <h5>Workflow Templates</h5>
              <p className="text-muted">Pre-built workflow templates. Coming soon!</p>
            </div>
          </div>
        </div>
      )}

      {/* Create Workflow Modal */}
      {showCreateModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Create Workflow</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowCreateModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Workflow Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newWorkflow.name}
                    onChange={(e) => setNewWorkflow(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Expense Approval Process"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    value={newWorkflow.description}
                    onChange={(e) => setNewWorkflow(prev => ({ ...prev, description: e.target.value }))}
                    rows={2}
                    placeholder="Describe what this workflow does"
                  />
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Category</label>
                      <select
                        className="form-select"
                        value={newWorkflow.category}
                        onChange={(e) => setNewWorkflow(prev => ({ ...prev, category: e.target.value as ApprovalWorkflow['category'] }))}
                      >
                        <option value="expense">Expense</option>
                        <option value="trip">Trip</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="user">User</option>
                        <option value="document">Document</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Trigger Type</label>
                      <select
                        className="form-select"
                        value={newWorkflow.triggerType}
                        onChange={(e) => setNewWorkflow(prev => ({ ...prev, triggerType: e.target.value as ApprovalWorkflow['triggerType'] }))}
                      >
                        <option value="manual">Manual</option>
                        <option value="automatic">Automatic</option>
                        <option value="scheduled">Scheduled</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={newWorkflow.isActive}
                    onChange={(e) => setNewWorkflow(prev => ({ ...prev, isActive: e.target.checked }))}
                  />
                  <label className="form-check-label">
                    Active (ready to use)
                  </label>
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
                  onClick={createWorkflow}
                  disabled={!newWorkflow.name.trim() || loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Creating...
                    </>
                  ) : (
                    'Create Workflow'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Workflow Designer Modal */}
      {showDesignerModal && selectedWorkflow && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-fullscreen">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Workflow Designer: {selectedWorkflow.name}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDesignerModal(false)}
                ></button>
              </div>
              <div className="modal-body p-0">
                <div className="d-flex h-100">
                  {/* Step Palette */}
                  <div className="bg-light border-end p-3" style={{ width: '250px' }}>
                    <h6 className="mb-3">Add Steps</h6>
                    <div className="d-grid gap-2">
                      <button
                        className="btn btn-outline-primary btn-sm text-start"
                        onClick={() => addWorkflowStep('approval')}
                      >
                        <CheckCircle size={14} className="me-2" />
                        Approval
                      </button>
                      <button
                        className="btn btn-outline-info btn-sm text-start"
                        onClick={() => addWorkflowStep('notification')}
                      >
                        <Bell size={14} className="me-2" />
                        Notification
                      </button>
                      <button
                        className="btn btn-outline-warning btn-sm text-start"
                        onClick={() => addWorkflowStep('condition')}
                      >
                        <Target size={14} className="me-2" />
                        Condition
                      </button>
                      <button
                        className="btn btn-outline-success btn-sm text-start"
                        onClick={() => addWorkflowStep('action')}
                      >
                        <Zap size={14} className="me-2" />
                        Action
                      </button>
                      <button
                        className="btn btn-outline-secondary btn-sm text-start"
                        onClick={() => addWorkflowStep('delay')}
                      >
                        <Clock size={14} className="me-2" />
                        Delay
                      </button>
                    </div>

                    <hr className="my-3" />

                    <h6 className="mb-3">Step Properties</h6>
                    <div className="text-muted small">
                      Select a step to edit its properties
                    </div>
                  </div>

                  {/* Design Canvas */}
                  <div className="flex-grow-1 p-3 position-relative overflow-auto">
                    <div 
                      className="workflow-canvas border border-dashed rounded p-3"
                      style={{ minHeight: '500px', backgroundColor: '#fafafa' }}
                    >
                      {designerSteps.length === 0 ? (
                        <div className="text-center py-5 text-muted">
                          <GitBranch size={48} className="mb-3" />
                          <p>Start designing your workflow by adding steps from the left panel.</p>
                        </div>
                      ) : (
                        <div>
                          {designerSteps.map((step, index) => (
                            <div
                              key={step.id}
                              className="workflow-step card mb-3 shadow-sm"
                              style={{
                                position: 'absolute',
                                left: step.position.x,
                                top: step.position.y,
                                width: '200px',
                                cursor: 'move'
                              }}
                            >
                              <div className="card-body p-2">
                                <div className="d-flex align-items-center justify-content-between">
                                  <div className="d-flex align-items-center">
                                    {getStepTypeIcon(step.type)}
                                    <small className="ms-2 fw-medium">{step.name}</small>
                                  </div>
                                  <button
                                    className="btn btn-sm btn-outline-danger p-1"
                                    onClick={() => setDesignerSteps(prev => prev.filter(s => s.id !== step.id))}
                                  >
                                    <X size={12} />
                                  </button>
                                </div>
                                <div className="mt-1">
                                  <small className="text-muted text-capitalize">{step.type}</small>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowDesignerModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={updateWorkflow}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="me-2" size={16} />
                      Save Workflow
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

export default WorkflowConfiguration;