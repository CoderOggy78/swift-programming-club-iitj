import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { LinkedinIcon } from '@/components/SocialIcons'
import { CLUB_INFO } from '@/data/navigation'

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/60 dark:bg-[#0c0c0e] text-neutral-600 dark:text-neutral-400 text-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-white shadow-2xs">
                <img
                  src="./swift-club-logo.png"
                  alt="Swift Coding Club IIT Jodhpur"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-sm font-bold text-neutral-900 dark:text-white">
                  {`{ Swift Coding Club }`}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 dark:text-neutral-500 font-medium">
                  IIT Jodhpur
                </span>
              </div>
            </Link>

            <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm leading-relaxed">
              {CLUB_INFO.tagline} A student-driven community at the Indian Institute of Technology Jodhpur dedicated to native app design, software craftsmanship, and collaborative exploration.
            </p>

            <div className="flex items-center gap-1.5 text-neutral-500 dark:text-neutral-400 text-xs">
              <MapPin className="w-3.5 h-3.5 text-[#F05138] shrink-0" />
              <span>Indian Institute of Technology Jodhpur, Karwar, Rajasthan, India</span>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={CLUB_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Organization"
                className="p-2 rounded-lg bg-neutral-200/50 dark:bg-neutral-800 hover:text-[#0077B5] dark:hover:text-[#0077B5] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column: Learning & Notes */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white font-mono">
              Learning
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/learn" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
                  Learning Tracks
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
                  Resource Library
                </Link>
              </li>
              <li>
                <Link to="/notes" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
                  Study Notes
                </Link>
              </li>
              <li>
                <Link to="/lectures" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
                  Lectures & Talks
                </Link>
              </li>
              <li>
                <Link to="/certifications" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
                  Certifications Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Column: Community */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white font-mono">
              Community
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
                  About the Club
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
                  Events & Jams
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
                  Project Showcase
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
                  Leadership Team
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
                  Contact & FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column: Official Ecosystem */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white font-mono">
              Ecosystem
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.swift.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <span>Swift.org</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://developer.apple.com/swift/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <span>Apple Developer</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://developer.apple.com/learn/swift-coding-club/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <span>Swift Coding Club Program</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://developer.apple.com/design/human-interface-guidelines/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <span>Human Interface Guidelines</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://developer.apple.com/swift-student-challenge/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <span>Swift Student Challenge</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar & Apple Disclaimer */}
        <div className="mt-12 pt-8 border-t border-neutral-200/60 dark:border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-neutral-400 dark:text-neutral-500">
          <p className="text-center md:text-left leading-relaxed">
            Swift and the Swift logo are trademarks of Apple Inc. The Swift Coding Club at IIT Jodhpur is an independent student-led university club operating under official Apple Swift Coding Club guidelines.
          </p>
          <div className="flex items-center gap-4 shrink-0 font-mono">
            <span>IIT Jodhpur © {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
