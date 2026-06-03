import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  ArrowLeft, Plus, CheckCircle2, Circle, Pencil, Trash2,
  Flag, User, Calendar, Euro,
} from 'lucide-react'
import { api } from '../api/client'
import type { Milestone, Risk, Task } from '../types'
import StatusBadge from '../components/StatusBadge'
import ProgressBar from '../components/ProgressBar'
import Modal from '../components/Modal'
import ProjectForm from '../components/forms/ProjectForm'
import MilestoneForm from '../components/forms/MilestoneForm'
import TaskForm from '../components/forms/TaskForm'
import RiskForm from '../components/forms/RiskForm'

function fmt(n: number) {
  return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)
}

type Tab = 'milestones' | 'tasks' | 'risks'

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const projectId = Number(id)
  const qc = useQueryClient()

  const [tab, setTab] = useState<Tab>('tasks')
  const [editProject, setEditProject] = useState(false)
  const [addMilestone, setAddMilestone] = useState(false)
  const [addTask, setAddTask] = useState(false)
  const [addRisk, setAddRisk] = useState(false)

  const { data: project, isLoading } = useQuery({
    queryKey: ['project', projectId],
    queryFn: () => api.getProject(projectId),
  })

  const updateProjectMut = useMutation({
    mutationFn: (data: Parameters<typeof api.updateProject>[1]) => api.updateProject(projectId, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['project', projectId] }); setEditProject(false) },
  })

  const addMilestoneMut = useMutation({
    mutationFn: api.createMilestone,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['project', projectId] }); setAddMilestone(false) },
  })

  const toggleMilestoneMut = useMutation({
    mutationFn: ({ id, completed }: { id: number; completed: boolean }) =>
      api.updateMilestone(id, { completed, completed_date: completed ? new Date().toISOString().slice(0, 10) : undefined }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['project', projectId] }),
  })

  const deleteMilestoneMut = useMutation({
    mutationFn: api.deleteMilestone,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['project', projectId] }),
  })

  const addTaskMut = useMutation({
    mutationFn: api.createTask,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['project', projectId] }); setAddTask(false) },
  })

  const updateTaskMut = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Task> }) => api.updateTask(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['project', projectId] }),
  })

  const deleteTaskMut = useMutation({
    mutationFn: api.deleteTask,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['project', projectId] }),
  })

  const addRiskMut = useMutation({
    mutationFn: api.createRisk,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['project', projectId] }); setAddRisk(false) },
  })

  const updateRiskMut = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Risk> }) => api.updateRisk(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['project', projectId] }),
  })

  const deleteRiskMut = useMutation({
    mutationFn: api.deleteRisk,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['project', projectId] }),
  })

  if (isLoading) return <div className="text-center py-20 text-gray-400">Loading…</div>
  if (!project) return <div className="text-center py-20 text-gray-400">Project not found.</div>

  const milestones = project.milestones ?? []
  const tasks = project.tasks ?? []
  const risks = project.risks ?? []

  const taskCols: { label: string; key: Task['status'] }[] = [
    { label: 'To Do', key: 'todo' },
    { label: 'In Progress', key: 'in_progress' },
    { label: 'Review', key: 'review' },
    { label: 'Done', key: 'done' },
  ]

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700">
        <ArrowLeft className="h-4 w-4" /> Projects
      </Link>

      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
              <StatusBadge value={project.status} size="md" />
              <StatusBadge value={project.priority} size="md" />
            </div>
            {project.description && (
              <p className="text-gray-500 mt-2">{project.description}</p>
            )}
          </div>
          <button onClick={() => setEditProject(true)}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 flex-shrink-0">
            <Pencil className="h-4 w-4" /> Edit
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <User className="h-4 w-4 text-gray-400" />
            <span>{project.project_manager ?? '—'}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span>{project.start_date ?? '—'} → {project.end_date ?? '—'}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Euro className="h-4 w-4 text-gray-400" />
            <span>{fmt(project.actual_cost)} / {fmt(project.budget)}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Flag className="h-4 w-4 text-gray-400" />
            <span>{tasks.filter((t) => t.status === 'done').length} / {tasks.length} tasks done</span>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Overall Progress</span><span>{project.progress}%</span>
          </div>
          <ProgressBar value={project.progress} showLabel={false} />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
        {(['tasks', 'milestones', 'risks'] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize
              ${tab === t ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
            {t}
            <span className="ml-1.5 text-xs text-gray-400">
              ({t === 'tasks' ? tasks.length : t === 'milestones' ? milestones.length : risks.length})
            </span>
          </button>
        ))}
      </div>

      {/* Tasks board */}
      {tab === 'tasks' && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <button onClick={() => setAddTask(true)}
              className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors">
              <Plus className="h-4 w-4" /> Add Task
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {taskCols.map(({ label, key }) => {
              const colTasks = tasks.filter((t) => t.status === key)
              return (
                <div key={key} className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-600">{label}</span>
                    <span className="text-xs text-gray-400 bg-white rounded-full px-2 py-0.5 border">{colTasks.length}</span>
                  </div>
                  <div className="space-y-2">
                    {colTasks.map((task) => (
                      <div key={task.id} className="bg-white rounded-lg p-3 border border-gray-100 shadow-sm group">
                        <div className="flex items-start justify-between gap-1">
                          <p className="text-sm font-medium text-gray-800 leading-snug">{task.title}</p>
                          <button onClick={() => { if (confirm('Delete task?')) deleteTaskMut.mutate(task.id) }}
                            className="opacity-0 group-hover:opacity-100 p-0.5 text-gray-300 hover:text-red-400 flex-shrink-0">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                          <StatusBadge value={task.priority} />
                          {task.assignee && (
                            <span className="text-xs text-gray-400">{task.assignee}</span>
                          )}
                        </div>
                        {key !== 'done' && (
                          <select
                            className="mt-2 text-xs border border-gray-200 rounded p-0.5 w-full text-gray-600 bg-transparent"
                            value={task.status}
                            onChange={(e) => updateTaskMut.mutate({ id: task.id, data: { status: e.target.value as Task['status'] } })}
                          >
                            <option value="todo">To Do</option>
                            <option value="in_progress">In Progress</option>
                            <option value="review">Review</option>
                            <option value="done">Done</option>
                          </select>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Milestones */}
      {tab === 'milestones' && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <button onClick={() => setAddMilestone(true)}
              className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors">
              <Plus className="h-4 w-4" /> Add Milestone
            </button>
          </div>
          {milestones.length === 0 ? (
            <p className="text-center text-gray-400 py-10">No milestones yet.</p>
          ) : (
            <div className="space-y-2">
              {milestones.map((m) => (
                <div key={m.id} className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-4 group shadow-sm">
                  <button onClick={() => toggleMilestoneMut.mutate({ id: m.id, completed: !m.completed })}>
                    {m.completed
                      ? <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      : <Circle className="h-5 w-5 text-gray-300 hover:text-primary-400" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className={`font-medium ${m.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>{m.name}</p>
                    {m.description && <p className="text-sm text-gray-500 mt-0.5">{m.description}</p>}
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    {m.due_date && (
                      <span className="text-sm text-gray-500">
                        {m.completed ? `Done ${m.completed_date ?? ''}` : `Due ${m.due_date}`}
                      </span>
                    )}
                    <button onClick={() => { if (confirm('Delete milestone?')) deleteMilestoneMut.mutate(m.id) }}
                      className="opacity-0 group-hover:opacity-100 p-1 text-gray-300 hover:text-red-400">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Risks */}
      {tab === 'risks' && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <button onClick={() => setAddRisk(true)}
              className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors">
              <Plus className="h-4 w-4" /> Add Risk
            </button>
          </div>
          {risks.length === 0 ? (
            <p className="text-center text-gray-400 py-10">No risks logged.</p>
          ) : (
            <div className="space-y-2">
              {risks.map((r) => (
                <div key={r.id} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm group">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-medium text-gray-800">{r.title}</h4>
                        <StatusBadge value={r.status} />
                        <span className="text-xs text-gray-400">P: {r.probability} | I: {r.impact}</span>
                      </div>
                      {r.description && <p className="text-sm text-gray-500 mt-1">{r.description}</p>}
                      {r.mitigation && (
                        <p className="text-sm text-emerald-700 bg-emerald-50 rounded px-2 py-1 mt-2">
                          <span className="font-medium">Mitigation:</span> {r.mitigation}
                        </p>
                      )}
                      {r.owner && <p className="text-xs text-gray-400 mt-1">Owner: {r.owner}</p>}
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {r.status === 'open' && (
                        <button
                          onClick={() => updateRiskMut.mutate({ id: r.id, data: { status: 'mitigated' } })}
                          className="text-xs text-amber-600 hover:text-amber-700 border border-amber-200 rounded px-2 py-1 hover:bg-amber-50">
                          Mitigate
                        </button>
                      )}
                      <button onClick={() => { if (confirm('Delete risk?')) deleteRiskMut.mutate(r.id) }}
                        className="opacity-0 group-hover:opacity-100 p-1 text-gray-300 hover:text-red-400">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modals */}
      {editProject && (
        <Modal title="Edit Project" onClose={() => setEditProject(false)}>
          <ProjectForm
            initial={project}
            onSubmit={(data) => updateProjectMut.mutate(data)}
            onCancel={() => setEditProject(false)}
            loading={updateProjectMut.isPending}
          />
        </Modal>
      )}
      {addMilestone && (
        <Modal title="Add Milestone" onClose={() => setAddMilestone(false)}>
          <MilestoneForm
            projectId={projectId}
            onSubmit={(data) => addMilestoneMut.mutate(data as Milestone & { project_id: number })}
            onCancel={() => setAddMilestone(false)}
            loading={addMilestoneMut.isPending}
          />
        </Modal>
      )}
      {addTask && (
        <Modal title="Add Task" onClose={() => setAddTask(false)}>
          <TaskForm
            projectId={projectId}
            onSubmit={(data) => addTaskMut.mutate(data as Task & { project_id: number })}
            onCancel={() => setAddTask(false)}
            loading={addTaskMut.isPending}
          />
        </Modal>
      )}
      {addRisk && (
        <Modal title="Add Risk" onClose={() => setAddRisk(false)}>
          <RiskForm
            projectId={projectId}
            onSubmit={(data) => addRiskMut.mutate(data as Risk & { project_id: number })}
            onCancel={() => setAddRisk(false)}
            loading={addRiskMut.isPending}
          />
        </Modal>
      )}
    </div>
  )
}
