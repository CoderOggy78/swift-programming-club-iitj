import React, { useEffect, useState } from 'react'

export const ReadingProgress: React.FC = () => {
  const [completion, setCompletion] = useState(0)

  useEffect(() => {
    const updateScrollCompletion = () => {
      const currentProgress = window.scrollY
      const scrollHeight = document.body.scrollHeight - window.innerHeight
      if (scrollHeight) {
        setCompletion(
          Number((currentProgress / scrollHeight).toFixed(3)) * 100
        )
      }
    }

    window.addEventListener('scroll', updateScrollCompletion)
    return () => window.removeEventListener('scroll', updateScrollCompletion)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 w-full h-[2.5px] z-50 bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[#F05138] to-[#FF8A35] transition-all duration-75 ease-out shadow-[0_0_8px_rgba(240,81,56,0.6)]"
        style={{ width: `${completion}%` }}
      />
    </div>
  )
}
