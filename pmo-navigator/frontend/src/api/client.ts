import type {
  DashboardStats, Milestone, Project, ProjectSummary, Risk, Task,
} from '../types'

const BASE = '/api'

async function req<T>(path: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || res.statusText)
  }
  if (res.status === 204) return undefined as T
  return res.json()
}

export const api = {
  // Dashboard
  getDashboardStats: () => req<DashboardStats>('/projects/dashboard'),

  // Projects
  listProjects: () => req<ProjectSummary[]>('/projects/'),
  getProject: (id: number) => req<Project>(`/projects/${id}`),
  createProject: (data: Partial<Project>) =>
    req<Project>('/projects/', { method: 'POST', body: JSON.stringify(data) }),
  updateProject: (id: number, data: Partial<Project>) =>
    req<Project>(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProject: (id: number) =>
    req<void>(`/projects/${id}`, { method: 'DELETE' }),

  // Milestones
  listMilestones: (projectId: number) =>
    req<Milestone[]>(`/milestones/project/${projectId}`),
  createMilestone: (data: Partial<Milestone> & { project_id: number }) =>
    req<Milestone>('/milestones/', { method: 'POST', body: JSON.stringify(data) }),
  updateMilestone: (id: number, data: Partial<Milestone>) =>
    req<Milestone>(`/milestones/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteMilestone: (id: number) =>
    req<void>(`/milestones/${id}`, { method: 'DELETE' }),

  // Tasks
  listTasks: (projectId: number) =>
    req<Task[]>(`/tasks/project/${projectId}`),
  createTask: (data: Partial<Task> & { project_id: number }) =>
    req<Task>('/tasks/', { method: 'POST', body: JSON.stringify(data) }),
  updateTask: (id: number, data: Partial<Task>) =>
    req<Task>(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteTask: (id: number) =>
    req<void>(`/tasks/${id}`, { method: 'DELETE' }),

  // Risks
  listRisks: (projectId: number) =>
    req<Risk[]>(`/risks/project/${projectId}`),
  createRisk: (data: Partial<Risk> & { project_id: number }) =>
    req<Risk>('/risks/', { method: 'POST', body: JSON.stringify(data) }),
  updateRisk: (id: number, data: Partial<Risk>) =>
    req<Risk>(`/risks/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteRisk: (id: number) =>
    req<void>(`/risks/${id}`, { method: 'DELETE' }),
}
