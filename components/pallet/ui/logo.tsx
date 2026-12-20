import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn('size-8', className)}>
      <rect width="32" height="32" rx="10" className="fill-ink" />
      <circle cx="11" cy="12" r="3.6" className="fill-zest" />
      <circle cx="21" cy="11" r="3" className="fill-tangerine" />
      <circle cx="12.5" cy="21.5" r="2.6" className="fill-blush" />
      <circle cx="21.5" cy="21" r="2.2" className="fill-paper" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 text-lg font-bold tracking-tight text-ink', className)}>
      <LogoMark />
      Pallet Base
    </span>
  )
}
