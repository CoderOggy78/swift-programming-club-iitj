import React, { useState } from 'react'
import { Calendar, MapPin, Clock, ExternalLink, Filter } from 'lucide-react'
import { EVENTS_DATA, EVENT_CATEGORIES } from '@/data/events'
import { EmptyState } from '@/components/EmptyState'

export const EventsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'all'>('upcoming')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const filteredEvents = EVENTS_DATA.filter(evt => {
    const matchesTab = activeTab === 'all' ? true : evt.status === activeTab
    const matchesCategory = selectedCategory === 'All' ? true : evt.category === selectedCategory
    return matchesTab && matchesCategory
  }).sort((a, b) => {
    return activeTab === 'past'
      ? b.rawDate.localeCompare(a.rawDate)
      : a.rawDate.localeCompare(b.rawDate)
  })

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
      {/* Header */}
      <header className="space-y-4 max-w-3xl border-b border-[#D9D9D9] dark:border-[#262626] pb-10">
        <p className="section-eyebrow">Campus Sessions & Workshops · IIT Jodhpur</p>
        <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-black dark:text-white">
          Events & Sessions
        </h1>
        <p className="text-base text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
          Workshops, study jams, technical talks, and collaborative build sprints hosted by Swift Developer Group at IIT Jodhpur.
        </p>
      </header>

      {/* Tabs & Category Filters */}
      <div className="p-5 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-[#0D0D0D] space-y-4">
        <div className="flex flex-wrap items-center gap-2 border-b border-[#D9D9D9] dark:border-[#262626] pb-4">
          {(['upcoming', 'past', 'all'] as const).map(tab => {
            const count =
              tab === 'all'
                ? EVENTS_DATA.length
                : EVENTS_DATA.filter(e => e.status === tab).length
            const label =
              tab === 'upcoming'
                ? `Upcoming (${count})`
                : tab === 'past'
                  ? `Past (${count})`
                  : `All (${count})`
            const isActive = activeTab === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded-md font-mono text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-black dark:bg-white text-white dark:text-black'
                    : 'bg-white dark:bg-black text-[#777777] border border-[#D9D9D9] dark:border-[#262626] hover:text-black dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[11px] text-[#777777] mr-1 inline-flex items-center gap-1">
            <Filter className="w-3 h-3" /> Category:
          </span>
          {['All', ...EVENT_CATEGORIES].map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded font-mono text-[11px] transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#F05138] text-white font-semibold'
                  : 'bg-white dark:bg-black text-[#777777] border border-[#D9D9D9] dark:border-[#262626] hover:text-black dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Events List or Empty State */}
      {filteredEvents.length === 0 ? (
        <EmptyState
          icon={<Calendar className="w-4 h-4" />}
          title="No confirmed sessions in this view"
          description="We only publish verified campus events and dates. Follow our LinkedIn or submit your interest on the Contact page to be notified when the next session is scheduled."
          actionLabel="Get Notified & Join"
          actionHref="/contact"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEvents.map(evt => (
            <div
              key={evt.id}
              className="p-6 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#F05138] font-semibold uppercase">{evt.category}</span>
                  <span className="px-2 py-0.5 rounded border border-[#D9D9D9] dark:border-[#262626] text-[#777777] uppercase">
                    {evt.status}
                  </span>
                </div>

                <h2 className="font-mono text-lg font-bold text-black dark:text-white">
                  {evt.title}
                </h2>

                <p className="text-xs sm:text-sm text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
                  {evt.description}
                </p>

                <div className="space-y-1.5 pt-2 font-mono text-[11px] text-[#777777]">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{evt.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{evt.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{evt.venue}</span>
                  </div>
                </div>
              </div>

              {evt.registrationUrl && evt.registrationOpen && (
                <div className="pt-4 border-t border-[#D9D9D9] dark:border-[#262626]">
                  <a
                    href={evt.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-black dark:text-white hover:text-[#F05138]"
                  >
                    <span>Register for Session</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
