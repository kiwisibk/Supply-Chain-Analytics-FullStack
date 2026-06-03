import type { ReactNode } from 'react'
import clsx from 'clsx'

interface Props {
  label: string
  value: string | number
  icon: ReactNode
  color: 'indigo' | 'emerald' | 'amber' | 'red' | 'blue' | 'violet'
  sub?: string
}

const colorMap = {
  indigo:  { bg: 'bg-indigo-50',  icon: 'bg-indigo-100 text-indigo-600'  },
  emerald: { bg: 'bg-emerald-50', icon: 'bg-emerald-100 text-emerald-600' },
  amber:   { bg: 'bg-amber-50',   icon: 'bg-amber-100 text-amber-600'    },
  red:     { bg: 'bg-red-50',     icon: 'bg-red-100 text-red-600'        },
  blue:    { bg: 'bg-blue-50',    icon: 'bg-blue-100 text-blue-600'      },
  violet:  { bg: 'bg-violet-50',  icon: 'bg-violet-100 text-violet-600'  },
}

export default function StatCard({ label, value, icon, color, sub }: Props) {
  const c = colorMap[color]
  return (
    <div className={clsx('rounded-xl p-5 flex items-start gap-4', c.bg)}>
      <div className={clsx('rounded-lg p-2.5', c.icon)}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className="text-2xl font-bold text-gray-900 mt-0.5">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}
