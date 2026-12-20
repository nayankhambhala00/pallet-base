import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'ink' | 'zest' | 'tangerine' | 'glass'

const variants: Record<Variant, { base: string; fill: string; chip: string }> = {
  ink: { base: 'bg-ink text-paper', fill: 'bg-ink-soft', chip: 'bg-zest text-ink' },
  zest: { base: 'bg-zest text-ink hover:text-paper', fill: 'bg-ink', chip: 'bg-ink text-zest' },
  tangerine: { base: 'bg-tangerine text-ink hover:text-paper', fill: 'bg-ink', chip: 'bg-paper text-ink' },
  glass: { base: 'glass text-ink', fill: 'bg-paper', chip: 'bg-ink text-paper' },
}

type CommonProps = {
  children: ReactNode
  variant?: Variant
  className?: string
  size?: 'md' | 'sm'
}

type AnchorProps = CommonProps & { href: string; type?: never; onClick?: () => void }
type ButtonProps = CommonProps & { href?: never; type?: 'button' | 'submit'; onClick?: () => void }

export function PillButton(props: AnchorProps | ButtonProps) {
  const { children, variant = 'ink', className, size = 'md' } = props
  const v = variants[variant]
  const classes = cn(
    'group relative inline-flex shrink-0 items-center gap-3 overflow-hidden rounded-full font-semibold',
    'transition-[scale,color] duration-300 ease-out hover:scale-[1.03] active:scale-[0.98]',
    size === 'md' ? 'py-2 pl-6 pr-2 text-sm md:text-base' : 'py-1.5 pl-4 pr-1.5 text-sm',
    v.base,
    className,
  )

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-0 origin-left scale-x-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-x-100',
          v.fill,
        )}
      />
      <span className="relative whitespace-nowrap">{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          'relative grid place-items-center overflow-hidden rounded-full',
          size === 'md' ? 'size-9 md:size-10' : 'size-8',
          v.chip,
        )}
      >
        <ArrowUpRight className="size-4 transition-transform duration-300 ease-out group-hover:-translate-y-6 group-hover:translate-x-6" />
        <ArrowUpRight className="absolute size-4 -translate-x-6 translate-y-6 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </>
  )

  if (props.href !== undefined) {
    return (
      <a href={props.href} onClick={props.onClick} className={classes}>
        {inner}
      </a>
    )
  }
  return (
    <button type={props.type ?? 'button'} onClick={props.onClick} className={classes}>
      {inner}
    </button>
  )
}
