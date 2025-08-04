import React, { useState, useEffect } from 'react';
import {
  Zap,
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
  Code,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  User,
  Calendar,
  Database,
  GitBranch,
  Target,
  Activity,
  Layers,
  ArrowRight,
  Hash,
  Type,
  ToggleLeft,
  List,
  FileText,
  Bell
} from 'lucide-react';

interface BusinessRule {
  id: string;
  name: string;
  description: string;
  category: 'validation' | 'calculation' | 'notification' | 'automation' | 'approval' | 'security';
  priority: number;
  isActive: boolean;
  conditions: RuleCondition[];
  actions: RuleAction[];
  schedule?: RuleSchedule;
  metadata: {
    executionCount: number;
    lastExecuted: string | null;
    averageExecutionTime: number;
    successRate: number;
    errorCount: number;
  };
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  tags: string[];
  version: number;
}

interface RuleCondition {
  id: string;
  field: string;
  operator: 'equals' | 'notEquals' | 'greaterThan' | 'lessThan' | 'greaterThanOrEqual' | 'lessThanOrEqual' | 'contains' | 'notContains' | 'startsWith' | 'endsWith' | 'in' | 'notIn' | 'between' | 'exists' | 'notExists';
  value: any;
  dataType: 'string' | 'number' | 'boolean' | 'date' | 'array' | 'object';
  logicOperator: 'AND' | 'OR';
  groupId?: string;
}

interface RuleAction {
  id: string;
  type: 'email' | 'webhook' | 'update_field' | 'create_record' | 'delete_record' | 'notification' | 'approval_request' | 'calculation' | 'log' | 'api_call';
  config: Record<string, any>;
  order: number;
  isAsync: boolean;
  retryConfig?: {
    maxRetries: number;
    retryDelay: number;
    backoffStrategy: 'linear' | 'exponential';
  };
}

interface RuleSchedule {
  type: 'immediate' | 'delayed' | 'recurring';
  delay?: number;
  cronExpression?: string;
  timezone?: string;
  startDate?: string;
  endDate?: string;
}

interface RuleExecution {
  id: string;
  ruleId: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
  startTime: string;
  endTime?: string;
  executionTime?: number;
  input: Record<string, any>;
  output?: Record<string, any>;
  error?: string;
  triggeredBy: string;
}

interface RuleTemplate {
  id: string;
  name: string;
  description: string;
  category: BusinessRule['category'];
  conditions: Omit<RuleCondition, 'id'>[];
  actions: Omit<RuleAction, 'id'>[];
  tags: string[];
}

