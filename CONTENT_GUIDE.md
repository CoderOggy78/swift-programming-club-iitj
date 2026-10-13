# Swift Coding Club — IIT Jodhpur
## Content Management & Coordinator Guide

Welcome! This website is **100% static**, requiring **no database, no backend, and no administrative passwords**. All information is stored in clean, structured TypeScript files in `src/data/`.

Any club coordinator can add or update content in minutes using any text editor or GitHub web editor.

---

### 1. How to Add a Resource
File: `src/data/resources.ts`

Add an object to the `RESOURCES_DATA` array:
```typescript
{
  id: 'res-my-new-resource',
  title: 'Resource Title',
  description: 'Clear description of what this guide offers...',
  category: 'SwiftUI', // Choose from RESOURCE_CATEGORIES
  difficulty: 'Beginner', // 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels'
  type: 'Tutorial', // 'Documentation' | 'Tutorial' | 'Guide' | 'Book' | 'Interactive Tool' | 'Open Source'
  source: 'Apple Developer',
  url: 'https://developer.apple.com/...',
  featured: false,
}
```

---

### 2. How to Add or Update an Event
File: `src/data/events.ts`

Add an entry to the `EVENTS_DATA` array:
```typescript
{
  id: 'evt-unique-slug',
  title: 'Workshop Title',
  date: 'Saturday, November 14, 2026',
  rawDate: '2026-11-14', // Used for chronological sorting
  time: '4:00 PM – 6:00 PM IST',
  venue: 'CSE Seminar Hall, IIT Jodhpur',
  description: 'Brief overview of session agenda...',
  category: 'Workshops', // Choose from EVENT_CATEGORIES
  status: 'upcoming', // 'upcoming' | 'past'
  registrationOpen: true,
  registrationUrl: 'https://forms.gle/...', // Optional
  speakerOrLead: 'Guest Speaker or Lead Name',
  capacity: '50 Seats',
}
```

---

### 3. How to Add a Team Member
File: `src/data/team.ts`

Add an entry to the `TEAM_DATA` array:
```typescript
{
  id: 'team-member-name',
  name: 'First Last',
  role: 'Core Coordinator',
  section: 'Technical Team', // 'Club Lead' | 'Co-Leads' | 'Technical Team' | 'Design and Creative Team' | 'Events and Community Team' | 'Mentors'
  department: 'Computer Science & Engineering',
  year: 'B.Tech 2nd Year',
  bio: 'One-line bio about your passion...',
  skills: ['Swift', 'SwiftUI', 'Git'],
  githubUrl: 'https://github.com/username',
  linkedinUrl: 'https://linkedin.com/in/username',
}
```

---

### 4. How to Add a Study Note
File: `src/data/notes.ts`

Add an entry to the `NOTES_DATA` array:
```typescript
{
  id: 'note-unique-slug',
  slug: 'swift-unique-topic',
  title: 'Title of the Note',
  topic: 'SwiftUI',
  level: 'Beginner',
  readTime: '5 min read',
  description: 'Short summary...',
  format: 'Markdown',
  lastUpdated: 'Fall 2026',
  summary: 'Core takeaway of this guide.',
  sections: [
    {
      id: 'section-heading-id',
      title: 'Section Heading',
      content: 'Detailed explanation...',
      codeSnippet: {
        language: 'swift',
        code: `let example = "Hello World"`
      }
    }
  ]
}
```

---

### 5. How to Add a Lecture / Workshop Video
File: `src/data/lectures.ts`

Add an entry to the `LECTURES_DATA` array:
```typescript
{
  id: 'lec-unique-id',
  title: 'Session Title',
  topic: 'Workshops',
  duration: '45 mins',
  instructor: 'Lead Name',
  date: 'October 2026',
  description: 'Session overview...',
  youtubeId: 'VIDEO_ID_HERE', // From youtube.com/watch?v=VIDEO_ID_HERE
  isUpcoming: false,
}
```

---

### 6. How to Update Social Links & Campus Contact
File: `src/data/navigation.ts`

Update the `CLUB_INFO` object:
```typescript
export const CLUB_INFO = {
  name: 'Swift Coding Club',
  institution: 'Indian Institute of Technology Jodhpur',
  campus: 'NH 62, Nagaur Road, Karwar, Jodhpur, Rajasthan 342030, India',
  email: 'swiftclub@iitj.ac.in',
  github: 'https://github.com/swift-coding-club-iitj',
  ...
}
```

---

### Deploying Changes
Whenever code or data is pushed to the `main` branch, your static hosting (GitHub Pages / Vercel / Netlify) automatically rebuilds the site in seconds with `npm run build`.
