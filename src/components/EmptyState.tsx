import React from 'react'
import { Terminal, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

interface EmptyStateProps {
  title?: string
  description?: string
  actionLabel?: string
  actionHref?: string
  icon?: React.ReactNode
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'New sessions are on the way.',
  description = 'Coordinators are preparing upcoming campus workshops, study sessions, and technical talks. Check back soon or connect with the community.',
  actionLabel = 'Explore Resources',
  actionHref = '/resources',
  icon,
}) => {
  return (
    <div className="w-full max-w-xl mx-auto my-8 p-8 sm:p-10 rounded-xl border border-dashed border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-[#0D0D0D] text-center flex flex-col items-center justify-center">
      <div className="w-10 h-10 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-black text-black dark:text-white flex items-center justify-center mb-4">
        {icon || <Terminal className="w-4 h-4" />}
      </div>
      <h3 className="font-mono text-base font-bold text-black dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-sm text-[#777777] dark:text-[#888888] max-w-md mb-6 leading-relaxed">
        {description}
      </p>
      {actionHref && (
        <Link
          to={actionHref}
          className="inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-semibold text-white dark:text-black bg-black dark:bg-white hover:bg-[#222222] dark:hover:bg-[#E5E5E5] rounded-md transition-colors cursor-pointer"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  )
}
