'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ParallaxImageProps {
  src: string
  alt: string
  sizes: string
  className?: string
  imageClassName?: string
  /** Vertical travel in percent of the frame; the image is pre-scaled to cover it. */
  strength?: number
  priority?: boolean
  children?: ReactNode
}

/**
 * Full-bleed image whose focal point drifts against the scroll.
 * Transform only, so it stays on the compositor; disabled for reduced motion.
 */
export function ParallaxImage({
  src,
  alt,
  sizes,
  className,
  imageClassName,
  strength = 7,
  priority = false,
  children,
}: ParallaxImageProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])

  return (
    <div ref={frameRef} className={cn('relative overflow-hidden', className)}>
      <motion.div style={reduce ? undefined : { y }} className="absolute inset-0 scale-[1.2]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn('object-cover object-center', imageClassName)}
        />
      </motion.div>
      {children}
    </div>
  )
}
