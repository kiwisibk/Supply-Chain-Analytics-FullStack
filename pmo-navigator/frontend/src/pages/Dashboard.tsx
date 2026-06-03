import { useQuery } from '@tanstack/react-query'
import {
  FolderKanban, CheckCircle2, PauseCircle, TrendingUp,
  Euro, AlertTriangle, ListChecks, CalendarClock,
} from 'lucide-react'
import { api } from '../api/client'
import StatCard from '../components/StatCard'
import { Link } from 'react-router-dom'

function fmt(n: number) {
  return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)
}

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: api.getDashboardStats,
  })
  const { data: projects } = useQuery({
    queryKey: ['projects'],
    queryFn: api.listProjects,
  })

  if (isLoading) {
    return <div className="flex items-center justify-center h-64 text-gray-400">Loading…</div>
  }

  const s = stats!
  const taskPct = s.total_tasks ? Math.round((s.completed_tasks / s.total_tasks) * 100) : 0
  const budgetPct = s.total_budget ? Math.round((s.total_actual_cost / s.total_budget) * 100) : 0

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Portfolio overview across all projects</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Projects"   value={s.total_projects}   icon={<FolderKanban className="h-5 w-5" />}  color="indigo" />
        <StatCard label="Active"           value={s.active_projects}  icon={<TrendingUp className="h-5 w-5" />}    color="emerald" />
        <StatCard label="On Hold"          value={s.on_hold_projects} icon={<PauseCircle className="h-5 w-5" />}   color="amber" />
        <StatCard label="Completed"        value={s.completed_projects} icon={<CheckCircle2 className="h-5 w-5" />} color="blue" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Budget"
          value={fmt(s.total_budget)}
          icon={<Euro className="h-5 w-5" />}
          color="violet"
          sub={`Spent: ${fmt(s.total_actual_cost)} (${budgetPct}%)`}
        />
        <StatCard
          label="Tasks Completed"
          value={`${s.completed_tasks} / ${s.total_tasks}`}
          icon={<ListChecks className="h-5 w-5" />}
          color="emerald"
          sub={`${taskPct}% done`}
        />
        <StatCard
          label="Open Risks"
          value={s.open_risks}
          icon={<AlertTriangle className="h-5 w-5" />}
          color="red"
        />
        <StatCard
          label="Upcoming Milestones"
          value={s.upcoming_milestones}
          icon={<CalendarClock className="h-5 w-5" />}
          color="amber"
          sub="Next 30 days"
        />
      </div>

      {/* Project Summary Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="font-semibold text-gray-900">All Projects</h2>
          <Link to="/projects" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            View all →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left px-6 py-3 font-medium text-gray-500">Project</th>
                <th className="text-left px-6 py-3 font-medium text-gray-500">Manager</th>
                <th className="text-left px-6 py-3 font-medium text-gray-500">Status</th>
                <th className="text-right px-6 py-3 font-medium text-gray-500">Budget</th>
                <th className="text-right px-6 py-3 font-medium text-gray-500">Progress</th>
              </tr>
            </thead>
            <tbody>
              {projects?.map((p) => (
                <tr key={p.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-6 py-3">
                    <Link to={`/projects/${p.id}`} className="font-medium text-gray-900 hover:text-primary-600">
                      {p.name}
                    </Link>
                  </td>
                  <td className="px-6 py-3 text-gray-500">{p.project_manager ?? '—'}</td>
                  <td className="px-6 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium
                      ${p.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                        p.status === 'planning' ? 'bg-blue-100 text-blue-700' :
                        p.status === 'on_hold' ? 'bg-amber-100 text-amber-700' :
                        p.status === 'completed' ? 'bg-gray-100 text-gray-600' :
                        'bg-red-100 text-red-600'}`}>
                      {p.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right text-gray-600">{fmt(p.budget)}</td>
                  <td className="px-6 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${p.progress >= 80 ? 'bg-emerald-500' : p.progress >= 50 ? 'bg-blue-500' : p.progress >= 25 ? 'bg-amber-500' : 'bg-red-400'}`}
                          style={{ width: `${p.progress}%` }}
                        />
                      </div>
                      <span className="text-gray-500 text-xs w-8">{p.progress}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
