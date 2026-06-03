import clsx from 'clsx'
import type { Priority, ProjectStatus, TaskStatus } from '../types'

const statusStyles: Record<string, string> = {
  planning:    'bg-blue-100 text-blue-700',
  active:      'bg-emerald-100 text-emerald-700',
  on_hold:     'bg-amber-100 text-amber-700',
  completed:   'bg-gray-100 text-gray-600',
  cancelled:   'bg-red-100 text-red-600',
  todo:        'bg-slate-100 text-slate-600',
  in_progress: 'bg-blue-100 text-blue-700',
  review:      'bg-violet-100 text-violet-700',
  done:        'bg-emerald-100 text-emerald-700',
  low:         'bg-gray-100 text-gray-600',
  medium:      'bg-amber-100 text-amber-700',
  high:        'bg-orange-100 text-orange-700',
  critical:    'bg-red-100 text-red-700',
  open:        'bg-red-100 text-red-700',
  mitigated:   'bg-amber-100 text-amber-700',
  closed:      'bg-gray-100 text-gray-500',
}

const labels: Record<string, string> = {
  planning:    'Planning',
  active:      'Active',
  on_hold:     'On Hold',
  completed:   'Completed',
  cancelled:   'Cancelled',
  todo:        'To Do',
  in_progress: 'In Progress',
  review:      'Review',
  done:        'Done',
  low:         'Low',
  medium:      'Medium',
  high:        'High',
  critical:    'Critical',
  open:        'Open',
  mitigated:   'Mitigated',
  closed:      'Closed',
}

interface Props {
  value: ProjectStatus | Priority | TaskStatus | string
  size?: 'sm' | 'md'
}

export default function StatusBadge({ value, size = 'sm' }: Props) {
  return (
    <span
      className={clsx(
        'inline-flex items-center font-medium rounded-full',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm',
        statusStyles[value] ?? 'bg-gray-100 text-gray-600',
      )}
    >
      {labels[value] ?? value}
    </span>
  )
}
