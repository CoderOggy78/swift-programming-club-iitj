import React, { useState } from 'react'
import { RotateCcw, Check, Terminal } from 'lucide-react'
import { BrandLogo } from './BrandLogo'

export const CodePreview: React.FC = () => {
  const [buildCount, setBuildCount] = useState(1)
  const [isReloading, setIsReloading] = useState(false)

  const handleReload = () => {
    setIsReloading(true)
    setBuildCount(prev => prev + 1)
    setTimeout(() => {
      setIsReloading(false)
    }, 350)
  }

  return (
    <div className="w-full max-w-lg mx-auto rounded-xl border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] overflow-hidden">
      {/* Minimalist Editor Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-[#111111] select-none">
        <div className="flex items-center gap-2.5 font-mono text-xs text-[#777777]">
          <Terminal className="w-3.5 h-3.5 text-black dark:text-white" />
          <span className="text-black dark:text-white font-semibold">ContentView.swift</span>
          <span className="hidden sm:inline">· Swift 6</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-black text-[#333333] dark:text-[#D4D4D4]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F05138]" />
            Build #{buildCount}
          </span>

          <button
            type="button"
            onClick={handleReload}
            aria-label="Re-run Swift preview"
            title="Re-run Swift preview"
            className="p-1 rounded text-[#777777] hover:text-black dark:hover:text-white hover:bg-[#F0F0F0] dark:hover:bg-[#1A1A1A] transition-colors cursor-pointer"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${isReloading ? 'animate-spin text-[#F05138]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Code Block */}
      <div className="p-5 font-mono text-xs leading-relaxed overflow-x-auto bg-white dark:bg-black text-[#333333] dark:text-[#D4D4D4] border-b border-[#D9D9D9] dark:border-[#262626]">
        <pre className="m-0">
          <code>
            <span className="text-[#777777]">import</span>{' '}
            <span className="text-black dark:text-white font-semibold">SwiftUI</span>
            {'\n\n'}
            <span className="text-[#777777]">struct</span>{' '}
            <span className="text-black dark:text-white font-semibold">CommunityView</span>: View {'{\n'}
            {'  '}<span className="text-[#777777]">let</span> group = <span className="text-[#F05138]">&quot;Swift Developer Group&quot;</span>
            {'\n'}
            {'  '}<span className="text-[#777777]">let</span> campus = <span className="text-[#F05138]">&quot;IIT Jodhpur&quot;</span>
            {'\n\n'}
            {'  '}<span className="text-[#777777]">var</span> body: <span className="text-[#777777]">some</span> View {'{\n'}
            {'    '}VStack(alignment: .leading, spacing: 8) {'{\n'}
            {'      '}Text(group).font(.headline)
            {'\n'}
            {'      '}Text(<span className="text-[#F05138]">&quot;Build. Create. Innovate.&quot;</span>)
            {'\n'}
            {'    '}{'}\n'}
            {'  '}{'}\n'}
            {'}'}
          </code>
        </pre>
      </div>

      {/* Rendered Output Strip */}
      <div className="p-5 bg-[#F7F7F7] dark:bg-[#0D0D0D] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-black flex items-center justify-center">
            <BrandLogo size="sm" />
          </div>
          <div>
            <div className="font-mono text-xs font-bold text-black dark:text-white">
              Swift Developer Group
            </div>
            <div className="text-xs text-[#777777]">
              IIT Jodhpur · Build. Create. Innovate.
            </div>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#333333] dark:text-[#D4D4D4] shrink-0">
          <Check className="w-3.5 h-3.5 text-[#F05138]" />
          <span>Compiled</span>
        </div>
      </div>
    </div>
  )
}
