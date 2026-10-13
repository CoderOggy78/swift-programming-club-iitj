import React, { useState } from 'react'
import { Play, Heart, CheckCircle2, RotateCcw, Smartphone, Sparkles } from 'lucide-react'

export const CodePreview: React.FC = () => {
  const [applaudCount, setApplaudCount] = useState(42)
  const [hasApplauded, setHasApplauded] = useState(false)
  const [isReloading, setIsReloading] = useState(false)

  const handleReload = () => {
    setIsReloading(true)
    setTimeout(() => {
      setIsReloading(false)
    }, 600)
  }

  const handleApplaud = () => {
    setApplaudCount(prev => prev + 1)
    setHasApplauded(true)
  }

  return (
    <div className="relative w-full max-w-lg mx-auto rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white/90 dark:bg-[#111113]/95 backdrop-blur-2xl shadow-2xl shadow-neutral-200/60 dark:shadow-black/70 overflow-hidden transition-all duration-300">
      {/* Xcode Canvas Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-200/80 dark:border-neutral-800 bg-neutral-100/70 dark:bg-[#161619]/90 select-none">
        {/* macOS Traffic Lights */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/50 shadow-sm" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50 shadow-sm" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/50 shadow-sm" />

          <div className="ml-3 flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 font-mono">
            <span>Xcode</span>
            <span>›</span>
            <span className="text-neutral-900 dark:text-white font-medium">SwiftUI Canvas</span>
          </div>
        </div>

        {/* Status & Reload Controls */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live Preview
          </span>

          <button
            type="button"
            onClick={handleReload}
            aria-label="Reload preview"
            className="p-1.5 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200/60 dark:hover:bg-neutral-800 transition-all cursor-pointer"
            title="Reload SwiftUI View"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${isReloading ? 'animate-spin text-[#F05138]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Simulator Presentation Workspace */}
      <div className="p-8 sm:p-10 flex flex-col items-center justify-center bg-gradient-to-b from-neutral-50/60 to-neutral-100/40 dark:from-[#131316] dark:to-[#0c0c0e] relative overflow-hidden">
        {/* Subtle Background Radial Dots */}
        <div
          className="absolute inset-0 opacity-[0.25] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, #F05138 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-tr from-[#F05138]/20 to-[#FF8A35]/20 blur-3xl rounded-full pointer-events-none -z-10" />

        {/* Interactive iPhone Simulator Hardware Frame */}
        <div className={`relative w-full max-w-[300px] rounded-[44px] bg-neutral-950 dark:bg-black p-3.5 shadow-2xl shadow-neutral-400/40 dark:shadow-black border-4 border-neutral-800/90 dark:border-neutral-700/80 transition-all duration-300 ${isReloading ? 'opacity-80 scale-98' : ''}`}>
          {/* Dynamic Island */}
          <div className="mx-auto w-24 h-4 bg-black rounded-full mb-3 flex items-center justify-between px-3">
            <div className="w-1.5 h-1.5 rounded-full bg-neutral-800" />
            <div className="w-2 h-2 rounded-full bg-emerald-500/90 animate-pulse" />
          </div>

          {/* iPhone Display Content */}
          <div className="bg-white dark:bg-[#18181b] rounded-[32px] p-6 text-center flex flex-col items-center justify-center min-h-[340px] border border-neutral-100 dark:border-neutral-800 shadow-inner">
            {/* Animated Swift Bird Mascot */}
            <div
              onClick={handleApplaud}
              className="relative group cursor-pointer mb-4 transition-transform active:scale-95"
            >
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#F05138] to-[#FF8A35] flex items-center justify-center text-white shadow-xl shadow-orange-500/30 group-hover:scale-105 transition-transform duration-300">
                <svg className="w-12 h-12 fill-white" viewBox="0 0 24 24">
                  <path d="M21.9 12.3c-.3 1.2-1.2 2.6-2.5 4.1-2.4 2.8-5.7 4.7-9.4 5.3 4.2-1.9 6.8-5.3 7.6-9.1.2-1.1.2-2.1 0-3.1 1.7 1.1 3.2 2.7 4.3 2.8zm-7.6-5.8c-1.3-.9-2.7-1.4-4.2-1.7 1.3.8 2.3 2 2.9 3.4.2-.6.7-1.2 1.3-1.7zm-2.7-2.6c-1.9-.3-3.8-.1-5.6.6 2 .4 3.7 1.5 4.9 3 .3-1.4.6-2.6.7-3.6zm-6.2 1.8c-2.4 1.5-4.1 3.7-5 6.3 1.2-.8 2.6-1.4 4.1-1.6-1.1-.9-1.9-2.2-2.3-3.6 1 .7 2.2 1.2 3.4 1.5-.2-.9-.3-1.8-.2-2.6zm-3.3 8.3c1.9 3.7 5.2 6.4 9.2 7.5-3.3-1.2-5.9-3.7-7.2-6.9-1.2.2-2-.6-2-.6z" />
                </svg>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-neutral-900 shadow-xs" />
            </div>

            <span className="text-[11px] font-mono tracking-wider uppercase text-[#F05138] font-bold">
              SwiftUI ContentView
            </span>

            <h4 className="text-lg font-extrabold text-neutral-950 dark:text-white mt-1">
              Hello, builders!
            </h4>

            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 mb-5 font-medium">
              Swift Coding Club · IIT Jodhpur
            </p>

            {/* Interactive Reactive Button */}
            <button
              type="button"
              onClick={handleApplaud}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#F05138] to-[#FF8A35] hover:opacity-95 text-white text-xs font-semibold shadow-lg shadow-orange-500/25 active:scale-95 transition-all cursor-pointer"
            >
              <Heart className={`w-4 h-4 transition-transform ${hasApplauded ? 'fill-white scale-110' : ''}`} />
              <span>Applaud App ({applaudCount})</span>
            </button>

            <p className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 mt-3">
              Tap button to trigger reactive state
            </p>

            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 w-full flex items-center justify-center gap-1.5 text-[10px] text-neutral-400 dark:text-neutral-500 font-mono">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Interactive SwiftUI Canvas</span>
            </div>
          </div>
        </div>
      </div>

      {/* Editor Status Bar Footer */}
      <div className="px-5 py-2.5 border-t border-neutral-200/80 dark:border-neutral-800 bg-neutral-100/50 dark:bg-[#141417] flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400 font-mono">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Swift 6.0
          </span>
          <span className="hidden sm:inline">iOS 18 SDK</span>
          <span className="hidden sm:inline">Apple Silicon</span>
        </div>
        <div>
          <span>IIT Jodhpur Chapter</span>
        </div>
      </div>
    </div>
  )
}
