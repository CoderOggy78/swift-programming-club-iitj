import React, { useState } from 'react'
import { Calendar, MapPin, Clock, Users, ExternalLink, Filter, Sparkles, CheckCircle2 } from 'lucide-react'
import { EVENTS_DATA, EVENT_CATEGORIES, ClubEvent } from '@/data/events'
import { EmptyState } from '@/components/EmptyState'

export const EventsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'all'>('upcoming')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const filteredEvents = EVENTS_DATA.filter(evt => {
    // Status tab filter
    const matchesTab =
      activeTab === 'all' ? true : evt.status === activeTab

    // Category filter
    const matchesCategory =
      selectedCategory === 'All' ? true : evt.category === selectedCategory

    return matchesTab && matchesCategory
  }).sort((a, b) => {
    return activeTab === 'past'
      ? b.rawDate.localeCompare(a.rawDate)
      : a.rawDate.localeCompare(b.rawDate)
  })

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-xs font-mono font-semibold text-[#F05138]">
          <Calendar className="w-3.5 h-3.5" />
          <span>CAMPUS SESSIONS & ACTIVITIES</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
          Club Events & Jams
        </h1>

        <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          From hands-on beginner Swift workshops to WWDC watch parties and hackathons. Discover what is happening next at the IIT Jodhpur campus.
        </p>
      </div>

      {/* 2. Tabs & Category Filters */}
      <div className="p-6 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] shadow-xs space-y-5">
        {/* Status Tabs */}
        <div className="flex items-center gap-2 border-b border-neutral-100 dark:border-neutral-800 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('upcoming')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'upcoming'
                ? 'bg-[#F05138] text-white shadow-xs'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            Upcoming Events ({EVENTS_DATA.filter(e => e.status === 'upcoming').length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('past')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'past'
                ? 'bg-[#F05138] text-white shadow-xs'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            Past Gatherings ({EVENTS_DATA.filter(e => e.status === 'past').length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#F05138] text-white shadow-xs'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            All Events ({EVENTS_DATA.length})
          </button>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-semibold'
                : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            All Categories
          </button>
          {EVENT_CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-semibold'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Event Cards List */}
      {filteredEvents.length === 0 ? (
        <EmptyState
          title="New sessions are on the way. Stay tuned."
          description="Our coordinators are preparing the next round of hands-on workshops and design critiques. Follow our campus announcements or explore our notes library in the meantime."
          actionLabel="Browse Study Notes"
          actionHref="/notes"
        />
      ) : (
        <div className="space-y-6">
          {filteredEvents.map(event => (
            <div
              key={event.id}
              className="p-6 sm:p-8 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-orange-500/30 hover:shadow-lg transition-all"
            >
              {/* Event Content */}
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full bg-orange-500/10 text-[#F05138]">
                    {event.category}
                  </span>
                  <span className="text-xs font-mono text-neutral-400">
                    {event.status === 'upcoming' ? 'Upcoming' : 'Concluded'}
                  </span>
                  {event.capacity && (
                    <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                      · {event.capacity}
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  {event.title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {event.description}
                </p>

                {/* Metadata Pills */}
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-500 dark:text-neutral-400 pt-1">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#F05138]" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{event.venue}</span>
                  </div>
                </div>
              </div>

              {/* Action Column */}
              <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center gap-3 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-neutral-100 dark:border-neutral-800">
                {event.status === 'upcoming' ? (
                  event.registrationUrl ? (
                    <a
                      href={event.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-full bg-[#F05138] hover:bg-[#d9422b] text-white text-xs font-semibold shadow-sm transition-all"
                    >
                      Register Now
                    </a>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Open for All IITJ Students</span>
                    </div>
                  )
                ) : (
                  <span className="text-xs font-mono text-neutral-400">
                    Session Concluded
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
