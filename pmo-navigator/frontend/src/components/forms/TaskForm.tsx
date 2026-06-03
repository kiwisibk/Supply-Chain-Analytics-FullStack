import { useState } from 'react'
import type { Task } from '../../types'

interface Props {
  projectId: number
  initial?: Partial<Task>
  onSubmit: (data: Partial<Task> & { project_id: number }) => void
  onCancel: () => void
  loading?: boolean
}

export default function TaskForm({ projectId, initial = {}, onSubmit, onCancel, loading }: Props) {
  const [form, setForm] = useState({
    title: initial.title ?? '',
    description: initial.description ?? '',
    status: initial.status ?? 'todo',
    priority: initial.priority ?? 'medium',
    assignee: initial.assignee ?? '',
    due_date: initial.due_date ?? '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({ ...form, project_id: projectId })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
        <input required className="input w-full" value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="Task title" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea className="input w-full" rows={2} value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select className="input w-full" value={form.status}
            onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as Task['status'] }))}>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="review">Review</option>
            <option value="done">Done</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
          <select className="input w-full" value={form.priority}
            onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value as Task['priority'] }))}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Assignee</label>
          <input className="input w-full" value={form.assignee}
            onChange={(e) => setForm((f) => ({ ...f, assignee: e.target.value }))} placeholder="Full name" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
          <input type="date" className="input w-full" value={form.due_date}
            onChange={(e) => setForm((f) => ({ ...f, due_date: e.target.value }))} />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading}
          className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-60">
          {loading ? 'Saving…' : 'Save'}
        </button>
        <button type="button" onClick={onCancel}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors">
          Cancel
        </button>
      </div>
    </form>
  )
}
