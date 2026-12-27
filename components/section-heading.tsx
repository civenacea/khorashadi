import type { Locale } from '@/lib/i18n'
import { eyebrowTracking, headingFont, sameScript } from '@/lib/typography'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  locale: Locale
  eyebrow?: string
  label?: string
  title: string
  lead?: string
  align?: 'start' | 'center'
  className?: string
  titleClassName?: string
  id?: string
}

export function SectionHeading({
  locale,
  eyebrow,
  label,
  title,
  lead,
  align = 'start',
  className,
  titleClassName,
  id,
}: SectionHeadingProps) {
  const showEyebrow = Boolean(eyebrow) && (!label || !sameScript(label, eyebrow!))

  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {(label || eyebrow) && (
        <div className={cn('flex items-center gap-3', align === 'center' && 'justify-center')}>
          <span className="h-px w-10 bg-gold" aria-hidden />
          {label && (
            <span className={cn('font-serif text-[11px] font-medium text-gold', eyebrowTracking(locale))}>{label}</span>
          )}
          {showEyebrow && <span className="text-[13px] text-muted-foreground">{eyebrow}</span>}
        </div>
      )}
      <h2
        id={id}
        className={cn(
          headingFont(locale),
          'mt-5 text-3xl leading-[1.4] text-foreground sm:text-4xl lg:text-[2.75rem]',
          locale === 'en' && 'leading-[1.08] lg:leading-[1.08]',
          titleClassName,
        )}
      >
        {title}
      </h2>
      {lead && <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-[17px] sm:leading-9">{lead}</p>}
    </div>
  )
}
