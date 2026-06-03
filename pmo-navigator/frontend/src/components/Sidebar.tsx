import { NavLink } from 'react-router-dom'
import { LayoutDashboard, FolderKanban, Compass } from 'lucide-react'
import clsx from 'clsx'

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
]

export default function Sidebar() {
  return (
    <aside className="w-60 flex-shrink-0 bg-gray-900 flex flex-col">
      <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-700">
        <Compass className="h-7 w-7 text-primary-400" />
        <span className="text-white font-semibold text-lg tracking-tight">PMO Navigator</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white',
              )
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="px-5 py-4 border-t border-gray-700 text-xs text-gray-500">
        v1.0.0
      </div>
    </aside>
  )
}
