# Swift Coding Club — Indian Institute of Technology Jodhpur
> **Tagline:** Learn Swift. Build Apps. Create Impact.  
> **Chapter:** IIT Jodhpur, Karwar, Rajasthan, India  
> **Website Architecture:** 100% Static Web Application (Zero Backend, Zero Database)

![Swift Coding Club IIT Jodhpur](./public/swift-club-logo.png)

---

##  Overview

The **Swift Coding Club at IIT Jodhpur** is a student-led developer society dedicated to software craftsmanship, Apple platform architectures (iOS, iPadOS, macOS, watchOS, visionOS), Human Interface Guidelines (HIG), and on-device machine learning with Core ML.

This static web application serves as the club's central home for:
- **Interactive Xcode & SwiftUI Preview Simulator**: Live code editor with reactive state and tactile interactions.
- **Curated Learning Pathways**: Structured tracks from Swift Fundamentals to Core ML on the Apple Neural Engine.
- **Resource Directory**: 28+ verified official Apple & Swift ecosystem links with search, filters, and device-local bookmarking.
- **Original Study Notes**: Comprehensive Markdown reader with Table of Contents, syntax-highlighted code, copy buttons, and reading progress indicator.
- **Video & Lecture Masterclasses**: Embedded masterclasses including Stanford CS193p, WWDC sessions, and SwiftUI workshops.
- **Certifications & Pathways Guide**: Detailed criteria for the Apple Swift Student Challenge, Certiport App Dev credentials, and Apple Academy programs.
- **Campus Project Showcase**: Showcasing student iOS apps and open-source utilities.
- **Team Leadership**: Led by **Vishwanath Barve** (Club Lead) and **Rahul Wakhale** (Co-Lead).
- **Global Command Palette**: Instant modal search with `Cmd + K` / `Ctrl + K`.

---

## 🛠 Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 + Vanilla CSS Variables
- **Routing**: React Router (`HashRouter` for 100% static routing compatibility on GitHub Pages)
- **Icons**: Lucide React + Native Brand SVGs
- **State & Storage**: React Hooks + LocalStorage (Theme preferences, completed modules, saved bookmarks)
- **Deployment**: Static output in `dist/` deployable to GitHub Pages, Netlify, or Vercel

---

## 🚀 Getting Started Locally

### 1. Prerequisites
- Node.js 18+ (tested on Node v26.7.0)
- npm 9+

### 2. Installation
```bash
git clone https://github.com/swift-coding-club-iitj/swift-programming-club-iitj.git
cd swift-programming-club-iitj
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build Production Bundle
```bash
npm run build
```
Generates production-optimized static files in `dist/`.

---

## 🌐 Static Deployment Guide

### Deploying to GitHub Pages (Recommended)
This repository includes an automated GitHub Actions deployment workflow in `.github/workflows/deploy.yml`.

1. Push your repository to GitHub (`main` branch).
2. Go to your repository **Settings** → **Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Every push to `main` will build and publish the static website automatically to:
   `https://<username>.github.io/<repo-name>/`

### Deploying to Netlify
1. Connect your repository to Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy!

### Deploying to Vercel
1. Import repository on Vercel dashboard.
2. Framework preset: `Vite`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy!

---

## ✍️ Content Management for Coordinators

No CMS or server-side database is required. To add or update content, edit the corresponding file in `src/data/`:

| Section | Data File | Description |
| :--- | :--- | :--- |
| **Resources** | `src/data/resources.ts` | Add official documentation, books, and tools |
| **Lectures** | `src/data/lectures.ts` | Add YouTube session IDs, instructors, and topics |
| **Notes** | `src/data/notes.ts` | Add original Swift study notes and code blocks |
| **Tracks** | `src/data/tracks.ts` | Update learning roadmaps and module outcomes |
| **Team** | `src/data/team.ts` | Core leadership: Vishwanath Barve & Rahul Wakhale |
| **Events** | `src/data/events.ts` | Schedule real campus workshops (shows empty state when empty) |
| **Projects** | `src/data/projects.ts` | Add student apps, GitHub repositories, and tags |
| **FAQ** | `src/data/faq.ts` | Update answers to common student inquiries |

Refer to [CONTENT_GUIDE.md](file:///Users/oggy/swift-programming-club-iitj/CONTENT_GUIDE.md) for full formatting examples.

---

##  Trademark & Attribution Notice
Swift and the Swift logo are trademarks of Apple Inc. The Swift Coding Club at IIT Jodhpur is an independent student developer community organized in accordance with Apple Swift Coding Club guidelines.
