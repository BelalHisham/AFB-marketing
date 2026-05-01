"use client"

import Image from "next/image"

interface LogoProps {
  className?: string
  showTagline?: boolean
}

export function Logo({ className = "", showTagline = false }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Image
        src="/logo.png"
        alt="AFB Marketing"
        width={140}
        height={60}
        className="h-12.5 w-auto dark:brightness-0 dark:invert"
        priority
      />
      {showTagline && (
        <span className="hidden sm:block text-xs text-muted-foreground">
          Dental Marketing Specialists
        </span>
      )}
    </div>
  )
}

// Icon-only version for small spaces (uses the actual logo but smaller)
export function LogoIcon({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt="AFB Marketing"
      width={48}
      height={48}
      className={`dark:brightness-0 dark:invert ${className}`}
    />
  )
}
