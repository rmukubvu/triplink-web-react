import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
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
  Clock,
  User,
  Users,
  Bell,
  Mail,
  MessageSquare,
  Phone,
  ArrowUp,
  ArrowRight,
  CheckCircle,
  XCircle,
  Activity,
  Target,
  Calendar,
  Timer,
  Zap,
  Shield,
  Flag,
  GitBranch,
  Layers,
  Hash,
  FileText,
  Database
} from 'lucide-react';

interface EscalationRule {
  id: string;
  name: string;
  description: string;
  category: 'workflow' | 'sla' | 'emergency' | 'approval' | 'incident' | 'custom';
  triggerConditions: EscalationTrigger[];
  escalationLevels: EscalationLevel[];
  isActive: boolean;
  priority: 'low' | 'normal' | 'high' | 'critical';
  scope: {
    entityTypes: string[];
    departments: string[];
    locations: string[];
  };
  cooldownPeriod: number; // minutes
  metadata: {
    triggerCount: number;
    lastTriggered: string | null;
    averageResolutionTime: number;
    escalationRate: number;
    effectiveness: number;
  };
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  tags: string[];
}

interface EscalationTrigger {
  id: string;
  type: 'time_based' | 'condition_based' | 'manual' | 'threshold_based' | 'event_based';
  config: {
    timeLimit?: number; // minutes
    conditions?: EscalationCondition[];
    threshold?: {
      metric: string;
      operator: 'greater_than' | 'less_than' | 'equals' | 'not_equals';
      value: number;
    };
    events?: string[];
  };
  description: string;
}

interface EscalationCondition {
  field: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'greater_than' | 'less_than' | 'in' | 'not_in';
  value: any;
  logicOperator: 'AND' | 'OR';
}

interface EscalationLevel {
  id: string;
  level: number;
  name: string;
  delay: number; // minutes from previous level
  assignees: EscalationAssignee[];
  actions: EscalationAction[];
  stopConditions: EscalationStopCondition[];
  autoResolve: boolean;
  requiresAcknowledgment: boolean;
}

interface EscalationAssignee {
  type: 'user' | 'role' | 'group' | 'department' | 'external';
  id: string;
  name: string;
  contactMethods: ('email' | 'sms' | 'push' | 'phone' | 'slack' | 'teams')[];
  isBackup: boolean;
}

interface EscalationAction {
  type: 'notification' | 'email' | 'sms' | 'webhook' | 'ticket_creation' | 'field_update' | 'script_execution' | 'api_call';
  config: Record<string, any>;
  order: number;
  isAsync: boolean;
  retryConfig?: {
    maxRetries: number;
    delay: number;
  };
}

interface EscalationStopCondition {
  type: 'resolved' | 'acknowledged' | 'reassigned' | 'timeout' | 'manual' | 'condition_met';
  config: Record<string, any>;
}

interface EscalationInstance {
  id: string;
  ruleId: string;
  entityId: string;
  entityType: string;
  status: 'active' | 'resolved' | 'cancelled' | 'expired';
  currentLevel: number;
  startTime: string;
  endTime?: string;
  totalDuration?: number;
  triggerReason: string;
  resolution?: {
    method: 'auto' | 'manual' | 'system';
    resolvedBy: string;
    reason: string;
    timestamp: string;
  };
  levelHistory: EscalationLevelExecution[];
  notifications: EscalationNotification[];
  metadata: Record<string, any>;
}

interface EscalationLevelExecution {
  level: number;
  startTime: string;
  endTime?: string;
  assignees: string[];
  actionsExecuted: string[];
  acknowledged: boolean;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
}

interface EscalationNotification {
  id: string;
  type: string;
  recipient: string;
  method: string;
  sentAt: string;
  status: 'sent' | 'delivered' | 'failed' | 'acknowledged';
  content: string;
}

interface EscalationTemplate {
  id: string;
  name: string;
  description: string;
  category: EscalationRule['category'];
  triggerConditions: Omit<EscalationTrigger, 'id'>[];
  escalationLevels: Omit<EscalationLevel, 'id'>[];
  tags: string[];
}

