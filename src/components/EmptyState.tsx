import React from 'react'
import { Sparkles, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

interface EmptyStateProps {
  title?: string
  description?: string
  actionLabel?: string
  actionHref?: string
  icon?: React.ReactNode
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'New sessions are on the way. Stay tuned.',
  description = 'Our coordinators are curating upcoming workshops, study jams, and learning materials. Check back soon or join our community discussions.',
  actionLabel = 'Explore Resources',
  actionHref = '/resources',
  icon,
}) => {
  return (
    <div className="w-full max-w-xl mx-auto my-12 p-8 sm:p-10 rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 text-center flex flex-col items-center justify-center">
      <div className="w-12 h-12 rounded-2xl bg-orange-500/10 dark:bg-orange-500/15 text-[#F05138] flex items-center justify-center mb-4">
        {icon || <Sparkles className="w-6 h-6 text-[#F05138]" />}
      </div>
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-md mb-6 leading-relaxed">
        {description}
      </p>
      {actionHref && (
        <Link
          to={actionHref}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#F05138] hover:bg-[#d8422b] rounded-full shadow-sm transition-all duration-150 cursor-pointer"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  )
}
