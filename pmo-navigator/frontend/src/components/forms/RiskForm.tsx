import { useState } from 'react'
import type { Risk } from '../../types'

interface Props {
  projectId: number
  initial?: Partial<Risk>
  onSubmit: (data: Partial<Risk> & { project_id: number }) => void
  onCancel: () => void
  loading?: boolean
}

export default function RiskForm({ projectId, initial = {}, onSubmit, onCancel, loading }: Props) {
  const [form, setForm] = useState({
    title: initial.title ?? '',
    description: initial.description ?? '',
    probability: initial.probability ?? 'medium',
    impact: initial.impact ?? 'medium',
    mitigation: initial.mitigation ?? '',
    status: initial.status ?? 'open',
    owner: initial.owner ?? '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({ ...form, project_id: projectId })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Risk Title *</label>
        <input required className="input w-full" value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="Describe the risk" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea className="input w-full" rows={2} value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Probability</label>
          <select className="input w-full" value={form.probability}
            onChange={(e) => setForm((f) => ({ ...f, probability: e.target.value as Risk['probability'] }))}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Impact</label>
          <select className="input w-full" value={form.impact}
            onChange={(e) => setForm((f) => ({ ...f, impact: e.target.value as Risk['impact'] }))}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select className="input w-full" value={form.status}
            onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as Risk['status'] }))}>
            <option value="open">Open</option>
            <option value="mitigated">Mitigated</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Mitigation Plan</label>
        <textarea className="input w-full" rows={2} value={form.mitigation}
          onChange={(e) => setForm((f) => ({ ...f, mitigation: e.target.value }))} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Owner</label>
        <input className="input w-full" value={form.owner}
          onChange={(e) => setForm((f) => ({ ...f, owner: e.target.value }))} placeholder="Risk owner name" />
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
