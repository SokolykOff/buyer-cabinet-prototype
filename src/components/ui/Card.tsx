import type { ReactNode } from 'react'

interface Props { children: ReactNode; className?: string; id?: string; labelledBy?: string }

export function Card({ children, className = '', id, labelledBy }: Props) {
  return <section id={id} aria-labelledby={labelledBy} className={`rounded-lg border border-line bg-white ${className}`}>{children}</section>
}
