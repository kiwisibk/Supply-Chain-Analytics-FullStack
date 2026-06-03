export type ProjectStatus = 'planning' | 'active' | 'on_hold' | 'completed' | 'cancelled'
export type Priority = 'low' | 'medium' | 'high' | 'critical'
export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done'

export interface Project {
  id: number
  name: string
  description?: string
  status: ProjectStatus
  priority: Priority
  project_manager?: string
  start_date?: string
  end_date?: string
  budget: number
  actual_cost: number
  progress: number
  created_at: string
  updated_at: string
  milestones?: Milestone[]
  tasks?: Task[]
  risks?: Risk[]
}

export interface ProjectSummary extends Omit<Project, 'milestones' | 'tasks' | 'risks'> {
  milestone_count: number
  task_count: number
  completed_task_count: number
  open_risk_count: number
}

export interface Milestone {
  id: number
  project_id: number
  name: string
  description?: string
  due_date?: string
  completed: boolean
  completed_date?: string
  created_at: string
}

export interface Task {
  id: number
  project_id: number
  milestone_id?: number
  title: string
  description?: string
  status: TaskStatus
  priority: Priority
  assignee?: string
  due_date?: string
  created_at: string
  updated_at: string
}

export interface Risk {
  id: number
  project_id: number
  title: string
  description?: string
  probability: 'low' | 'medium' | 'high'
  impact: 'low' | 'medium' | 'high'
  mitigation?: string
  status: 'open' | 'mitigated' | 'closed'
  owner?: string
  created_at: string
}

export interface DashboardStats {
  total_projects: number
  active_projects: number
  completed_projects: number
  on_hold_projects: number
  total_budget: number
  total_actual_cost: number
  total_tasks: number
  completed_tasks: number
  open_risks: number
  upcoming_milestones: number
}
