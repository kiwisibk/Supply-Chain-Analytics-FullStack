import { useState } from 'react'
import type { Project } from '../../types'

interface Props {
  initial?: Partial<Project>
  onSubmit: (data: Partial<Project>) => void
  onCancel: () => void
  loading?: boolean
}

export default function ProjectForm({ initial = {}, onSubmit, onCancel, loading }: Props) {
  const [form, setForm] = useState({
    name: initial.name ?? '',
    description: initial.description ?? '',
    status: initial.status ?? 'planning',
    priority: initial.priority ?? 'medium',
    project_manager: initial.project_manager ?? '',
    start_date: initial.start_date ?? '',
    end_date: initial.end_date ?? '',
    budget: initial.budget ?? 0,
    actual_cost: initial.actual_cost ?? 0,
    progress: initial.progress ?? 0,
  })

  const field = (key: keyof typeof form) => ({
    value: String(form[key]),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value })),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({ ...form, budget: Number(form.budget), actual_cost: Number(form.actual_cost), progress: Number(form.progress) })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Project Name *</label>
        <input required className="input w-full" {...field('name')} placeholder="e.g. ERP Migration" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea className="input w-full" rows={3} {...field('description')} placeholder="Brief project description" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select className="input w-full" {...field('status')}>
            <option value="planning">Planning</option>
            <option value="active">Active</option>
            <option value="on_hold">On Hold</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
          <select className="input w-full" {...field('priority')}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Project Manager</label>
        <input className="input w-full" {...field('project_manager')} placeholder="Full name" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
          <input type="date" className="input w-full" {...field('start_date')} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
          <input type="date" className="input w-full" {...field('end_date')} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Budget (€)</label>
          <input type="number" min="0" className="input w-full" {...field('budget')} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Actual Cost (€)</label>
          <input type="number" min="0" className="input w-full" {...field('actual_cost')} />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Progress ({form.progress}%)</label>
        <input type="range" min="0" max="100" className="w-full accent-primary-600" {...field('progress')} />
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading}
          className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-60">
          {loading ? 'Saving…' : 'Save Project'}
        </button>
        <button type="button" onClick={onCancel}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors">
          Cancel
        </button>
      </div>
    </form>
  )
}
