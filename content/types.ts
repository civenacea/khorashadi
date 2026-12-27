import type { Locale } from '@/lib/i18n'

export interface NavItem {
  label: string
  path: string
}

export interface CtaLink {
  label: string
  path: string
}

export type ProjectCategoryId =
  | 'residential'
  | 'commercial'
  | 'structural'
  | 'supervision'
  | 'interior'
  | 'urban'

export interface ImageAsset {
  src: string
  alt: string
  caption?: string
  width: number
  height: number
}

export interface ExpertiseItem {
  id: string
  icon: string
  title: string
  short: string
  description: string
  deliverables: string[]
}

export interface Project {
  slug: string
  category: ProjectCategoryId
  title: string
  location: string
  year: string
  role: string
  excerpt: string
  description: string[]
  specs: { label: string; value: string }[]
  cover: ImageAsset
  gallery: ImageAsset[]
}

export interface GalleryPhoto extends ImageAsset {
  id: string
  tag: string
}

export interface ArticleBlock {
  id: string
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface Article {
  slug: string
  categoryId: string
  category: string
  date: string
  readingTime: string
  title: string
  excerpt: string
  cover: ImageAsset
  blocks: ArticleBlock[]
}

export interface ExperienceEntry {
  role: string
  organization: string
  period: string
  location: string
  summary: string
  responsibilities: string[]
  achievements: string[]
}

export interface AchievementGroup {
  id: string
  icon: string
  title: string
  description: string
  placeholder: string
}

export interface Channel {
  key: 'phone' | 'email' | 'whatsapp' | 'website'
  label: string
  value: string
  href: string
  hint: string
}

export interface ProjectDetailLabels {
  back: string
  overview: string
  specs: string
  gallery: string
  location: string
  year: string
  type: string
  role: string
  sampleNote: string
  next: string
  all: string
}

export interface ArticleLabels {
  toc: string
  published: string
  share: string
  related: string
  back: string
  authorLabel: string
  authorBio: string
  sampleNote: string
}

export interface FormField {
  label: string
  placeholder: string
}

export interface PageSeo {
  title: string
  description: string
}

export interface Content {
  locale: Locale

  meta: {
    siteName: string
    home: PageSeo
    about: PageSeo
    expertise: PageSeo
    experience: PageSeo
    projects: PageSeo
    gallery: PageSeo
    achievements: PageSeo
    journal: PageSeo
    contact: PageSeo
    privacy: PageSeo
  }

  profile: {
    name: string
    persianName: string
    latinName: string
    role: string
    roleLatin: string
    brandSub: string
    phone: string
    phoneHref: string
    email: string
    website: string
    websiteHref: string
    whatsapp: string
  }

  common: {
    skipToContent: string
    home: string
    mainNav: string
    openMenu: string
    closeMenu: string
    readMore: string
    viewAll: string
    viewProject: string
    demo: string
    placeholder: string
    scroll: string
    all: string
    backToTop: string
    privacy: string
    copyright: string
    languageSwitch: string
    languageTarget: string
  }

  nav: {
    primary: NavItem[]
    all: NavItem[]
  }

  hero: {
    eyebrow: string
    titleLines: string[]
    accentLine: number
    titleLatin: string
    lead: string
    ctas: { label: string; path: string; variant: 'primary' | 'outline' | 'link' }[]
    portrait: { vertical: string; name: string; role: string; alt: string }
    pillars: string[]
  }

  intro: {
    eyebrow: string
    scrollHint: string
    skip: string
    /** One entry per film frame: hand sketch, CAD, BIM, structure, facade and the finale. */
    frames: {
      name: string
      latin: string
      quote: string
      /** Substring of `quote` emphasised in champagne gold. */
      accent: string
      /** The same line in the other language. */
      quoteAlt: string
      caption: string
    }[]
    identity: {
      eyebrow: string
      name: string
      role: string
      tagline: string
      nameAlt: string
      roleAlt: string
      taglineAlt: string
      emblemAlt: string
    }
    ctas: { label: string; path: string; variant: 'primary' | 'outline' }[]
  }

  marquee: {
    label: string
    items: string[]
  }

  home: {
    about: {
      eyebrow: string
      label: string
      title: string
      paragraphs: string[]
      highlights: { title: string; text: string }[]
      cta: string
      imageAlt: string
    }
    expertise: { eyebrow: string; label: string; title: string; lead: string; cta: string }
    projects: { eyebrow: string; label: string; title: string; lead: string; cta: string; note: string }
    gallery: { eyebrow: string; label: string; title: string; lead: string; cta: string }
    journal: { eyebrow: string; label: string; title: string; lead: string; cta: string }
    contact: { eyebrow: string; label: string; title: string; lead: string; cta: string; availability: string }
  }

  about: {
    page: { eyebrow: string; label: string; title: string; lead: string }
    bio: string[]
    secondaryIntro: { label: string; lang: 'fa' | 'en'; dir: 'rtl' | 'ltr'; text: string }
    focus: {
      label: string
      eyebrow: string
      title: string
      items: { title: string; text: string }[]
    }
    process: {
      label: string
      eyebrow: string
      title: string
      items: { title: string; text: string }[]
    }
    credentials: { title: string; note: string; items: string[] }
    portraitAlt: string
    detailAlt: string
  }

  expertise: {
    page: {
      eyebrow: string
      label: string
      title: string
      lead: string
      intro: string
      deliverablesTitle: string
    }
    items: ExpertiseItem[]
    engagement: {
      eyebrow: string
      label: string
      title: string
      items: { title: string; text: string }[]
    }
  }

  experience: {
    page: {
      eyebrow: string
      label: string
      title: string
      lead: string
      notice: string
      entriesTitle: string
      responsibilities: string
      achievements: string
      extraTitle: string
    }
    entries: ExperienceEntry[]
    extras: string[]
  }

  projects: {
    page: {
      eyebrow: string
      label: string
      title: string
      lead: string
      notice: string
      filterLabel: string
      indexLabel: string
      categories: { id: string; label: string }[]
    }
    items: Project[]
    detail: ProjectDetailLabels
  }

  gallery: {
    page: {
      eyebrow: string
      label: string
      title: string
      lead: string
      note: string
      open: string
      close: string
      prev: string
      next: string
    }
    photos: GalleryPhoto[]
  }

  achievements: {
    page: {
      eyebrow: string
      label: string
      title: string
      lead: string
      notice: string
      statusLabel: string
    }
    groups: AchievementGroup[]
    howto: { title: string; text: string; cta: string; href: string }
  }

  journal: {
    page: { eyebrow: string; label: string; title: string; lead: string; notice: string }
    items: Article[]
    detail: ArticleLabels
  }

  contact: {
    page: { eyebrow: string; label: string; title: string; lead: string }
    channels: Channel[]
    socials: {
      title: string
      note: string
      items: { id: string; label: string; placeholder: string }[]
    }
    form: {
      eyebrow: string
      title: string
      note: string
      fields: { name: FormField; contact: FormField; subject: FormField; message: FormField }
      submit: string
      whatsapp: string
      errors: { name: string; contact: string; subject: string; message: string }
      status: { mail: string; whatsapp: string }
      privacyNote: string
      mailIntro: string
    }
    aside: { title: string; text: string; points: string[] }
  }

  privacy: {
    page: { eyebrow: string; label: string; title: string; lead: string }
    updatedLabel: string
    updated: string
    sections: { title: string; paragraphs: string[] }[]
  }

  footer: {
    statement: string
    pagesTitle: string
    expertiseTitle: string
    contactTitle: string
  }
}
