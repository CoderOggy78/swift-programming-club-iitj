export interface FAQItem {
  question: string
  answer: string
  category: 'General' | 'Hardware & Setup' | 'Participation' | 'Swift Language'
}

export const FAQ_DATA: FAQItem[] = [
  {
    category: 'General',
    question: 'Who can join the Swift Developer Group at IIT Jodhpur?',
    answer: 'Any enrolled student at IIT Jodhpur (B.Tech, B.Des, M.Tech, M.Sc, PhD across any discipline) with a passion for software craft, app design, or systems programming is welcome. Prior coding experience is helpful but not mandatory—our fundamentals track begins with first principles.',
  },
  {
    category: 'Hardware & Setup',
    question: 'Do I need a Mac or Apple hardware to learn Swift and join club activities?',
    answer: 'No! Swift is a modern open-source language that runs natively on macOS, Linux, and Windows. You can write and execute Swift in Visual Studio Code using the official Swift extension, or run it in browser sandboxes. For building and testing native iOS/macOS apps in Xcode, our club organizes shared weekend lab sprints and peer workstations on campus.',
  },
  {
    category: 'Participation',
    question: 'Are there any membership fees or registration dues?',
    answer: 'Never. Swift Developer Group (SDG IITJ) is a 100% student-run, non-profit university community dedicated to open knowledge sharing, peer mentorship, and collaborative engineering.',
  },
  {
    category: 'Participation',
    question: 'How can the club help me prepare for the Apple Swift Student Challenge?',
    answer: 'Each year leading up to WWDC, we host dedicated ideation hack-jams, app playground code reviews, and UI/UX design critiques. Senior mentors who have participated in past editions provide 1-on-1 feedback on storytelling, accessibility, and interactive mechanics.',
  },
  {
    category: 'Swift Language',
    question: 'Why learn Swift over other cross-platform frameworks?',
    answer: 'Swift provides direct access to Apple hardware optimizations, instant 120Hz ProMotion responsiveness, the Apple Neural Engine, and native platform APIs. Beyond Apple platforms, Swift is increasingly used for high-performance server-side web APIs and embedded systems.',
  },
  {
    category: 'Participation',
    question: 'How do I contribute to club projects and tutorials?',
    answer: 'Connect with our club leads on LinkedIn or fill out our Core Team application form to get involved in organizing workshops, mentoring peers, and building collaborative iOS projects.',
  },
]
