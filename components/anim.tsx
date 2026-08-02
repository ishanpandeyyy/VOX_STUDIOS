"use client"

import type { PropsWithChildren, ReactNode } from "react"

// Animation wrapper components - simplified for compatibility
export function Stagger({ children, className = "" }: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={className}>
      {children}
    </div>
  )
}

export function FadeIn({
  children,
  delay = 0,
  className = "",
}: PropsWithChildren<{ delay?: number; className?: string }>) {
  return (
    <div className={className}>
      {children}
    </div>
  )
}

export function Rise({
  children,
  delay = 0,
  className = "",
}: PropsWithChildren<{ delay?: number; className?: string }>) {
  return (
    <div className={className}>
      {children}
    </div>
  )
}

export function HoverLift({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      {children}
    </div>
  )
}
