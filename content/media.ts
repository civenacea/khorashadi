import type { ImageAsset } from './types'

const STORAGE = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com'

/** Uploaded personal photographs — used as-is, never regenerated or altered. */
export const PHOTO_BASE = {
  profile: {
    src: `${STORAGE}/1P-MzDFXQZV2ZGeaj5OOjphfDHqaLu1ZW.jpg`,
    width: 2000,
    height: 2000,
  },
  downward: {
    src: `${STORAGE}/2P-ZjPoYVfyqY6s61dBhHhkZGD8robkdB.jpg`,
    width: 2000,
    height: 2000,
  },
  studio: {
    src: `${STORAGE}/32226632-MRIHFJ03wZKzeL3cYvSHuB9UVRJI6X.jpg`,
    width: 753,
    height: 1207,
  },
  glasses: {
    src: `${STORAGE}/445302148_29399-KTXSzetcnKxMB6z4lNGHbMAISbw4yG.jpg`,
    width: 753,
    height: 1203,
  },
  arches: {
    src: `${STORAGE}/Ali-DOmRHj8NGZde0hJlzsh0d7kqfCQapE.jpg`,
    width: 1080,
    height: 806,
  },
  facade: {
    src: `${STORAGE}/Ali2-tTwj7ePTnipbW7dlifukqpLnujXB5d.jpg`,
    width: 1080,
    height: 1344,
  },
  team: {
    src: `${STORAGE}/Engineer-Day-Vil4zPoJxMkIubD5XI2HxhFcHsDXzf.jpg`,
    width: 753,
    height: 1207,
  },
  autumn: {
    src: `${STORAGE}/ST-Autumn-S8MdGrEYNGSCGpRcE3ViAZTLkTcx4T.jpg`,
    width: 753,
    height: 1203,
  },
} as const

/** Generated architectural imagery for sections, demo projects and journal covers. */
export const ARCH_BASE = {
  hero: { src: '/images/hero-architecture.webp', width: 1344, height: 756 },
  dusk: { src: '/images/intro-dusk-building.webp', width: 1248, height: 832 },
  villa: { src: '/images/project-residential-villa.webp', width: 1152, height: 864 },
  tower: { src: '/images/project-commercial-tower.webp', width: 864, height: 1152 },
  structure: { src: '/images/project-structural-engineering.webp', width: 1152, height: 864 },
  supervision: { src: '/images/project-construction-supervision.webp', width: 1152, height: 864 },
  interior: { src: '/images/project-interior-architecture.webp', width: 1152, height: 864 },
  urban: { src: '/images/project-urban-development.webp', width: 1344, height: 756 },
  detail: { src: '/images/about-architectural-detail.webp', width: 864, height: 1152 },
  concreteLab: { src: '/images/journal-concrete-quality.webp', width: 1152, height: 864 },
  drawings: { src: '/images/journal-engineering-drawings.webp', width: 1152, height: 864 },
} as const

export function asset(
  base: { src: string; width: number; height: number },
  alt: string,
  caption?: string,
): ImageAsset {
  return { src: base.src, width: base.width, height: base.height, alt, ...(caption ? { caption } : {}) }
}
