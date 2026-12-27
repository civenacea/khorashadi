import Image from 'next/image'
import Link from 'next/link'
import { BRAND } from '@/lib/site'
import { cn } from '@/lib/utils'

interface LogoProps {
  href: string
  name: string
  sub: string
  className?: string
  priority?: boolean
}

export function Logo({ href, name, sub, className, priority }: LogoProps) {
  return (
    <Link href={href} className={cn('group inline-flex items-center gap-3', className)}>
      <Image
        src={BRAND.mark}
        alt=""
        width={88}
        height={88}
        priority={priority}
        className="size-12 shrink-0 rounded-full transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span className="whitespace-nowrap text-[13.5px] font-semibold tracking-tight text-foreground sm:text-[15px]">
          {name}
        </span>
        <span className="mt-2 hidden font-serif text-[10px] uppercase tracking-[0.26em] text-muted-foreground sm:block">
          {sub}
        </span>
      </span>
    </Link>
  )
}
