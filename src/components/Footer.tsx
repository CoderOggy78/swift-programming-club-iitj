import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { LinkedinIcon } from '@/components/SocialIcons'
import { BrandLogo } from '@/components/BrandLogo'
import { CLUB_INFO } from '@/data/navigation'

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-[#080808] text-[#333333] dark:text-[#A3A3A3] text-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <BrandLogo size="md" />
              <div className="flex flex-col leading-none">
                <span className="font-mono text-sm font-semibold text-black dark:text-white">
                  {CLUB_INFO.name}
                </span>
                <span className="font-mono text-[11px] text-[#777777] dark:text-[#888888] mt-1">
                  {CLUB_INFO.institution}
                </span>
              </div>
            </Link>

            <p className="font-mono text-xs text-black dark:text-white tracking-wide">
              {CLUB_INFO.tagline}
            </p>

            <div className="flex items-start gap-2 text-[#777777] dark:text-[#888888] text-xs">
              <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#333333] dark:text-[#D4D4D4]" />
              <span>Indian Institute of Technology Jodhpur, Karwar, Rajasthan, India</span>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={CLUB_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Swift Developer Group IIT Jodhpur on LinkedIn"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-black text-black dark:text-white hover:border-black dark:hover:border-white transition-colors font-mono text-[11px]"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-xs font-medium text-black dark:text-white">
              Navigation
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-black dark:hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-black dark:hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/learn" className="hover:text-black dark:hover:text-white transition-colors">
                  Learn Swift
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-black dark:hover:text-white transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-black dark:hover:text-white transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-black dark:hover:text-white transition-colors">
                  Community
                </Link>
              </li>
            </ul>
          </div>

          {/* Developer Archive */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-xs font-medium text-black dark:text-white">
              Archive & guides
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/notes" className="hover:text-black dark:hover:text-white transition-colors">
                  Study Notes
                </Link>
              </li>
              <li>
                <Link to="/lectures" className="hover:text-black dark:hover:text-white transition-colors">
                  Lectures & Talks
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-black dark:hover:text-white transition-colors">
                  Project Incubator
                </Link>
              </li>
              <li>
                <Link to="/certifications" className="hover:text-black dark:hover:text-white transition-colors">
                  Certifications Guide
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-black dark:hover:text-white transition-colors">
                  Join & FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Ecosystem */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-xs font-medium text-black dark:text-white">
              Ecosystem
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.swift.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-black dark:hover:text-white transition-colors"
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
                  className="inline-flex items-center gap-1 hover:text-black dark:hover:text-white transition-colors"
                >
                  <span>Apple Developer</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://developer.apple.com/design/human-interface-guidelines/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-black dark:hover:text-white transition-colors"
                >
                  <span>Apple HIG</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://developer.apple.com/swift-student-challenge/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-black dark:hover:text-white transition-colors"
                >
                  <span>Student Challenge</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Attribution Bar */}
        <div className="mt-10 pt-6 border-t border-[#D9D9D9] dark:border-[#262626] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[11px] text-[#777777] dark:text-[#888888]">
          <p className="leading-relaxed max-w-3xl">
            Swift and the Swift logo are trademarks of Apple Inc. Swift Developer Group at IIT Jodhpur is an independent student-driven developer community and is not officially affiliated with or endorsed by Apple Inc.
          </p>
          <div className="shrink-0 font-mono text-[11px] text-[#333333] dark:text-[#D4D4D4]">
            © {new Date().getFullYear()} SDG IITJ
          </div>
        </div>
      </div>
    </footer>
  )
}
