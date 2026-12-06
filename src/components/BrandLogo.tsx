import React from 'react'

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  alt?: string
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
  lg: 'w-10 h-10',
}

/**
 * Approved Swift Developer Group bird mark.
 * Uses transparent monochrome PNGs preserving exact original proportions.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  className = '',
  alt = 'Swift Developer Group — IIT Jodhpur',
}) => {
  const sizeClass = SIZE_CLASSES[size]

  return (
    <span className={`inline-flex items-center justify-center shrink-0 select-none ${sizeClass} ${className}`}>
      <img
        src="./sdg-logo-black.png"
        alt={alt}
        className="w-full h-full object-contain dark:hidden"
        draggable={false}
      />
      <img
        src="./sdg-logo-white.png"
        alt={alt}
        className="w-full h-full object-contain hidden dark:block"
        draggable={false}
      />
    </span>
  )
}
