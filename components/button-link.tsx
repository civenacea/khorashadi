import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'outline' | 'link'

const VARIANTS: Record<Variant, string> = {
  primary: 'h-12 bg-primary px-7 text-primary-foreground hover:bg-primary/85',
  outline: 'h-12 border border-border px-7 text-foreground hover:border-gold/70 hover:text-gold',
  link: 'h-auto px-0 text-gold hover:text-ivory',
}

interface ButtonLinkProps {
  href: string
  children: ReactNode
  variant?: Variant
  className?: string
  arrow?: boolean
}

export function ButtonLink({ href, children, variant = 'primary', className, arrow = true }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center justify-center gap-2.5 text-sm font-semibold transition-colors duration-300',
        VARIANTS[variant],
        className,
      )}
    >
      <span>{children}</span>
      {arrow && <ArrowRight className="btn-arrow size-4 shrink-0" aria-hidden />}
    </Link>
  )
}