const EscalationManagement: React.FC = () => {
  const [rules, setRules] = useState<EscalationRule[]>([]);
  const [instances, setInstances] = useState<EscalationInstance[]>([]);
  const [templates, setTemplates] = useState<EscalationTemplate[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showInstanceModal, setShowInstanceModal] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [selectedRule, setSelectedRule] = useState<EscalationRule | null>(null);
  const [selectedInstance, setSelectedInstance] = useState<EscalationInstance | null>(null);
  const [activeTab, setActiveTab] = useState<'rules' | 'instances' | 'templates' | 'analytics'>('rules');

  const [newRule, setNewRule] = useState({
    name: '',
    description: '',
    category: 'workflow' as EscalationRule['category'],
    priority: 'normal' as EscalationRule['priority'],
    isActive: true,
    triggerConditions: [] as EscalationTrigger[],
    escalationLevels: [] as EscalationLevel[],
    cooldownPeriod: 60,
    scope: {
      entityTypes: [] as string[],
      departments: [] as string[],
      locations: [] as string[]
    },
    tags: [] as string[]
  });

  useEffect(() => {
    loadRules();
    loadInstances();
    loadTemplates();
  }, []);

  const loadRules = async () => {
    setLoading(true);
    try {
      const mockRules: EscalationRule[] = [
        {
          id: '1',
          name: 'Trip Delay Escalation',
          description: 'Escalate trips that are delayed beyond acceptable limits',
          category: 'sla',
          triggerConditions: [
            {
              id: '1',
              type: 'time_based',
              config: { timeLimit: 30 },
              description: 'Trip delayed by more than 30 minutes'
            },
            {
              id: '2',
              type: 'condition_based',
              config: {
                conditions: [
                  {
                    field: 'trip.priority',
                    operator: 'equals',
                    value: 'high',
                    logicOperator: 'AND'
                  }
                ]
              },
              description: 'High priority trip'
            }
          ],
          escalationLevels: [
            {
              id: '1',
              level: 1,
              name: 'Dispatcher Notification',
              delay: 0,
              assignees: [
                {
                  type: 'role',
                  id: 'dispatcher',
                  name: 'Dispatch Team',
                  contactMethods: ['email', 'push'],
                  isBackup: false
                }
              ],
              actions: [
                {
                  type: 'notification',
                  config: {
                    template: 'trip_delayed_level1',
                    urgent: false
                  },
                  order: 1,
                  isAsync: true
                }
              ],
              stopConditions: [
                {
                  type: 'acknowledged',
                  config: { timeout: 15 }
                }
              ],
              autoResolve: false,
              requiresAcknowledgment: true
            },
            {
              id: '2',
              level: 2,
              name: 'Fleet Manager Alert',
              delay: 15,
              assignees: [
                {
                  type: 'role',
                  id: 'fleet_manager',
                  name: 'Fleet Manager',
                  contactMethods: ['email', 'sms', 'phone'],
                  isBackup: false
                }
              ],
              actions: [
                {
                  type: 'email',
                  config: {
                    template: 'trip_delayed_level2',
                    priority: 'high'
                  },
                  order: 1,
                  isAsync: true
                },
                {
                  type: 'sms',
                  config: {
                    template: 'trip_delayed_sms'
                  },
                  order: 2,
                  isAsync: true
                }
              ],
              stopConditions: [
                {
                  type: 'resolved',
                  config: {}
                }
              ],
              autoResolve: false,
              requiresAcknowledgment: true
            }
          ],
          isActive: true,
          priority: 'high',
          scope: {
            entityTypes: ['trip'],
            departments: ['operations'],
            locations: ['all']
          },
          cooldownPeriod: 60,
          metadata: {
            triggerCount: 45,
            lastTriggered: '2024-03-15T14:30:00Z',
            averageResolutionTime: 25,
            escalationRate: 0.15,
            effectiveness: 0.89
          },
          createdAt: '2024-01-15T10:00:00Z',
          updatedAt: '2024-03-01T16:45:00Z',
          createdBy: 'operations_manager',
          tags: ['trip', 'delay', 'sla']
        },
        {
          id: '2',
          name: 'Emergency Incident Response',
          description: 'Critical incident escalation for emergencies and accidents',
          category: 'emergency',
          triggerConditions: [
            {
              id: '1',
              type: 'event_based',
              config: {
                events: ['accident_reported', 'emergency_button_pressed', 'panic_alarm']
              },
              description: 'Emergency event detected'
            }
          ],
          escalationLevels: [
            {
              id: '1',
              level: 1,
              name: 'Immediate Response Team',
              delay: 0,
              assignees: [
                {
                  type: 'group',
                  id: 'emergency_response',
                  name: 'Emergency Response Team',
                  contactMethods: ['phone', 'sms', 'push'],
                  isBackup: false
                },
                {
                  type: 'external',
                  id: 'emergency_services',
                  name: 'Emergency Services',
                  contactMethods: ['phone'],
                  isBackup: false
                }
              ],
              actions: [
                {
                  type: 'phone',
                  config: {
                    numbers: ['+1-555-0123', '+1-555-0124'],
                    message: 'Emergency incident requires immediate attention'
                  },
                  order: 1,
                  isAsync: false
                },
                {
                  type: 'sms',
                  config: {
                    template: 'emergency_alert',
                    urgent: true
                  },
                  order: 2,
                  isAsync: true
                }
              ],
              stopConditions: [
                {
                  type: 'acknowledged',
                  config: { timeout: 2 }
                }
              ],
              autoResolve: false,
              requiresAcknowledgment: true
            },
            {
              id: '2',
              level: 2,
              name: 'Senior Management',
              delay: 5,
              assignees: [
                {
                  type: 'role',
                  id: 'ceo',
                  name: 'CEO',
                  contactMethods: ['phone', 'sms'],
                  isBackup: false
                },
                {
                  type: 'role',
                  id: 'operations_director',
                  name: 'Operations Director',
                  contactMethods: ['phone', 'sms'],
                  isBackup: false
                }
              ],
              actions: [
                {
                  type: 'phone',
                  config: {
                    priority: 'critical'
                  },
                  order: 1,
                  isAsync: false
                }
              ],
              stopConditions: [
                {
                  type: 'manual',
                  config: {}
                }
              ],
              autoResolve: false,
              requiresAcknowledgment: true
            }
          ],
          isActive: true,
          priority: 'critical',
          scope: {
            entityTypes: ['incident', 'trip', 'vehicle', 'driver'],
            departments: ['operations', 'safety'],
            locations: ['all']
          },
          cooldownPeriod: 30,
          metadata: {
            triggerCount: 8,
            lastTriggered: '2024-03-10T09:15:00Z',
            averageResolutionTime: 12,
            escalationRate: 0.25,
            effectiveness: 1.0
          },
          createdAt: '2024-01-10T08:00:00Z',
          updatedAt: '2024-02-15T11:30:00Z',
          createdBy: 'safety_manager',
          tags: ['emergency', 'incident', 'critical']
        },
        {
          id: '3',
          name: 'Approval Workflow Timeout',
          description: 'Escalate approval requests that remain pending too long',
          category: 'approval',
          triggerConditions: [
            {
              id: '1',
              type: 'time_based',
              config: { timeLimit: 120 },
              description: 'Approval pending for more than 2 hours'
            }
          ],
          escalationLevels: [
            {
              id: '1',
              level: 1,
              name: 'Supervisor Reminder',
              delay: 0,
              assignees: [
                {
                  type: 'user',
                  id: 'supervisor',
                  name: 'Direct Supervisor',
                  contactMethods: ['email', 'push'],
                  isBackup: false
                }
              ],
              actions: [
                {
                  type: 'email',
                  config: {
                    template: 'approval_reminder',
                    urgent: false
                  },
                  order: 1,
                  isAsync: true
                }
              ],
              stopConditions: [
                {
                  type: 'resolved',
                  config: {}
                }
              ],
              autoResolve: false,
              requiresAcknowledgment: false
            },
            {
              id: '2',
              level: 2,
              name: 'Department Head',
              delay: 60,
              assignees: [
                {
                  type: 'role',
                  id: 'department_head',
                  name: 'Department Head',
                  contactMethods: ['email', 'sms'],
                  isBackup: false
                }
              ],
              actions: [
                {
                  type: 'email',
                  config: {
                    template: 'approval_escalated',
                    priority: 'high'
                  },
                  order: 1,
                  isAsync: true
                },
                {
                  type: 'field_update',
                  config: {
                    field: 'approver',
                    value: '{{department_head_id}}'
                  },
                  order: 2,
                  isAsync: false
                }
              ],
              stopConditions: [
                {
                  type: 'reassigned',
                  config: {}
                }
              ],
              autoResolve: false,
              requiresAcknowledgment: false
            }
          ],
          isActive: true,
          priority: 'normal',
          scope: {
            entityTypes: ['approval_request'],
            departments: ['all'],
            locations: ['all']
          },
          cooldownPeriod: 240,
          metadata: {
            triggerCount: 156,
            lastTriggered: '2024-03-15T16:20:00Z',
            averageResolutionTime: 85,
            escalationRate: 0.30,
            effectiveness: 0.75
          },
          createdAt: '2024-02-01T14:00:00Z',
          updatedAt: '2024-03-08T10:15:00Z',
          createdBy: 'workflow_admin',
          tags: ['approval', 'workflow', 'timeout']
        }
      ];

      setRules(mockRules);
    } catch (error) {
      console.error('Failed to load escalation rules:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadInstances = async () => {
    try {
      const mockInstances: EscalationInstance[] = [
        {
          id: '1',
          ruleId: '1',
          entityId: 'TRP-12345',
          entityType: 'trip',
          status: 'active',
          currentLevel: 2,
          startTime: '2024-03-15T14:30:00Z',
          triggerReason: 'Trip delayed by 35 minutes',
          levelHistory: [
            {
              level: 1,
              startTime: '2024-03-15T14:30:00Z',
              endTime: '2024-03-15T14:45:00Z',
              assignees: ['dispatcher_team'],
              actionsExecuted: ['notification_sent'],
              acknowledged: true,
              acknowledgedBy: 'john.dispatcher',
              acknowledgedAt: '2024-03-15T14:32:00Z'
            },
            {
              level: 2,
              startTime: '2024-03-15T14:45:00Z',
              assignees: ['fleet_manager'],
              actionsExecuted: ['email_sent', 'sms_sent'],
              acknowledged: false
            }
          ],
          notifications: [
            {
              id: '1',
              type: 'push_notification',
              recipient: 'dispatcher_team',
              method: 'push',
              sentAt: '2024-03-15T14:30:00Z',
              status: 'acknowledged',
              content: 'Trip TRP-12345 delayed by 35 minutes'
            },
            {
              id: '2',
              type: 'email',
              recipient: 'fleet_manager',
              method: 'email',
              sentAt: '2024-03-15T14:45:00Z',
              status: 'delivered',
              content: 'High priority trip delay requires attention'
            }
          ],
          metadata: {
            originalDelay: 35,
            customerNotified: true,
            priority: 'high'
          }
        },
        {
          id: '2',
          ruleId: '2',
          entityId: 'INC-789',
          entityType: 'incident',
          status: 'resolved',
          currentLevel: 1,
          startTime: '2024-03-14T10:15:00Z',
          endTime: '2024-03-14T10:20:00Z',
          totalDuration: 5,
          triggerReason: 'Emergency button pressed by driver',
          resolution: {
            method: 'manual',
            resolvedBy: 'emergency_responder',
            reason: 'False alarm - driver accidentally pressed button',
            timestamp: '2024-03-14T10:20:00Z'
          },
          levelHistory: [
            {
              level: 1,
              startTime: '2024-03-14T10:15:00Z',
              endTime: '2024-03-14T10:20:00Z',
              assignees: ['emergency_response_team'],
              actionsExecuted: ['phone_call_made', 'sms_sent'],
              acknowledged: true,
              acknowledgedBy: 'emergency_responder',
              acknowledgedAt: '2024-03-14T10:16:00Z'
            }
          ],
          notifications: [
            {
              id: '1',
              type: 'phone_call',
              recipient: 'emergency_response_team',
              method: 'phone',
              sentAt: '2024-03-14T10:15:00Z',
              status: 'acknowledged',
              content: 'Emergency alert from vehicle VH-456'
            }
          ],
          metadata: {
            vehicleId: 'VH-456',
            driverId: 'DRV-123',
            location: { lat: 40.7128, lon: -74.0060 }
          }
        }
      ];

      setInstances(mockInstances);
    } catch (error) {
      console.error('Failed to load escalation instances:', error);
    }
  };

  const loadTemplates = async () => {
    try {
      const mockTemplates: EscalationTemplate[] = [
        {
          id: '1',
          name: 'Standard SLA Escalation',
          description: 'Template for SLA-based escalations',
          category: 'sla',
          triggerConditions: [
            {
              type: 'time_based',
              config: { timeLimit: 60 },
              description: 'Time-based trigger'
            }
          ],
          escalationLevels: [
            {
              level: 1,
              name: 'First Level',
              delay: 0,
              assignees: [],
              actions: [],
              stopConditions: [],
              autoResolve: false,
              requiresAcknowledgment: true
            }
          ],
          tags: ['sla', 'standard']
        }
      ];

      setTemplates(mockTemplates);
    } catch (error) {
      console.error('Failed to load templates:', error);
    }
  };

  const createRule = async () => {
    if (!newRule.name.trim() || newRule.triggerConditions.length === 0 || newRule.escalationLevels.length === 0) {
      alert('Rule name, trigger conditions, and escalation levels are required');
      return;
    }

    try {
      setLoading(true);
      
      const rule: EscalationRule = {
        id: Date.now().toString(),
        name: newRule.name,
        description: newRule.description,
        category: newRule.category,
        triggerConditions: newRule.triggerConditions,
        escalationLevels: newRule.escalationLevels,
        isActive: newRule.isActive,
        priority: newRule.priority,
        scope: newRule.scope,
        cooldownPeriod: newRule.cooldownPeriod,
        metadata: {
          triggerCount: 0,
          lastTriggered: null,
          averageResolutionTime: 0,
          escalationRate: 0,
          effectiveness: 0
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'current-user',
        tags: newRule.tags
      };

      setRules(prev => [rule, ...prev]);
      setShowCreateModal(false);
      resetNewRule();
    } catch (error) {
      console.error('Failed to create escalation rule:', error);
      alert('Failed to create escalation rule');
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
        updatedAt: new Date().toISOString()
      };

      setRules(prev => prev.map(rule => 
        rule.id === selectedRule.id ? updatedRule : rule
      ));
      
      setShowEditModal(false);
      setSelectedRule(null);
    } catch (error) {
      console.error('Failed to update escalation rule:', error);
      alert('Failed to update escalation rule');
    } finally {
      setLoading(false);
    }
  };

  const deleteRule = async (ruleId: string) => {
    if (!confirm('Are you sure you want to delete this escalation rule?')) return;

    try {
      setRules(prev => prev.filter(rule => rule.id !== ruleId));
    } catch (error) {
      console.error('Failed to delete escalation rule:', error);
      alert('Failed to delete escalation rule');
    }
  };

  const duplicateRule = async (rule: EscalationRule) => {
    try {
      const duplicated: EscalationRule = {
        ...rule,
        id: Date.now().toString(),
        name: `${rule.name} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        metadata: {
          ...rule.metadata,
          triggerCount: 0,
          lastTriggered: null
        }
      };

      setRules(prev => [duplicated, ...prev]);
    } catch (error) {
      console.error('Failed to duplicate escalation rule:', error);
      alert('Failed to duplicate escalation rule');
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

  const resolveInstance = async (instanceId: string, resolution: string) => {
    try {
      setInstances(prev => prev.map(instance => 
        instance.id === instanceId 
          ? {
              ...instance,
              status: 'resolved',
              endTime: new Date().toISOString(),
              resolution: {
                method: 'manual',
                resolvedBy: 'current-user',
                reason: resolution,
                timestamp: new Date().toISOString()
              }
            }
          : instance
      ));
    } catch (error) {
      console.error('Failed to resolve escalation instance:', error);
    }
  };

  const acknowledgeLevel = async (instanceId: string, level: number) => {
    try {
      setInstances(prev => prev.map(instance => 
        instance.id === instanceId 
          ? {
              ...instance,
              levelHistory: instance.levelHistory.map(levelHistory => 
                levelHistory.level === level
                  ? {
                      ...levelHistory,
                      acknowledged: true,
                      acknowledgedBy: 'current-user',
                      acknowledgedAt: new Date().toISOString()
                    }
                  : levelHistory
              )
            }
          : instance
      ));
    } catch (error) {
      console.error('Failed to acknowledge escalation level:', error);
    }
  };

  const resetNewRule = () => {
    setNewRule({
      name: '',
      description: '',
      category: 'workflow',
      priority: 'normal',
      isActive: true,
      triggerConditions: [],
      escalationLevels: [],
      cooldownPeriod: 60,
      scope: {
        entityTypes: [],
        departments: [],
        locations: []
      },
      tags: []
    });
  };

  const getCategoryIcon = (category: EscalationRule['category']) => {
    const icons = {
      workflow: <GitBranch className="text-primary" size={16} />,
      sla: <Clock className="text-warning" size={16} />,
      emergency: <AlertTriangle className="text-danger" size={16} />,
      approval: <CheckCircle className="text-success" size={16} />,
      incident: <Shield className="text-info" size={16} />,
      custom: <Settings className="text-secondary" size={16} />
    };
    return icons[category];
  };

  const getStatusBadge = (isActive: boolean) => {
    return isActive 
      ? <span className="badge bg-success">Active</span>
      : <span className="badge bg-secondary">Inactive</span>;
  };

  const getPriorityBadge = (priority: EscalationRule['priority']) => {
    const badges = {
      low: <span className="badge bg-secondary">Low</span>,
      normal: <span className="badge bg-primary">Normal</span>,
      high: <span className="badge bg-warning">High</span>,
      critical: <span className="badge bg-danger">Critical</span>
    };
    return badges[priority];
  };

  const getInstanceStatusBadge = (status: EscalationInstance['status']) => {
    const badges = {
      active: <span className="badge bg-warning">Active</span>,
      resolved: <span className="badge bg-success">Resolved</span>,
      cancelled: <span className="badge bg-secondary">Cancelled</span>,
      expired: <span className="badge bg-danger">Expired</span>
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
          <h1 className="h3 mb-1">Escalation Management</h1>
          <p className="text-muted mb-0">Manage escalation rules and monitor active escalations</p>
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
            <Layers className="me-2" size={16} />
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
            <Flag className="me-2" size={16} />
            Escalation Rules ({rules.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'instances' ? 'active' : ''}`}
            onClick={() => setActiveTab('instances')}
          >
            <Activity className="me-2" size={16} />
            Active Escalations ({instances.filter(i => i.status === 'active').length})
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
            className={`nav-link ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <Target className="me-2" size={16} />
            Analytics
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
                      placeholder="Search escalation rules..."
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
                    <option value="workflow">Workflow</option>
                    <option value="sla">SLA</option>
                    <option value="emergency">Emergency</option>
                    <option value="approval">Approval</option>
                    <option value="incident">Incident</option>
                    <option value="custom">Custom</option>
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
                  <AlertTriangle className="mx-auto mb-3 text-muted" size={48} />
                  <h5>No escalation rules found</h5>
                  <p className="text-muted">Create your first escalation rule to automate incident management.</p>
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
                        <th>Triggers</th>
                        <th>Effectiveness</th>
                        <th>Last Triggered</th>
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
                          <td>{getPriorityBadge(rule.priority)}</td>
                          <td>
                            <small className="text-muted">
                              {rule.metadata.triggerCount.toLocaleString()} times
                            </small>
                          </td>
                          <td>
                            <small className={`text-${rule.metadata.effectiveness > 0.8 ? 'success' : rule.metadata.effectiveness > 0.6 ? 'warning' : 'danger'}`}>
                              {(rule.metadata.effectiveness * 100).toFixed(1)}%
                            </small>
                          </td>
                          <td>
                            {rule.metadata.lastTriggered ? (
                              <small className="text-muted">
                                {new Date(rule.metadata.lastTriggered).toLocaleDateString()}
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
                                  // Show rule details modal
                                }}
                                title="View Details"
                              >
                                <Eye size={14} />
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

      {activeTab === 'instances' && (
        <div className="card">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Instance ID</th>
                    <th>Rule</th>
                    <th>Entity</th>
                    <th>Status</th>
                    <th>Current Level</th>
                    <th>Duration</th>
                    <th>Started</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {instances.map(instance => {
                    const rule = rules.find(r => r.id === instance.ruleId);
                    return (
                      <tr key={instance.id}>
                        <td>
                          <code className="small">{instance.id.slice(-8)}</code>
                        </td>
                        <td>
                          <div className="fw-medium">{rule?.name || 'Unknown Rule'}</div>
                        </td>
                        <td>
                          <div>
                            <div className="fw-medium">{instance.entityId}</div>
                            <small className="text-muted">{instance.entityType}</small>
                          </div>
                        </td>
                        <td>{getInstanceStatusBadge(instance.status)}</td>
                        <td>
                          <span className="badge bg-info">Level {instance.currentLevel}</span>
                        </td>
                        <td>
                          <small className="text-muted">
                            {instance.totalDuration 
                              ? `${instance.totalDuration} min`
                              : `${Math.floor((new Date().getTime() - new Date(instance.startTime).getTime()) / 60000)} min`
                            }
                          </small>
                        </td>
                        <td>
                          <small className="text-muted">
                            {new Date(instance.startTime).toLocaleString()}
                          </small>
                        </td>
                        <td>
                          <div className="d-flex gap-1">
                            <button
                              className="btn btn-sm btn-outline-secondary"
                              onClick={() => {
                                setSelectedInstance(instance);
                                setShowInstanceModal(true);
                              }}
                              title="View Details"
                            >
                              <Eye size={14} />
                            </button>
                            {instance.status === 'active' && (
                              <>
                                <button
                                  className="btn btn-sm btn-outline-success"
                                  onClick={() => acknowledgeLevel(instance.id, instance.currentLevel)}
                                  title="Acknowledge"
                                >
                                  <CheckCircle size={14} />
                                </button>
                                <button
                                  className="btn btn-sm btn-outline-primary"
                                  onClick={() => {
                                    const resolution = prompt('Enter resolution reason:');
                                    if (resolution) {
                                      resolveInstance(instance.id, resolution);
                                    }
                                  }}
                                  title="Resolve"
                                >
                                  <Target size={14} />
                                </button>
                              </>
                            )}
                          </div>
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
                          setNewRule({
                            ...newRule,
                            category: template.category,
                            triggerConditions: template.triggerConditions.map(t => ({ ...t, id: Date.now().toString() + Math.random() })),
                            escalationLevels: template.escalationLevels.map(l => ({ ...l, id: Date.now().toString() + Math.random() })),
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

      {activeTab === 'analytics' && (
        <div className="card">
          <div className="card-body">
            <div className="text-center py-4">
              <Target className="mx-auto mb-3 text-muted" size={48} />
              <h5>Escalation Analytics</h5>
              <p className="text-muted">Detailed analytics and reporting for escalation effectiveness would be implemented here.</p>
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
                <h5 className="modal-title">Create Escalation Rule</h5>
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
                        placeholder="e.g., Trip Delay Escalation"
                      />
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="mb-3">
                      <label className="form-label">Category</label>
                      <select
                        className="form-select"
                        value={newRule.category}
                        onChange={(e) => setNewRule(prev => ({ ...prev, category: e.target.value as EscalationRule['category'] }))}
                      >
                        <option value="workflow">Workflow</option>
                        <option value="sla">SLA</option>
                        <option value="emergency">Emergency</option>
                        <option value="approval">Approval</option>
                        <option value="incident">Incident</option>
                        <option value="custom">Custom</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="mb-3">
                      <label className="form-label">Priority</label>
                      <select
                        className="form-select"
                        value={newRule.priority}
                        onChange={(e) => setNewRule(prev => ({ ...prev, priority: e.target.value as EscalationRule['priority'] }))}
                      >
                        <option value="low">Low</option>
                        <option value="normal">Normal</option>
                        <option value="high">High</option>
                        <option value="critical">Critical</option>
                      </select>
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
                    placeholder="Describe when and how this escalation should trigger"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Cooldown Period (minutes)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={newRule.cooldownPeriod}
                    onChange={(e) => setNewRule(prev => ({ ...prev, cooldownPeriod: parseInt(e.target.value) }))}
                    min="1"
                    placeholder="60"
                  />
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
                      Active (rule will trigger when conditions are met)
                    </label>
                  </div>
                </div>

                <div className="alert alert-info">
                  <strong>Note:</strong> Trigger conditions and escalation levels can be configured after creating the rule.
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
                  disabled={!newRule.name.trim() || loading}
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

      {/* Instance Details Modal */}
      {showInstanceModal && selectedInstance && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Escalation Instance Details</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowInstanceModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row mb-3">
                  <div className="col-md-6">
                    <strong>Instance ID:</strong> {selectedInstance.id}
                  </div>
                  <div className="col-md-6">
                    <strong>Status:</strong> {getInstanceStatusBadge(selectedInstance.status)}
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-md-6">
                    <strong>Entity:</strong> {selectedInstance.entityId} ({selectedInstance.entityType})
                  </div>
                  <div className="col-md-6">
                    <strong>Current Level:</strong> {selectedInstance.currentLevel}
                  </div>
                </div>
                <div className="mb-3">
                  <strong>Trigger Reason:</strong> {selectedInstance.triggerReason}
                </div>

                <h6>Level History</h6>
                <div className="table-responsive mb-3">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Level</th>
                        <th>Duration</th>
                        <th>Assignees</th>
                        <th>Acknowledged</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedInstance.levelHistory.map(level => (
                        <tr key={level.level}>
                          <td>{level.level}</td>
                          <td>
                            {level.endTime 
                              ? `${Math.floor((new Date(level.endTime).getTime() - new Date(level.startTime).getTime()) / 60000)} min`
                              : 'In progress'
                            }
                          </td>
                          <td>{level.assignees.join(', ')}</td>
                          <td>
                            {level.acknowledged 
                              ? <CheckCircle className="text-success" size={16} />
                              : <XCircle className="text-danger" size={16} />
                            }
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h6>Notifications</h6>
                <div className="table-responsive">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Type</th>
                        <th>Recipient</th>
                        <th>Method</th>
                        <th>Status</th>
                        <th>Sent</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedInstance.notifications.map(notification => (
                        <tr key={notification.id}>
                          <td>{notification.type}</td>
                          <td>{notification.recipient}</td>
                          <td>{notification.method}</td>
                          <td>
                            <span className={`badge bg-${
                              notification.status === 'acknowledged' ? 'success' :
                              notification.status === 'delivered' ? 'info' :
                              notification.status === 'failed' ? 'danger' : 'secondary'
                            }`}>
                              {notification.status}
                            </span>
                          </td>
                          <td>
                            <small>{new Date(notification.sentAt).toLocaleString()}</small>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowInstanceModal(false)}
                >
                  Close
                </button>
                {selectedInstance.status === 'active' && (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      const resolution = prompt('Enter resolution reason:');
                      if (resolution) {
                        resolveInstance(selectedInstance.id, resolution);
                        setShowInstanceModal(false);
                      }
                    }}
                  >
                    Resolve Escalation
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EscalationManagement;