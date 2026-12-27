'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import type { Project } from '@/content/types'
import type { Locale } from '@/lib/i18n'
import { EASE_OUT } from '@/lib/typography'
import { cn } from '@/lib/utils'
import { ProjectCard } from './project-card'

interface ProjectGridProps {
  locale: Locale
  projects: Project[]
  categories: { id: string; label: string }[]
  filterLabel: string
  viewLabel: string
}

const SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-6', 'lg:col-span-6']

export function ProjectGrid({ locale, projects, categories, filterLabel, viewLabel }: ProjectGridProps) {
  const [active, setActive] = useState('all')
  const reduce = useReducedMotion()

  const filtered = useMemo(
    () => (active === 'all' ? projects : projects.filter((project) => project.category === active)),
    [active, projects],
  )

  const labelFor = (id: string) => categories.find((category) => category.id === id)?.label ?? id

  return (
    <div>
      <div role="group" aria-label={filterLabel} className="flex flex-wrap items-center gap-2.5">
        {categories.map((category) => {
          const selected = active === category.id
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActive(category.id)}
              aria-pressed={selected}
              className={cn(
                'border px-4 py-2 text-[13px] transition-colors duration-300',
                selected
                  ? 'border-gold bg-gold font-semibold text-primary-foreground'
                  : 'border-border text-muted-foreground hover:border-gold/60 hover:text-foreground',
              )}
            >
              {category.label}
            </button>
          )
        })}
      </div>

      <motion.div layout className="mt-10 grid gap-5 lg:grid-cols-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((project, index) => (
            <motion.div
              key={project.slug}
              layout
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className={cn('h-[380px] sm:h-[460px]', SPANS[index % SPANS.length])}
            >
              <ProjectCard
                locale={locale}
                project={project}
                categoryLabel={labelFor(project.category)}
                viewLabel={viewLabel}
                className="h-full"
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
