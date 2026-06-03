import { useState } from 'react'
import type { Milestone } from '../../types'

interface Props {
  projectId: number
  initial?: Partial<Milestone>
  onSubmit: (data: Partial<Milestone> & { project_id: number }) => void
  onCancel: () => void
  loading?: boolean
}

export default function MilestoneForm({ projectId, initial = {}, onSubmit, onCancel, loading }: Props) {
  const [form, setForm] = useState({
    name: initial.name ?? '',
    description: initial.description ?? '',
    due_date: initial.due_date ?? '',
    completed: initial.completed ?? false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({ ...form, project_id: projectId })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Milestone Name *</label>
        <input required className="input w-full" value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. Go-Live" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea className="input w-full" rows={2} value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
        <input type="date" className="input w-full" value={form.due_date}
          onChange={(e) => setForm((f) => ({ ...f, due_date: e.target.value }))} />
      </div>
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" className="rounded" checked={form.completed}
          onChange={(e) => setForm((f) => ({ ...f, completed: e.target.checked }))} />
        <span className="text-sm text-gray-700">Mark as completed</span>
      </label>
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