const BusinessRuleEngine: React.FC = () => {
  const [rules, setRules] = useState<BusinessRule[]>([]);
  const [templates, setTemplates] = useState<RuleTemplate[]>([]);
  const [executions, setExecutions] = useState<RuleExecution[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showTestModal, setShowTestModal] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [selectedRule, setSelectedRule] = useState<BusinessRule | null>(null);
  const [activeTab, setActiveTab] = useState<'rules' | 'executions' | 'templates'>('rules');

  const [newRule, setNewRule] = useState({
    name: '',
    description: '',
    category: 'validation' as BusinessRule['category'],
    priority: 1,
    isActive: true,
    conditions: [] as RuleCondition[],
    actions: [] as RuleAction[],
    tags: [] as string[]
  });

  const [testData, setTestData] = useState<Record<string, any>>({});

  useEffect(() => {
    loadRules();
    loadTemplates();
    loadExecutions();
  }, []);

  const loadRules = async () => {
    setLoading(true);
    try {
      const mockRules: BusinessRule[] = [
        {
          id: '1',
          name: 'Trip Validation Rule',
          description: 'Validates trip data before processing',
          category: 'validation',
          priority: 1,
          isActive: true,
          conditions: [
            {
              id: '1',
              field: 'trip.distance',
              operator: 'greaterThan',
              value: 0,
              dataType: 'number',
              logicOperator: 'AND'
            },
            {
              id: '2',
              field: 'trip.driver',
              operator: 'exists',
              value: null,
              dataType: 'object',
              logicOperator: 'AND'
            }
          ],
          actions: [
            {
              id: '1',
              type: 'notification',
              config: {
                message: 'Trip validation failed',
                recipients: ['fleet.manager@triplink.com']
              },
              order: 1,
              isAsync: false
            }
          ],
          metadata: {
            executionCount: 1247,
            lastExecuted: '2024-03-15T14:30:00Z',
            averageExecutionTime: 150,
            successRate: 98.5,
            errorCount: 18
          },
          createdAt: '2024-01-15T10:00:00Z',
          updatedAt: '2024-03-10T16:45:00Z',
          createdBy: 'admin',
          tags: ['validation', 'trip', 'safety'],
          version: 3
        },
        {
          id: '2',
          name: 'Driver Overtime Alert',
          description: 'Alert when driver exceeds maximum driving hours',
          category: 'notification',
          priority: 2,
          isActive: true,
          conditions: [
            {
              id: '1',
              field: 'driver.hoursWorked',
              operator: 'greaterThan',
              value: 10,
              dataType: 'number',
              logicOperator: 'AND'
            }
          ],
          actions: [
            {
              id: '1',
              type: 'email',
              config: {
                template: 'driver_overtime_alert',
                recipients: ['manager@triplink.com', 'hr@triplink.com']
              },
              order: 1,
              isAsync: true
            },
            {
              id: '2',
              type: 'update_field',
              config: {
                entity: 'driver',
                field: 'status',
                value: 'overtime_alert'
              },
              order: 2,
              isAsync: false
            }
          ],
          metadata: {
            executionCount: 89,
            lastExecuted: '2024-03-14T22:15:00Z',
            averageExecutionTime: 320,
            successRate: 100,
            errorCount: 0
          },
          createdAt: '2024-02-01T09:30:00Z',
          updatedAt: '2024-02-20T11:20:00Z',
          createdBy: 'fleet_manager',
          tags: ['driver', 'overtime', 'compliance'],
          version: 2
        },
        {
          id: '3',
          name: 'Fuel Cost Calculation',
          description: 'Calculate fuel costs based on trip distance and current fuel prices',
          category: 'calculation',
          priority: 3,
          isActive: true,
          conditions: [
            {
              id: '1',
              field: 'trip.status',
              operator: 'equals',
              value: 'completed',
              dataType: 'string',
              logicOperator: 'AND'
            }
          ],
          actions: [
            {
              id: '1',
              type: 'calculation',
              config: {
                formula: 'trip.distance * vehicle.fuelEfficiency * fuelPrice.current',
                outputField: 'trip.fuelCost'
              },
              order: 1,
              isAsync: false
            },
            {
              id: '2',
              type: 'update_field',
              config: {
                entity: 'trip',
                field: 'calculatedCosts.fuel',
                value: '{{calculation.result}}'
              },
              order: 2,
              isAsync: false
            }
          ],
          metadata: {
            executionCount: 2156,
            lastExecuted: '2024-03-15T18:45:00Z',
            averageExecutionTime: 85,
            successRate: 99.8,
            errorCount: 4
          },
          createdAt: '2024-01-20T14:15:00Z',
          updatedAt: '2024-03-01T10:30:00Z',
          createdBy: 'analyst',
          tags: ['calculation', 'fuel', 'cost'],
          version: 1
        },
        {
          id: '4',
          name: 'Automatic Approval for Small Expenses',
          description: 'Auto-approve expenses under $100',
          category: 'approval',
          priority: 4,
          isActive: true,
          conditions: [
            {
              id: '1',
              field: 'expense.amount',
              operator: 'lessThan',
              value: 100,
              dataType: 'number',
              logicOperator: 'AND'
            },
            {
              id: '2',
              field: 'expense.category',
              operator: 'in',
              value: ['fuel', 'tolls', 'parking'],
              dataType: 'array',
              logicOperator: 'AND'
            }
          ],
          actions: [
            {
              id: '1',
              type: 'update_field',
              config: {
                entity: 'expense',
                field: 'status',
                value: 'approved'
              },
              order: 1,
              isAsync: false
            },
            {
              id: '2',
              type: 'notification',
              config: {
                template: 'expense_auto_approved',
                recipients: ['{{expense.submittedBy}}']
              },
              order: 2,
              isAsync: true
            }
          ],
          metadata: {
            executionCount: 567,
            lastExecuted: '2024-03-15T16:20:00Z',
            averageExecutionTime: 95,
            successRate: 100,
            errorCount: 0
          },
          createdAt: '2024-02-10T11:45:00Z',
          updatedAt: '2024-03-05T09:15:00Z',
          createdBy: 'finance_admin',
          tags: ['approval', 'expense', 'automation'],
          version: 1
        }
      ];

      setRules(mockRules);
    } catch (error) {
      console.error('Failed to load rules:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadTemplates = async () => {
    try {
      const mockTemplates: RuleTemplate[] = [
        {
          id: '1',
          name: 'Trip Validation',
          description: 'Standard trip validation template',
          category: 'validation',
          conditions: [
            {
              field: 'trip.distance',
              operator: 'greaterThan',
              value: 0,
              dataType: 'number',
              logicOperator: 'AND'
            }
          ],
          actions: [
            {
              type: 'notification',
              config: { message: 'Validation failed' },
              order: 1,
              isAsync: false
            }
          ],
          tags: ['validation', 'trip']
        },
        {
          id: '2',
          name: 'Auto Approval',
          description: 'Automatic approval for qualifying items',
          category: 'approval',
          conditions: [
            {
              field: 'amount',
              operator: 'lessThan',
              value: 100,
              dataType: 'number',
              logicOperator: 'AND'
            }
          ],
          actions: [
            {
              type: 'update_field',
              config: { field: 'status', value: 'approved' },
              order: 1,
              isAsync: false
            }
          ],
          tags: ['approval', 'automation']
        }
      ];

      setTemplates(mockTemplates);
    } catch (error) {
      console.error('Failed to load templates:', error);
    }
  };

  const loadExecutions = async () => {
    try {
      const mockExecutions: RuleExecution[] = [
        {
          id: '1',
          ruleId: '1',
          status: 'completed',
          startTime: '2024-03-15T14:30:00Z',
          endTime: '2024-03-15T14:30:01Z',
          executionTime: 150,
          input: { tripId: 'TRP-12345', distance: 45.2 },
          output: { valid: true },
          triggeredBy: 'system'
        },
        {
          id: '2',
          ruleId: '2',
          status: 'failed',
          startTime: '2024-03-15T14:25:00Z',
          endTime: '2024-03-15T14:25:02Z',
          executionTime: 2000,
          input: { driverId: 'DRV-789', hoursWorked: 12 },
          error: 'Email service unavailable',
          triggeredBy: 'scheduler'
        }
      ];

      setExecutions(mockExecutions);
    } catch (error) {
      console.error('Failed to load executions:', error);
    }
  };

  const createRule = async () => {
    if (!newRule.name.trim() || newRule.conditions.length === 0 || newRule.actions.length === 0) {
      alert('Rule name, conditions, and actions are required');
      return;
    }

    try {
      setLoading(true);
      
      const rule: BusinessRule = {
        id: Date.now().toString(),
        name: newRule.name,
        description: newRule.description,
        category: newRule.category,
        priority: newRule.priority,
        isActive: newRule.isActive,
        conditions: newRule.conditions,
        actions: newRule.actions,
        metadata: {
          executionCount: 0,
          lastExecuted: null,
          averageExecutionTime: 0,
          successRate: 0,
          errorCount: 0
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'current-user',
        tags: newRule.tags,
        version: 1
      };

      setRules(prev => [rule, ...prev]);
      setShowCreateModal(false);
      resetNewRule();
    } catch (error) {
      console.error('Failed to create rule:', error);
      alert('Failed to create rule');
    } finally {
      setLoading(false);
    }
  };

  const updateRule = async () => {
    if (!selectedRule) return;

    try {
      setLoading(true);
      
      const updatedRule = {
        ...selectedRule,
        updatedAt: new Date().toISOString(),
        version: selectedRule.version + 1
      };

      setRules(prev => prev.map(rule => 
        rule.id === selectedRule.id ? updatedRule : rule
      ));
      
      setShowEditModal(false);
      setSelectedRule(null);
    } catch (error) {
      console.error('Failed to update rule:', error);
      alert('Failed to update rule');
    } finally {
      setLoading(false);
    }
  };

  const deleteRule = async (ruleId: string) => {
    if (!confirm('Are you sure you want to delete this rule?')) return;

    try {
      setRules(prev => prev.filter(rule => rule.id !== ruleId));
    } catch (error) {
      console.error('Failed to delete rule:', error);
      alert('Failed to delete rule');
    }
  };

  const duplicateRule = async (rule: BusinessRule) => {
    try {
      const duplicated: BusinessRule = {
        ...rule,
        id: Date.now().toString(),
        name: `${rule.name} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        metadata: {
          ...rule.metadata,
          executionCount: 0,
          lastExecuted: null
        },
        version: 1
      };

      setRules(prev => [duplicated, ...prev]);
    } catch (error) {
      console.error('Failed to duplicate rule:', error);
      alert('Failed to duplicate rule');
    }
  };

  const toggleRuleStatus = async (ruleId: string) => {
    try {
      setRules(prev => prev.map(rule => 
        rule.id === ruleId 
          ? { ...rule, isActive: !rule.isActive, updatedAt: new Date().toISOString() }
          : rule
      ));
    } catch (error) {
      console.error('Failed to toggle rule status:', error);
    }
  };

  const executeRule = async (ruleId: string, testData: Record<string, any>) => {
    try {
      setLoading(true);
      
      // Mock rule execution
      const execution: RuleExecution = {
        id: Date.now().toString(),
        ruleId,
        status: 'completed',
        startTime: new Date().toISOString(),
        endTime: new Date(Date.now() + 1000).toISOString(),
        executionTime: 1000,
        input: testData,
        output: { result: 'success', message: 'Rule executed successfully' },
        triggeredBy: 'manual'
      };

      setExecutions(prev => [execution, ...prev]);
      alert('Rule executed successfully');
    } catch (error) {
      console.error('Failed to execute rule:', error);
      alert('Failed to execute rule');
    } finally {
      setLoading(false);
    }
  };

  const addCondition = () => {
    const condition: RuleCondition = {
      id: Date.now().toString(),
      field: '',
      operator: 'equals',
      value: '',
      dataType: 'string',
      logicOperator: 'AND'
    };

    setNewRule(prev => ({
      ...prev,
      conditions: [...prev.conditions, condition]
    }));
  };

  const updateCondition = (conditionId: string, updates: Partial<RuleCondition>) => {
    setNewRule(prev => ({
      ...prev,
      conditions: prev.conditions.map(condition =>
        condition.id === conditionId ? { ...condition, ...updates } : condition
      )
    }));
  };

  const removeCondition = (conditionId: string) => {
    setNewRule(prev => ({
      ...prev,
      conditions: prev.conditions.filter(condition => condition.id !== conditionId)
    }));
  };

  const addAction = () => {
    const action: RuleAction = {
      id: Date.now().toString(),
      type: 'notification',
      config: {},
      order: newRule.actions.length + 1,
      isAsync: false
    };

    setNewRule(prev => ({
      ...prev,
      actions: [...prev.actions, action]
    }));
  };

  const updateAction = (actionId: string, updates: Partial<RuleAction>) => {
    setNewRule(prev => ({
      ...prev,
      actions: prev.actions.map(action =>
        action.id === actionId ? { ...action, ...updates } : action
      )
    }));
  };

  const removeAction = (actionId: string) => {
    setNewRule(prev => ({
      ...prev,
      actions: prev.actions.filter(action => action.id !== actionId)
    }));
  };

  const resetNewRule = () => {
    setNewRule({
      name: '',
      description: '',
      category: 'validation',
      priority: 1,
      isActive: true,
      conditions: [],
      actions: [],
      tags: []
    });
  };

  const getCategoryIcon = (category: BusinessRule['category']) => {
    const icons = {
      validation: <CheckCircle className="text-success" size={16} />,
      calculation: <Hash className="text-primary" size={16} />,
      notification: <Bell className="text-warning" size={16} />,
      automation: <Zap className="text-info" size={16} />,
      approval: <User className="text-secondary" size={16} />,
      security: <AlertTriangle className="text-danger" size={16} />
    };
    return icons[category];
  };

  const getStatusBadge = (isActive: boolean) => {
    return isActive 
      ? <span className="badge bg-success">Active</span>
      : <span className="badge bg-secondary">Inactive</span>;
  };

  const getExecutionStatusBadge = (status: RuleExecution['status']) => {
    const badges = {
      pending: <span className="badge bg-secondary">Pending</span>,
      running: <span className="badge bg-primary">Running</span>,
      completed: <span className="badge bg-success">Completed</span>,
      failed: <span className="badge bg-danger">Failed</span>,
      cancelled: <span className="badge bg-warning">Cancelled</span>
    };
    return badges[status];
  };

  const filteredRules = rules.filter(rule => {
    const matchesSearch = rule.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rule.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rule.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || rule.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && rule.isActive) ||
                         (filterStatus === 'inactive' && !rule.isActive);
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Business Rule Engine</h1>
          <p className="text-muted mb-0">Create and manage business rules for automated decision making</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={loadRules}
            disabled={loading}
          >
            <RefreshCw className="me-2" size={16} />
            Refresh
          </button>
          <button
            className="btn btn-outline-info"
            onClick={() => setShowTemplateModal(true)}
          >
            <FileText className="me-2" size={16} />
            Templates
          </button>
          <button
            className="btn btn-primary"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="me-2" size={16} />
            Create Rule
          </button>
        </div>
      </div>

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'rules' ? 'active' : ''}`}
            onClick={() => setActiveTab('rules')}
          >
            <Zap className="me-2" size={16} />
            Rules ({rules.length})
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
      </ul>

      {activeTab === 'rules' && (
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
                      placeholder="Search rules..."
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
                    <option value="validation">Validation</option>
                    <option value="calculation">Calculation</option>
                    <option value="notification">Notification</option>
                    <option value="automation">Automation</option>
                    <option value="approval">Approval</option>
                    <option value="security">Security</option>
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
                    {filteredRules.length} rule{filteredRules.length !== 1 ? 's' : ''} found
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Rules List */}
          <div className="card">
            <div className="card-body">
              {loading ? (
                <div className="text-center py-4">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : filteredRules.length === 0 ? (
                <div className="text-center py-4">
                  <Zap className="mx-auto mb-3 text-muted" size={48} />
                  <h5>No business rules found</h5>
                  <p className="text-muted">Create your first business rule to automate decision making.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Rule</th>
                        <th>Category</th>
                        <th>Status</th>
                        <th>Priority</th>
                        <th>Executions</th>
                        <th>Success Rate</th>
                        <th>Last Executed</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRules.map(rule => (
                        <tr key={rule.id}>
                          <td>
                            <div>
                              <div className="fw-medium">{rule.name}</div>
                              <small className="text-muted">{rule.description}</small>
                              <div className="mt-1">
                                {rule.tags.map(tag => (
                                  <span key={tag} className="badge bg-light text-dark me-1">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              {getCategoryIcon(rule.category)}
                              <span className="ms-2">{rule.category}</span>
                            </div>
                          </td>
                          <td>{getStatusBadge(rule.isActive)}</td>
                          <td>
                            <span className="badge bg-primary">{rule.priority}</span>
                          </td>
                          <td>
                            <small className="text-muted">
                              {rule.metadata.executionCount.toLocaleString()}
                            </small>
                          </td>
                          <td>
                            <small className={`text-${rule.metadata.successRate > 95 ? 'success' : rule.metadata.successRate > 80 ? 'warning' : 'danger'}`}>
                              {rule.metadata.successRate.toFixed(1)}%
                            </small>
                          </td>
                          <td>
                            {rule.metadata.lastExecuted ? (
                              <small className="text-muted">
                                {new Date(rule.metadata.lastExecuted).toLocaleDateString()}
                              </small>
                            ) : (
                              <small className="text-muted">Never</small>
                            )}
                          </td>
                          <td>
                            <div className="d-flex gap-1">
                              <button
                                className="btn btn-sm btn-outline-secondary"
                                onClick={() => {
                                  setSelectedRule(rule);
                                  setShowTestModal(true);
                                }}
                                title="Test Rule"
                              >
                                <Play size={14} />
                              </button>
                              <button
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => {
                                  setSelectedRule(rule);
                                  setShowEditModal(true);
                                }}
                                title="Edit"
                              >
                                <Edit3 size={14} />
                              </button>
                              <button
                                className="btn btn-sm btn-outline-success"
                                onClick={() => duplicateRule(rule)}
                                title="Duplicate"
                              >
                                <Copy size={14} />
                              </button>
                              <button
                                className={`btn btn-sm ${rule.isActive ? 'btn-outline-warning' : 'btn-outline-success'}`}
                                onClick={() => toggleRuleStatus(rule.id)}
                                title={rule.isActive ? 'Deactivate' : 'Activate'}
                              >
                                {rule.isActive ? <Pause size={14} /> : <Play size={14} />}
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => deleteRule(rule.id)}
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
                    <th>Rule</th>
                    <th>Status</th>
                    <th>Duration</th>
                    <th>Started</th>
                    <th>Triggered By</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {executions.map(execution => {
                    const rule = rules.find(r => r.id === execution.ruleId);
                    return (
                      <tr key={execution.id}>
                        <td>
                          <code className="small">{execution.id.slice(-8)}</code>
                        </td>
                        <td>
                          <div className="fw-medium">{rule?.name || 'Unknown Rule'}</div>
                        </td>
                        <td>{getExecutionStatusBadge(execution.status)}</td>
                        <td>
                          {execution.executionTime ? (
                            <small className="text-muted">{execution.executionTime}ms</small>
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
                        {getCategoryIcon(template.category)}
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
                          // Use template logic would go here
                          setNewRule({
                            ...newRule,
                            category: template.category,
                            conditions: template.conditions.map(c => ({ ...c, id: Date.now().toString() + Math.random() })),
                            actions: template.actions.map(a => ({ ...a, id: Date.now().toString() + Math.random() })),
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

      {/* Create Rule Modal */}
      {showCreateModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-xl">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Create Business Rule</h5>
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
                      <label className="form-label">Rule Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={newRule.name}
                        onChange={(e) => setNewRule(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g., Trip Validation Rule"
                      />
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="mb-3">
                      <label className="form-label">Category</label>
                      <select
                        className="form-select"
                        value={newRule.category}
                        onChange={(e) => setNewRule(prev => ({ ...prev, category: e.target.value as BusinessRule['category'] }))}
                      >
                        <option value="validation">Validation</option>
                        <option value="calculation">Calculation</option>
                        <option value="notification">Notification</option>
                        <option value="automation">Automation</option>
                        <option value="approval">Approval</option>
                        <option value="security">Security</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="mb-3">
                      <label className="form-label">Priority</label>
                      <input
                        type="number"
                        className="form-control"
                        value={newRule.priority}
                        onChange={(e) => setNewRule(prev => ({ ...prev, priority: parseInt(e.target.value) }))}
                        min="1"
                        max="10"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    value={newRule.description}
                    onChange={(e) => setNewRule(prev => ({ ...prev, description: e.target.value }))}
                    rows={2}
                    placeholder="Describe what this rule does"
                  />
                </div>

                {/* Conditions */}
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6>Conditions *</h6>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      onClick={addCondition}
                    >
                      <Plus size={14} className="me-1" />
                      Add Condition
                    </button>
                  </div>
                  
                  {newRule.conditions.map((condition, index) => (
                    <div key={condition.id} className="border rounded p-3 mb-2">
                      <div className="row">
                        <div className="col-md-3">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Field name"
                            value={condition.field}
                            onChange={(e) => updateCondition(condition.id, { field: e.target.value })}
                          />
                        </div>
                        <div className="col-md-2">
                          <select
                            className="form-select form-select-sm"
                            value={condition.operator}
                            onChange={(e) => updateCondition(condition.id, { operator: e.target.value as any })}
                          >
                            <option value="equals">Equals</option>
                            <option value="notEquals">Not Equals</option>
                            <option value="greaterThan">Greater Than</option>
                            <option value="lessThan">Less Than</option>
                            <option value="contains">Contains</option>
                            <option value="in">In</option>
                            <option value="exists">Exists</option>
                          </select>
                        </div>
                        <div className="col-md-3">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Value"
                            value={condition.value}
                            onChange={(e) => updateCondition(condition.id, { value: e.target.value })}
                          />
                        </div>
                        <div className="col-md-2">
                          <select
                            className="form-select form-select-sm"
                            value={condition.dataType}
                            onChange={(e) => updateCondition(condition.id, { dataType: e.target.value as any })}
                          >
                            <option value="string">String</option>
                            <option value="number">Number</option>
                            <option value="boolean">Boolean</option>
                            <option value="date">Date</option>
                            <option value="array">Array</option>
                          </select>
                        </div>
                        <div className="col-md-2">
                          <div className="d-flex gap-1">
                            {index > 0 && (
                              <select
                                className="form-select form-select-sm"
                                value={condition.logicOperator}
                                onChange={(e) => updateCondition(condition.id, { logicOperator: e.target.value as any })}
                              >
                                <option value="AND">AND</option>
                                <option value="OR">OR</option>
                              </select>
                            )}
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => removeCondition(condition.id)}
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6>Actions *</h6>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      onClick={addAction}
                    >
                      <Plus size={14} className="me-1" />
                      Add Action
                    </button>
                  </div>
                  
                  {newRule.actions.map((action) => (
                    <div key={action.id} className="border rounded p-3 mb-2">
                      <div className="row">
                        <div className="col-md-3">
                          <select
                            className="form-select form-select-sm"
                            value={action.type}
                            onChange={(e) => updateAction(action.id, { type: e.target.value as any })}
                          >
                            <option value="email">Send Email</option>
                            <option value="webhook">Call Webhook</option>
                            <option value="update_field">Update Field</option>
                            <option value="notification">Send Notification</option>
                            <option value="calculation">Perform Calculation</option>
                            <option value="log">Log Message</option>
                          </select>
                        </div>
                        <div className="col-md-6">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Action configuration (JSON)"
                            value={JSON.stringify(action.config)}
                            onChange={(e) => {
                              try {
                                const config = JSON.parse(e.target.value);
                                updateAction(action.id, { config });
                              } catch (error) {
                                // Invalid JSON, keep as string for now
                              }
                            }}
                          />
                        </div>
                        <div className="col-md-1">
                          <input
                            type="number"
                            className="form-control form-control-sm"
                            placeholder="Order"
                            value={action.order}
                            onChange={(e) => updateAction(action.id, { order: parseInt(e.target.value) })}
                            min="1"
                          />
                        </div>
                        <div className="col-md-1">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              checked={action.isAsync}
                              onChange={(e) => updateAction(action.id, { isAsync: e.target.checked })}
                            />
                            <label className="form-check-label small">Async</label>
                          </div>
                        </div>
                        <div className="col-md-1">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => removeAction(action.id)}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mb-3">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={newRule.isActive}
                      onChange={(e) => setNewRule(prev => ({ ...prev, isActive: e.target.checked }))}
                    />
                    <label className="form-check-label">
                      Active (rule will be executed when conditions are met)
                    </label>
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
                  onClick={createRule}
                  disabled={!newRule.name.trim() || newRule.conditions.length === 0 || newRule.actions.length === 0 || loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Creating...
                    </>
                  ) : (
                    'Create Rule'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Test Rule Modal */}
      {showTestModal && selectedRule && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Test Rule: {selectedRule.name}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowTestModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Test Data (JSON)</label>
                  <textarea
                    className="form-control font-monospace"
                    value={JSON.stringify(testData, null, 2)}
                    onChange={(e) => {
                      try {
                        const data = JSON.parse(e.target.value);
                        setTestData(data);
                      } catch (error) {
                        // Invalid JSON
                      }
                    }}
                    rows={10}
                    placeholder={`{
  "trip": {
    "id": "TRP-12345",
    "distance": 45.2,
    "driver": {
      "id": "DRV-789",
      "name": "John Doe"
    }
  }
}`}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowTestModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    executeRule(selectedRule.id, testData);
                    setShowTestModal(false);
                  }}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Executing...
                    </>
                  ) : (
                    <>
                      <Play className="me-2" size={16} />
                      Execute Rule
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

export default BusinessRuleEngine;