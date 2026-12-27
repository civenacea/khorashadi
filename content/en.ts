import { ARCH_BASE, PHOTO_BASE, asset } from './media'
import type { Content } from './types'

export const en = {
  locale: 'en',

  meta: {
    siteName: 'Seyed Ali Khorashadizadeh',
    home: {
      title: 'Seyed Ali Khorashadizadeh | Civil Engineer & Senior Architect',
      description:
        'Official website of Seyed Ali Khorashadizadeh, civil engineer, senior architect and construction supervision professional. Expertise, projects, engineering journal and professional contact.',
    },
    about: {
      title: 'About Seyed Ali Khorashadizadeh | Approach & Professional Path',
      description:
        'Discover the professional approach and working process of Seyed Ali Khorashadizadeh, civil engineer and senior architect.',
    },
    expertise: {
      title: 'Expertise & Engineering Services | Seyed Ali Khorashadizadeh',
      description:
        'Civil engineering, architectural design, structural engineering, construction supervision, project management, technical consulting, quality control and engineering documentation.',
    },
    experience: {
      title: 'Professional Experience | Seyed Ali Khorashadizadeh',
      description:
        'A career template for Seyed Ali Khorashadizadeh; roles, responsibilities and achievements will be added once the information is confirmed.',
    },
    projects: {
      title: 'Projects & Selected Work | Seyed Ali Khorashadizadeh',
      description:
        'Demo projects across residential architecture, commercial buildings, structural engineering, construction supervision, interior architecture and urban development.',
    },
    gallery: {
      title: 'Gallery | Seyed Ali Khorashadizadeh',
      description:
        'Portraits and professional photographs of Seyed Ali Khorashadizadeh, civil engineer and senior architect.',
    },
    achievements: {
      title: 'Achievements & Credentials | Seyed Ali Khorashadizadeh',
      description:
        'Certificates, qualifications, distinctions, publications and professional memberships of Seyed Ali Khorashadizadeh.',
    },
    journal: {
      title: 'Engineering Journal | Notes on Civil Engineering & Architecture',
      description:
        'Articles and notes on civil engineering, architecture, structural engineering, construction supervision, building regulations and quality of execution.',
    },
    contact: {
      title: 'Contact | Seyed Ali Khorashadizadeh',
      description:
        'Get in touch with Seyed Ali Khorashadizadeh for professional collaborations and engineering projects: phone, email, WhatsApp and contact form.',
    },
    privacy: {
      title: 'Privacy Policy | Seyed Ali Khorashadizadeh',
      description:
        'Privacy policy of khorashadizadeh.ir; how contact details and user communications are handled.',
    },
  },

  profile: {
    name: 'Seyed Ali Khorashadizadeh',
    persianName: 'مهندس سید علی خراشادی زاده',
    latinName: 'Seyed Ali Khorashadizadeh',
    role: 'Civil Engineer · Senior Architect',
    roleLatin: 'Civil Engineer · Senior Architect',
    brandSub: 'Civil Engineer · Architect',
    phone: '+98 915 864 1510',
    phoneHref: 'tel:+989158641510',
    email: 'contact.civena@gmail.com',
    website: 'khorashadizadeh.ir',
    websiteHref: 'https://khorashadizadeh.ir',
    whatsapp: 'https://wa.me/989158641510',
  },

  common: {
    skipToContent: 'Skip to main content',
    home: 'Home',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    readMore: 'Read article',
    viewAll: 'View all',
    viewProject: 'View project',
    demo: 'Demo content',
    placeholder: 'Placeholder',
    scroll: 'Scroll',
    all: 'All',
    backToTop: 'Back to top',
    privacy: 'Privacy policy',
    copyright: 'All rights reserved by Seyed Ali Khorashadizadeh.',
    languageSwitch: 'Switch language to Persian',
    languageTarget: 'فارسی',
  },

  nav: {
    primary: [
      { label: 'Home', path: '/' },
      { label: 'About', path: '/about' },
      { label: 'Expertise', path: '/expertise' },
      { label: 'Projects', path: '/projects' },
      { label: 'Journal', path: '/journal' },
      { label: 'Contact', path: '/contact' },
    ],
    all: [
      { label: 'Home', path: '/' },
      { label: 'About me', path: '/about' },
      { label: 'Expertise', path: '/expertise' },
      { label: 'Professional record', path: '/experience' },
      { label: 'Projects', path: '/projects' },
      { label: 'Gallery', path: '/gallery' },
      { label: 'Engineering notes', path: '/journal' },
      { label: 'Contact', path: '/contact' },
    ],
  },

  hero: {
    eyebrow: 'CIVIL ENGINEER · SENIOR ARCHITECT · CONSTRUCTION MANAGEMENT',
    titleLines: ['ENGINEERING THE FUTURE.', 'DESIGNING WHAT LASTS.'],
    accentLine: 1,
    titleLatin: 'مهندسی فراتر از ساخت؛ خلق ماندگاری',
    lead: 'Seyed Ali Khorashadizadeh is a civil engineer and senior architect whose work brings together engineering, architecture, construction management and the quality of execution.',
    ctas: [
      { label: 'View projects', path: '/projects', variant: 'primary' },
      { label: 'About me', path: '/about', variant: 'outline' },
      { label: 'Professional contact', path: '/contact', variant: 'link' },
    ],
    portrait: {
      vertical: 'SEYED ALI KHORASHADIZADEH',
      name: 'Seyed Ali Khorashadizadeh',
      role: 'Civil Engineer / Senior Architect',
      alt: 'Black-and-white profile portrait of Seyed Ali Khorashadizadeh, civil engineer and senior architect, in dramatic lighting',
    },
    pillars: ['Civil Engineering', 'Senior Architecture', 'Construction Supervision', 'Project Management'],
  },

  intro: {
    eyebrow: 'A VISUAL NARRATIVE · FROM A THOUGHT TO A LASTING WORK',
    scrollHint: 'Scroll to begin the film',
    skip: 'Skip the intro',
    frames: [
      {
        name: 'Sketch',
        latin: 'SKETCH',
        quote: '“Every lasting building begins with a thought”',
        accent: 'a thought',
        quoteAlt: 'هر بنای ماندگار، از یک اندیشه آغاز می‌شود',
        caption: 'A graphite hand sketch — one line becomes proportion, a cantilever and an architectural idea.',
      },
      {
        name: 'AutoCAD',
        latin: 'AUTOCAD',
        quote: '“Thought becomes architectural lines”',
        accent: 'architectural lines',
        quoteAlt: 'اندیشه، به خطوط معماری تبدیل می‌شود',
        caption: 'Ground floor plan, section A–A and south elevation — precise gold linework, fully dimensioned.',
      },
      {
        name: 'Revit BIM',
        latin: 'REVIT BIM',
        quote: '“Lines come alive and become volume”',
        accent: 'become volume',
        quoteAlt: 'خطوط، جان می‌گیرند و حجم می‌شوند',
        caption: 'A building information model: columns, walls, slabs and openings rise from the same drawing geometry.',
      },
      {
        name: 'Structure',
        latin: 'STRUCTURE',
        quote: '“Structure shapes the identity of the architecture”',
        accent: 'identity of the architecture',
        quoteAlt: 'سازه، هویت معماری را شکل می‌دهد',
        caption: 'Raft, column grid, beams, slabs, stair and shear core — engineering logic at the heart of the design.',
      },
      {
        name: 'Facade',
        latin: 'FACADE',
        quote: '“And finally, a lasting work is born”',
        accent: 'a lasting work',
        quoteAlt: 'و در نهایت، یک اثر ماندگار متولد می‌شود',
        caption: 'Limestone, board-formed concrete, glass and bronze; warm light and landscape complete the envelope.',
      },
      {
        name: 'Finale',
        latin: 'FINALE',
        quote: '“From the first line of design to the final detail of execution”',
        accent: 'the final detail',
        quoteAlt: 'از نخستین خط طراحی تا آخرین جزئیات اجرا',
        caption: 'The finished building at dusk — a story that began with a thought and ends as a lasting work.',
      },
    ],
    identity: {
      eyebrow: 'CIVIL ENGINEERING · ARCHITECTURE',
      name: 'Seyed Ali Khorashadizadeh',
      role: 'Civil Engineer | Senior Architect',
      tagline: 'From the first line of design to the final detail of execution',
      nameAlt: 'مهندس سید علی خراشادی زاده',
      roleAlt: 'مهندس عمران | معمار ارشد',
      taglineAlt: 'از نخستین خط طراحی تا آخرین جزئیات اجرا',
      emblemAlt: 'Portrait emblem of Seyed Ali Khorashadizadeh — black-and-white profile inside a gold arc with SA lettering',
    },
    ctas: [
      { label: 'View projects', path: '/projects', variant: 'primary' },
      { label: 'About me', path: '/about', variant: 'outline' },
    ],
  },

  marquee: {
    label: 'Areas of expertise',
    items: [
      'Civil Engineering',
      'Architectural Design',
      'Structural Engineering',
      'Construction Supervision',
      'Project Management',
      'Technical Consulting',
      'Construction Quality Control',
      'Engineering Documentation',
    ],
  },

  home: {
    about: {
      eyebrow: 'About me',
      label: 'ABOUT',
      title: 'A look at my professional path',
      paragraphs: [
        'Seyed Ali Khorashadizadeh is a civil engineer and senior architect who focuses on the intersection of structural engineering, architectural design and the quality of construction — one integrated view that begins with the first lines of a concept and continues through execution details and handover.',
        'In this view, a building is more than a collection of members and details. It is a place that must stand safely, be built correctly, and keep its value over time.',
      ],
      highlights: [
        { title: 'An integrated view', text: 'Architecture, structure and services coordinated from the first sketch' },
        { title: 'Quality of execution', text: 'Work that follows the drawings, specifications and regulations' },
        { title: 'Clear documentation', text: 'Decisions, changes and approvals that can be traced' },
      ],
      cta: 'More about me',
      imageAlt: 'Seyed Ali Khorashadizadeh in front of a modern building facade',
    },
    expertise: {
      eyebrow: 'Expertise',
      label: 'EXPERTISE',
      title: 'Eight disciplines, one engineering view',
      lead: 'From structural analysis to the day the keys are handed over — every discipline serves a building that is right, safe and lasting.',
      cta: 'Explore expertise',
    },
    projects: {
      eyebrow: 'Projects',
      label: 'SELECTED WORK',
      title: 'Selected projects',
      lead: 'A glimpse of the practice: from a residential villa to structures, supervision and urban space.',
      cta: 'View all projects',
      note: 'The images and details of these projects are demo content and will be replaced once the real project information is supplied.',
    },
    gallery: {
      eyebrow: 'Gallery',
      label: 'PORTRAIT & MOMENTS',
      title: 'Framed',
      lead: 'Portraits and moments from a professional life; real photographs, never replaced by generated imagery.',
      cta: 'View the full gallery',
    },
    journal: {
      eyebrow: 'Engineering Journal',
      label: 'ENGINEERING JOURNAL',
      title: 'Notes and articles',
      lead: 'Writing on civil engineering, architecture, construction supervision and quality of execution.',
      cta: 'View all articles',
    },
    contact: {
      eyebrow: 'Professional collaboration',
      label: 'LET’S TALK',
      title: 'Get in touch for professional collaborations and engineering projects.',
      lead: 'For project discussions, technical consulting or professional collaboration, reach out by phone, email or WhatsApp.',
      cta: 'Start a conversation',
      availability: 'Available via email and WhatsApp',
    },
  },

  about: {
    page: {
      eyebrow: 'About me',
      label: 'ABOUT',
      title: 'A look at my professional path',
      lead: 'Civil engineer and senior architect, focused on bringing structural engineering, architectural design and construction quality together.',
    },
    bio: [
      'Seyed Ali Khorashadizadeh is a civil engineer and senior architect whose path is defined at the meeting point of three fields: structural engineering, architectural design and the quality of construction. In this view, a building is one connected system and no decision in it stands alone; the size of a column shapes the light at a window, and the detail of a single connection changes the fate of a facade.',
      'He begins design at the moment when the need, context and means of a project are clear. To him, good architecture must be right before it is beautiful: legible spaces, a structure that can be trusted, and details that take shape in construction exactly as they were imagined. That is why his involvement usually runs from the first design meetings to the control of the final stages of construction.',
      'Documentation is an inseparable part of his practice. Drawings, minutes and reports are the technical memory of a project — a tool for reducing ambiguity, preventing rework and keeping decisions transparent. In supervision, he pairs compliance with drawings, specifications and regulations with a constructive dialogue with the construction team.',
      'This website is an overview of his expertise, his approach and a selection of projects and notes; a place to get acquainted and begin a professional collaboration.',
    ],
    secondaryIntro: {
      label: 'معرفی فارسی',
      lang: 'fa',
      dir: 'rtl',
      text: 'سید علی خراشادی زاده، مهندس عمران و معمار ارشد است؛ حرفه‌ای که مسیر خود را در نقطه تلاقی مهندسی سازه، طراحی معماری و کیفیت اجرا تعریف کرده است. در این نگاه، ساختمان یک مجموعه به‌هم‌پیوسته است و هر تصمیم آن بر تصمیم دیگر اثر می‌گذارد؛ از نخستین خطوط طراحی مفهومی تا آخرین جزئیات اجرایی.',
    },
    focus: {
      label: 'APPROACH',
      eyebrow: 'Approach',
      title: 'Four principles in practice',
      items: [
        {
          title: 'Right design before beautiful design',
          text: 'Legible space, sound structural logic and buildability are three criteria weighed from the very first step of a design.',
        },
        {
          title: 'Coordination instead of parallel work',
          text: 'Architecture, structure and services give their best when they talk from the start — not when they are reconciled after the design is done.',
        },
        {
          title: 'Quality as a decision',
          text: 'Quality is the sum of small decisions: material choices, construction methods, timing of tests and care in the details.',
        },
        {
          title: 'Transparency and documentation',
          text: 'Every decision, change and approval is recorded so that the project keeps its technical memory.',
        },
      ],
    },
    process: {
      label: 'PROCESS',
      eyebrow: 'Process',
      title: 'From the first meeting to handover',
      items: [
        { title: 'Understanding and briefing', text: 'Conversations with the client, a site visit, and a clear reading of constraints, requirements and the project’s goal.' },
        { title: 'Design and option development', text: 'Developing architectural and structural options, weighing them on cost, time and quality, and choosing the main direction.' },
        { title: 'Technical documentation', text: 'Preparing drawings, specifications and execution details with full coordination between disciplines.' },
        { title: 'Supervision and control', text: 'Periodic visits, compliance checks against drawings and specifications, reviewing tests and site minutes.' },
        { title: 'Handover and feedback', text: 'Final inspection, as-built documentation and a review of the project’s lessons for the next steps.' },
      ],
    },
    credentials: {
      title: 'Verified information',
      note: 'To protect professional credibility, no degree, licence, membership or title is published without verified documents. This section will be completed once the documents are received.',
      items: ['Degree and university', 'Professional licence and qualifications', 'Membership of professional institutions'],
    },
    portraitAlt: 'Black-and-white profile portrait of Seyed Ali Khorashadizadeh looking downward',
    detailAlt: 'Curved concrete staircase detail in natural light',
  },

  expertise: {
    page: {
      eyebrow: 'Expertise',
      label: 'EXPERTISE',
      title: 'Expertise & engineering services',
      lead: 'Eight connected disciplines that carry a building through its lifecycle — from idea to operation.',
      intro:
        'The services here rest on one simple principle: every discipline creates the most value when it is seen in conversation with the others and in relation to the whole project. Below is the scope of each area and its typical outputs.',
      deliverablesTitle: 'Typical deliverables',
    },
    items: [
      {
        id: 'civil-engineering',
        icon: 'compass',
        title: 'Civil Engineering',
        short: 'An engineering view across the whole life of a structure: analysis, design, execution and operation.',
        description:
          'Civil engineering is the backbone of construction, safeguarding stability, safety and durability at every stage. In this field, studies coordination, design review and technical evaluation of execution options are considered together.',
        deliverables: [
          'Technical evaluation of designs and execution options',
          'Coordination of civil engineering disciplines',
          'Review of calculations and construction details',
          'Preparation and review of technical reports',
        ],
      },
      {
        id: 'architectural-design',
        icon: 'drafting-compass',
        title: 'Architectural Design',
        short: 'Turning needs, context and budget into a coherent, legible and lasting space.',
        description:
          'Architectural design begins with understanding needs and continues by responding to context, light, climate and culture. The result is a space that works well and keeps its value over time.',
        deliverables: [
          'Concept design and design development',
          'Architectural drawings and construction details',
          'Coordination of architecture with structure and services',
          'Presentation and construction documents',
        ],
      },
      {
        id: 'structural-engineering',
        icon: 'layers',
        title: 'Structural Engineering',
        short: 'An efficient structural system and a reliable design that does not limit architecture.',
        description:
          'Structure is the hidden skeleton everything rests on. Choosing the right load-bearing system, optimising members and detailing carefully produce a safe, economical building that serves the architectural idea instead of obstructing it.',
        deliverables: [
          'Selection and optimisation of the structural system',
          'Architecture–structure coordination',
          'Review of structural calculations and drawings',
          'Assessment of strengthening solutions',
        ],
      },
      {
        id: 'construction-supervision',
        icon: 'clipboard-check',
        title: 'Construction Supervision',
        short: 'Continuous technical presence so that execution matches drawings, regulations and expectations.',
        description:
          'Supervision is the link between design and the reality of the site. Checking compliance with approved drawings, reviewing materials and workmanship, and recording observations protect the building from costly deviations.',
        deliverables: [
          'Compliance checks against drawings and specifications',
          'Periodic site visits and formal minutes',
          'Quality control of materials and works',
          'Approval of construction stages and handover',
        ],
      },
      {
        id: 'project-management',
        icon: 'workflow',
        title: 'Project Management',
        short: 'Coordinating time, cost, quality and stakeholders on the way to delivering a project.',
        description:
          'Projects begin with drawings but finish through coordination. Realistic planning, progress control and change management make the path to the intended result clear and traceable.',
        deliverables: [
          'Planning and schedule control',
          'Coordination of contractors and consultants',
          'Change and risk management',
          'Progress reports and coordination meetings',
        ],
      },
      {
        id: 'technical-consulting',
        icon: 'lightbulb',
        title: 'Technical Consulting',
        short: 'Informed decisions before investment: from feasibility to the evaluation of options.',
        description:
          'Technical consulting means clarifying the path before a costly step is taken. Feasibility studies, evaluation of design options and document reviews move a client’s decision from guesswork towards analysis.',
        deliverables: [
          'Technical feasibility and option evaluation',
          'Review of project technical documents',
          'Guidance on materials and construction methods',
          'Technical evaluation of contractor proposals',
        ],
      },
      {
        id: 'quality-control',
        icon: 'shield-check',
        title: 'Construction Quality Control',
        short: 'Quality is the sum of the right tests and decisions at the right time.',
        description:
          'Quality control is not a final inspection; it is a continuous process that starts with approving materials and continues with testing and recording results. Every non-conformity is found and resolved before it is covered up.',
        deliverables: [
          'Developing a quality control plan',
          'Inspection and approval of materials and concrete',
          'Following up tests and approving results',
          'Recording and closing non-conformities',
        ],
      },
      {
        id: 'engineering-documentation',
        icon: 'file-text',
        title: 'Engineering Documentation',
        short: 'Accurate records are a project’s technical memory and the key to less rework.',
        description:
          'Every project is a series of decisions. Current drawings, minutes and reports — if organised and dated — will guide everyone involved during operation and future changes.',
        deliverables: [
          'As-built drawings',
          'Minutes and progress reports',
          'Revision control and change management',
          'Technical archive and document management',
        ],
      },
    ],
    engagement: {
      eyebrow: 'Engagement',
      label: 'ENGAGEMENT',
      title: 'Three ways to start working together',
      items: [
        {
          title: 'Technical consulting',
          text: 'A design review, an evaluation of options or solving one specific problem; short and focused.',
        },
        {
          title: 'Project collaboration',
          text: 'As architect, structural engineer or technical coordinator from concept to handover.',
        },
        {
          title: 'Ongoing supervision',
          text: 'Periodic or resident quality and compliance control on site.',
        },
      ],
    },
  },

  experience: {
    page: {
      eyebrow: 'Experience',
      label: 'CAREER',
      title: 'Professional path',
      lead: 'A ready-made career template; roles, responsibilities and achievements will be added once real information is confirmed.',
      notice:
        'This page is prepared as a placeholder so that no unverified career history is published. Text inside [ ] will be replaced when real information is supplied.',
      entriesTitle: 'Professional experience',
      responsibilities: 'Key responsibilities',
      achievements: 'Technical achievements',
      extraTitle: 'On-site and technical office activities',
    },
    entries: [
      {
        role: '[Job title — e.g. supervising engineer / architect]',
        organization: '[Organisation or client]',
        period: '[Start year] — [End year]',
        location: '[City / Country]',
        summary: 'A short description of the role and its scope; to be completed with real information.',
        responsibilities: [
          '[Key responsibility 1 — e.g. preparing and reviewing construction drawings]',
          '[Key responsibility 2 — e.g. coordinating disciplines and technical meetings]',
          '[Key responsibility 3 — e.g. site supervision and stage approvals]',
        ],
        achievements: ['[Technical achievement or measurable result]'],
      },
      {
        role: '[Job title — e.g. project manager / technical coordinator]',
        organization: '[Organisation or client]',
        period: '[Start year] — [End year]',
        location: '[City / Country]',
        summary: 'A short description of the role and its scope; to be completed with real information.',
        responsibilities: [
          '[Key responsibility 1 — e.g. planning and progress control]',
          '[Key responsibility 2 — e.g. managing contractors and suppliers]',
          '[Key responsibility 3 — e.g. reporting to the client]',
        ],
        achievements: ['[Technical achievement or measurable result]'],
      },
      {
        role: '[Job title — e.g. structural engineer / technical consultant]',
        organization: '[Organisation or client]',
        period: '[Start year] — [End year]',
        location: '[City / Country]',
        summary: 'A short description of the role and its scope; to be completed with real information.',
        responsibilities: [
          '[Key responsibility 1 — e.g. structural design and review]',
          '[Key responsibility 2 — e.g. evaluating execution options]',
          '[Key responsibility 3 — e.g. preparing technical reports]',
        ],
        achievements: ['[Technical achievement or measurable result]'],
      },
    ],
    extras: [
      'Concrete and materials quality control',
      'Review of construction drawings',
      'Coordination with contractors and suppliers',
      'Progress reports and meeting minutes',
      'Compliance with codes and regulations',
      'Document and revision management',
    ],
  },

  projects: {
    page: {
      eyebrow: 'Projects',
      label: 'SELECTED WORK',
      title: 'Projects & selected work',
      lead: 'Demo samples across six categories; this page and the project detail pages are ready to be replaced with real work.',
      notice:
        'The projects here are demo content. Titles, images, location, year and technical specifications will be replaced when the real project information is supplied.',
      filterLabel: 'Filter by category',
      indexLabel: 'Project index',
      categories: [
        { id: 'all', label: 'All' },
        { id: 'residential', label: 'Residential Architecture' },
        { id: 'commercial', label: 'Commercial Buildings' },
        { id: 'structural', label: 'Structural Engineering' },
        { id: 'supervision', label: 'Construction Supervision' },
        { id: 'interior', label: 'Interior Architecture' },
        { id: 'urban', label: 'Urban Development' },
      ],
    },
    detail: {
      back: 'Back to projects',
      overview: 'Overview',
      specs: 'Technical specifications',
      gallery: 'Project images',
      location: 'Location',
      year: 'Year',
      type: 'Project type',
      role: 'Professional role',
      sampleNote: 'This page is a demo sample; real project information will replace it once confirmed.',
      next: 'Next project',
      all: 'All projects',
    },
    items: [
      {
        slug: 'residential-villa-demo',
        category: 'residential',
        title: 'Residential villa with a central courtyard',
        location: '[Project location]',
        year: '[Year]',
        role: 'Architectural design and construction supervision',
        excerpt: 'A quiet volume of stone and glass; a central courtyard, natural light, and a continuous link between inside and outside.',
        description: [
          'This is a demo project, prepared to show the structure of a project page. In this sample, the plan is organised around a central courtyard that brings daylight and natural ventilation into the heart of the home and softens the boundary between private and public space.',
          'Travertine, full-height glazing and bronze frames build a calm palette of colour and texture that ages gracefully. The text, images and specifications will be replaced with real project information.',
        ],
        specs: [
          { label: 'Plot area', value: '[m²]' },
          { label: 'Gross floor area', value: '[m²]' },
          { label: 'Structural system', value: '[Concrete / Steel]' },
          { label: 'Project status', value: '[Completed / Under construction]' },
        ],
        cover: asset(ARCH_BASE.villa, 'Modern residential villa in travertine and glass at dusk'),
        gallery: [
          asset(ARCH_BASE.interior, 'Living space with a travertine wall and bronze details'),
          asset(ARCH_BASE.detail, 'Curved concrete staircase detail in natural light'),
        ],
      },
      {
        slug: 'commercial-tower-demo',
        category: 'commercial',
        title: 'Office & commercial tower',
        location: '[Project location]',
        year: '[Year]',
        role: 'Architectural design and structural coordination',
        excerpt: 'A facade of geometric order; a structural grid and bronze skin that come alive in the evening light.',
        description: [
          'Demo sample: a tower with a glazed facade and bronze frames, where the regular rhythm of bays answers both structural logic and the building’s visual identity.',
          'The scope shown here is the coordination of architecture and structure from concept to facade details; it will be replaced once real project information is confirmed.',
        ],
        specs: [
          { label: 'Storeys', value: '[Number]' },
          { label: 'Total floor area', value: '[m²]' },
          { label: 'Facade', value: '[Glass and bronze frames]' },
          { label: 'Role', value: '[Design and technical coordination]' },
        ],
        cover: asset(ARCH_BASE.tower, 'Modern office and commercial tower with a glass facade and bronze mullions'),
        gallery: [
          asset(ARCH_BASE.hero, 'Concrete cantilever structure in dusk light'),
          asset(ARCH_BASE.structure, 'Coffered concrete ceiling in an interior space'),
        ],
      },
      {
        slug: 'structural-engineering-demo',
        category: 'structural',
        title: 'Structural design and construction details',
        location: '[Project location]',
        year: '[Year]',
        role: 'Structural engineering',
        excerpt: 'An efficient structural system that is coordinated with the architecture and buildable on site.',
        description: [
          'Demo sample: this project focuses on selecting the structural system and preparing construction details so that the load-bearing logic aligns with the shape and organisation of the architectural space.',
          'The output of this discipline is a set of drawings, calculations and details tied to site meetings and execution control, so that what was designed is what gets built.',
        ],
        specs: [
          { label: 'Structural system', value: '[Concrete / Steel / Composite]' },
          { label: 'Structure type', value: '[Moment frame / Shear wall / …]' },
          { label: 'Typical span', value: '[m]' },
          { label: 'Output', value: 'Construction drawings and details' },
        ],
        cover: asset(ARCH_BASE.structure, 'Exposed concrete structure with a coffered slab in natural light'),
        gallery: [
          asset(ARCH_BASE.detail, 'Curved concrete staircase in natural light'),
          asset(ARCH_BASE.hero, 'Concrete cantilever structure in dusk light'),
        ],
      },
      {
        slug: 'construction-supervision-demo',
        category: 'supervision',
        title: 'Structure construction supervision',
        location: '[Project location]',
        year: '[Year]',
        role: 'Senior / resident supervising engineer',
        excerpt: 'A continuous technical presence on site to keep execution aligned with drawings, specifications and regulations.',
        description: [
          'Demo sample: supervision is a connected set of quality control, compliance and recording. From inspecting structural elements before they are covered up to reviewing concrete and material test results, everything is recorded in minutes and periodic reports.',
          'The supervisor’s role is to work alongside the construction team — not to stand in its way, but to accompany it towards the quality that is expected.',
        ],
        specs: [
          { label: 'Project type', value: '[Concrete / steel building]' },
          { label: 'Supervision stage', value: '[From foundations to finishes]' },
          { label: 'Attendance', value: '[Periodic / resident]' },
          { label: 'Records', value: 'Minutes and quality reports' },
        ],
        cover: asset(ARCH_BASE.supervision, 'Construction site with a tower crane at dawn'),
        gallery: [
          asset(ARCH_BASE.structure, 'Concrete building frame under construction'),
          asset(ARCH_BASE.villa, 'Building facade after completion'),
        ],
      },
      {
        slug: 'interior-architecture-demo',
        category: 'interior',
        title: 'Interior architecture and execution details',
        location: '[Project location]',
        year: '[Year]',
        role: 'Interior design and execution coordination',
        excerpt: 'A calm space of warm stone, texture and bronze; natural light and precise details.',
        description: [
          'Demo sample: in interior design, attention to the proportions of materials, colour temperature and the path of light creates a space where calm and function are visible at once.',
          'Execution details — from stone joints to light positions and levels — are drawn so that designer and contractor share one image of the final result.',
        ],
        specs: [
          { label: 'Floor area', value: '[m²]' },
          { label: 'Main materials', value: '[Travertine / Bronze / Timber]' },
          { label: 'Lighting', value: '[Natural and artificial]' },
          { label: 'Output', value: 'Interior drawings and execution details' },
        ],
        cover: asset(ARCH_BASE.interior, 'Minimal living space with a travertine wall and bronze details'),
        gallery: [
          asset(ARCH_BASE.detail, 'Curved concrete staircase in natural light'),
          asset(ARCH_BASE.villa, 'Open space and full-height glazing of a modern villa'),
        ],
      },
      {
        slug: 'urban-development-demo',
        category: 'urban',
        title: 'Urban design and site planning',
        location: '[Project location]',
        year: '[Year]',
        role: 'Architecture and urban planning coordination',
        excerpt: 'A system of blocks, streets and open space that makes the urban experience legible and walkable.',
        description: [
          'Demo sample: urban and site design works at a scale beyond a single building. In this sample, the hierarchy of streets, pedestrian access, facade proportions and green space are seen as one system.',
          'The aim is a place where people understand where they are, and where buildings give life to public space instead of closing it off.',
        ],
        specs: [
          { label: 'Project scale', value: '[Area / precinct]' },
          { label: 'Main use', value: '[Residential / Mixed-use]' },
          { label: 'Key elements', value: '[Streets, blocks, green space]' },
          { label: 'Output', value: 'Master plan and design guidelines' },
        ],
        cover: asset(ARCH_BASE.urban, 'Aerial view of a planned urban district at dusk'),
        gallery: [
          asset(ARCH_BASE.hero, 'Concrete cantilever structure in dusk light'),
          asset(ARCH_BASE.supervision, 'Construction site at dawn'),
        ],
      },
    ],
  },

  gallery: {
    page: {
      eyebrow: 'Gallery',
      label: 'GALLERY',
      title: 'Framed',
      lead: 'Portraits and professional moments; real photographs used across the site without altering the face.',
      note: 'This gallery uses only the real photographs provided; no replacement or reconstructed face imagery has been created.',
      open: 'Open image',
      close: 'Close',
      prev: 'Previous image',
      next: 'Next image',
    },
    photos: [
      {
        id: 'portrait-profile',
        tag: 'Portrait',
        ...asset(
          PHOTO_BASE.profile,
          'Black-and-white profile portrait of Seyed Ali Khorashadizadeh, civil engineer and senior architect, in dramatic lighting',
          'Portrait — light and silence',
        ),
      },
      {
        id: 'portrait-downward',
        tag: 'Portrait',
        ...asset(
          PHOTO_BASE.downward,
          'Black-and-white profile portrait of Seyed Ali Khorashadizadeh looking downward',
          'Looking down',
        ),
      },
      {
        id: 'portrait-studio',
        tag: 'Portrait',
        ...asset(
          PHOTO_BASE.studio,
          'Close-up portrait of Seyed Ali Khorashadizadeh in warm studio light',
          'Studio close-up',
        ),
      },
      {
        id: 'portrait-glasses',
        tag: 'Moment',
        ...asset(
          PHOTO_BASE.glasses,
          'Selfie of Seyed Ali Khorashadizadeh wearing glasses against hexagonal lattice shadows',
          'Geometric shadows',
        ),
      },
      {
        id: 'portrait-arches',
        tag: 'Architecture',
        ...asset(
          PHOTO_BASE.arches,
          'Seyed Ali Khorashadizadeh among the brick vaults of a historic building',
          'Among brick vaults',
        ),
      },
      {
        id: 'portrait-facade',
        tag: 'Architecture',
        ...asset(
          PHOTO_BASE.facade,
          'Portrait of Seyed Ali Khorashadizadeh against a modern building facade',
          'Modern frame',
        ),
      },
      {
        id: 'team-engineer-day',
        tag: 'Professional',
        ...asset(
          PHOTO_BASE.team,
          'Group photograph of engineers on Engineer’s Day in the office',
          'Engineer’s Day',
        ),
      },
      {
        id: 'portrait-autumn',
        tag: 'Moment',
        ...asset(
          PHOTO_BASE.autumn,
          'Seyed Ali Khorashadizadeh wearing sunglasses among autumn leaves',
          'Autumn',
        ),
      },
    ],
  },

  achievements: {
    page: {
      eyebrow: 'Credentials',
      label: 'CREDENTIALS',
      title: 'Achievements & professional credibility',
      lead: 'A home for verified certificates, qualifications, distinctions and professional memberships.',
      notice: 'Until verified documents are received, no certificate or title is displayed on this page.',
      statusLabel: 'Placeholder',
    },
    groups: [
      {
        id: 'certifications',
        icon: 'badge-check',
        title: 'Certificates & qualifications',
        description: 'Professional licence, design and supervision qualifications, specialist certificates.',
        placeholder: 'Verified documents will be added to this card once the image or registration number is received.',
      },
      {
        id: 'awards',
        icon: 'award',
        title: 'Distinctions & awards',
        description: 'Professional awards, commendations and competition results.',
        placeholder: 'Award title, year and issuing body will be added to this card once verified.',
      },
      {
        id: 'technical',
        icon: 'trending-up',
        title: 'Technical achievements',
        description: 'Measurable results, optimisations and execution methods from projects.',
        placeholder: 'The technical description and measurable result will be added to this card once verified.',
      },
      {
        id: 'publications',
        icon: 'book-open',
        title: 'Publications & papers',
        description: 'Published technical articles, research and specialist notes.',
        placeholder: 'Article title, publication and link will be added to this card once verified.',
      },
      {
        id: 'memberships',
        icon: 'users',
        title: 'Professional memberships',
        description: 'Membership of the engineering organisation and specialist associations.',
        placeholder: 'Institution name and membership number will be added to this card once verified.',
      },
      {
        id: 'training',
        icon: 'graduation-cap',
        title: 'Courses & specialist training',
        description: 'Training courses, workshops and continuing education certificates.',
        placeholder: 'Course title, provider and year will be added to this card once verified.',
      },
    ],
    howto: {
      title: 'How this section gets completed',
      text: 'Send an image or the reference number of each document by email or WhatsApp; after review, the matching card on this page will replace its placeholder status.',
      cta: 'Send documents',
      href: 'https://wa.me/989158641510',
    },
  },

  journal: {
    page: {
      eyebrow: 'Engineering Journal',
      label: 'ENGINEERING JOURNAL',
      title: 'Notes & engineering articles',
      lead: 'Essays on civil engineering, architecture, structures, construction supervision and quality.',
      notice: 'The current articles are demo samples that show the journal structure and will be replaced by original articles.',
    },
    detail: {
      toc: 'Contents',
      published: 'Published',
      share: 'Share this article',
      related: 'Related articles',
      back: 'Back to journal',
      authorLabel: 'Author',
      authorBio: 'Civil engineer and senior architect, focused on construction quality, supervision and architecture–structure coordination.',
      sampleNote: 'This article is a demo sample and will be replaced once the original articles are published.',
    },
    items: [
      {
        slug: 'concrete-pouring-supervision-checklist',
        categoryId: 'supervision',
        category: 'Construction Supervision',
        date: '2026-11-18',
        readingTime: '6 min read',
        title: 'Supervising concrete pours: a checklist for structural quality',
        excerpt:
          'The quality of a concrete structure is decided before the concrete hardens — what a site supervisor checks before, during and after a pour.',
        cover: asset(
          ARCH_BASE.concreteLab,
          'Concrete test cylinders in a quality control laboratory',
        ),
        blocks: [
          {
            id: 'b1',
            heading: 'Why a pour is a moment of decision',
            paragraphs: [
              'Fresh concrete is a living material: its setting time, workability and temperature in the first hours shape final strength and durability. Many structural defects that appear years later began in those same hours — from segregation in a column to cracking caused by inadequate curing in a slab.',
              'That is why supervising a pour cannot be reduced to a few hours on site. It is a process that starts with checking drawings and continues through curing and testing the samples.',
            ],
          },
          {
            id: 'b2',
            heading: 'Before the pour starts',
            paragraphs: ['Before the first mixer truck arrives, several points must be clear and approved:'],
            bullets: [
              'Reinforcement matching the structural drawings: bar size, number, spacing and cover',
              'Stability of formwork, lateral bracing and sealing of joints',
              'Fresh concrete checks: workability (slump), water–cement ratio and temperature',
              'Coordination of the pump, the crew and access routes for a continuous pour',
              'The curing plan and the forecast weather conditions',
            ],
          },
          {
            id: 'b3',
            heading: 'During execution',
            paragraphs: [
              'The rate and sequence of the pour should prevent cold joints. The drop height into formwork stays limited so aggregates do not segregate, and compaction with the vibrator is done systematically without touching the reinforcement directly.',
              'Samples for strength testing are taken on site according to the procedure. If any change in materials or conditions is observed, work stops and the matter is recorded in the minutes.',
            ],
          },
          {
            id: 'b4',
            heading: 'After the pour: curing',
            paragraphs: [
              'Concrete behaves differently in different weather; keeping the right moisture and temperature in the first days directly improves strength and durability. Formwork is stripped only after the concrete reaches the required strength.',
              'Daily records, the start and finish times of the pour, quantities used and test results are part of quality documentation that will matter during operation and future repairs.',
            ],
            bullets: [
              'Monitoring concrete temperature and surface moisture',
              'Timing formwork removal by strength',
              'Recording test results and sampling',
            ],
          },
        ],
      },
      {
        slug: 'from-concept-to-execution-drawings',
        categoryId: 'architecture',
        category: 'Architecture',
        date: '2026-10-29',
        readingTime: '7 min read',
        title: 'From concept to construction drawings: the path of an architectural project',
        excerpt:
          'How an architectural idea becomes a coherent set of drawings and details — and why coordination between disciplines is decisive along the way.',
        cover: asset(
          ARCH_BASE.drawings,
          'Engineering drawings and drafting tools on a work table',
        ),
        blocks: [
          {
            id: 'b1',
            heading: 'An idea is only a starting point',
            paragraphs: [
              'A concept gives a general picture of massing, spatial organisation and the building’s relationship with its context. At this stage the questions are simple: who will live or work here? Where does light enter? How does the building sit on the ground?',
              'But a good idea alone does not build a building; it must be tested against structural, services, regulatory and budgetary constraints and translated into precise language.',
            ],
          },
          {
            id: 'b2',
            heading: 'Design development and coordination',
            paragraphs: [
              'At the development stage, architecture and structure are no longer parallel tracks. Column positions, structural spans and service routes all affect the quality of space and are settled in joint meetings.',
              'Every decision is weighed against cost, time, buildability and maintenance so that the chosen design keeps its quality during construction.',
            ],
          },
          {
            id: 'b3',
            heading: 'Documentation: from the general to the specific',
            paragraphs: ['Construction drawings are the contract between designer and builder. Every detail should be drawn so that it does not depend on personal interpretation:'],
            bullets: [
              'Architectural drawings: plans, elevations and sections',
              'Structural drawings and connection details',
              'Material specifications and construction methods',
              'Schedules and quantities for estimating',
            ],
          },
          {
            id: 'b4',
            heading: 'Construction is design continued',
            paragraphs: [
              'On site, construction decisions continue the design. The designer’s presence during construction and quick answers to the contractor’s questions keep execution from drifting away from the original idea and shape the final quality of the building.',
            ],
          },
        ],
      },
      {
        slug: 'engineering-documentation-reduces-rework',
        categoryId: 'management',
        category: 'Engineering Management',
        date: '2026-09-12',
        readingTime: '5 min read',
        title: 'Engineering documentation and less rework on projects',
        excerpt:
          'Minutes, reports and current drawings are a project’s technical memory; how documentation supports clear decisions and prevents rework.',
        cover: asset(
          ARCH_BASE.structure,
          'Exposed concrete structure in dramatic lighting',
        ),
        blocks: [
          {
            id: 'b1',
            heading: 'Where does rework begin?',
            paragraphs: [
              'Much rework is not the result of calculation errors but of incomplete information, outdated drawing revisions or decisions that were never recorded. When the question “when and by whom was this change approved?” has no answer on site, work stops or gets repeated.',
            ],
          },
          {
            id: 'b2',
            heading: 'Documents as the project’s technical memory',
            paragraphs: [
              'Every project is a series of decisions. Current drawings, minutes, progress reports and correspondence between client, consultant and contractor form the project’s technical memory — if they are kept organised and dated.',
            ],
            bullets: [
              'Version and revision control of drawings',
              'Recording design changes and approvals',
              'Approved minutes for every meeting',
              'Periodic progress and quality reports',
            ],
          },
          {
            id: 'b3',
            heading: 'A few simple practices that make a difference',
            paragraphs: [
              'Documentation does not need complicated tools; it is a discipline repeated by everyone on the team. Writing minutes promptly, using consistent file names and filing correspondence in order takes little effort but prevents expensive repetition.',
              'At the end of a project, up-to-date records — including as-built drawings — make operation and maintenance simpler and raise the value of the asset.',
            ],
          },
          {
            id: 'b4',
            heading: 'Documentation as a professional culture',
            paragraphs: [
              'In the end, orderly documentation is a professional choice: respect for the time, cost and effort of everyone involved in a project.',
            ],
          },
        ],
      },
      {
        slug: 'national-building-regulations-supervisor-duty',
        categoryId: 'regulations',
        category: 'Regulations',
        date: '2026-08-20',
        readingTime: '5 min read',
        title: 'National building regulations and the duty of the supervising engineer',
        excerpt:
          'A supervising engineer’s role is not limited to the drawings; the legal and professional duty to keep construction aligned with regulations.',
        cover: asset(
          ARCH_BASE.supervision,
          'Construction site with a tower crane at dawn',
        ),
        blocks: [
          {
            id: 'b1',
            heading: 'The supervisor as guarantor of correct execution',
            paragraphs: [
              'National building regulations set the framework for the safety, health, stability and quality of buildings. Within that framework, the supervising engineer oversees compliance of construction with the approved drawings and regulations, and must record any deviation in official reports and minutes.',
            ],
          },
          {
            id: 'b2',
            heading: 'The scope of supervisory duties',
            paragraphs: ['The supervisor’s duties cover a range of technical controls repeated at different stages of construction:'],
            bullets: [
              'Reviewing approved drawings before work starts',
              'Inspecting stages from foundations to finishes',
              'Controlling materials and technical test results',
              'Reporting non-conformities and following up their correction',
              'Preparing official reports and minutes',
            ],
          },
          {
            id: 'b3',
            heading: 'Beyond legal obligation',
            paragraphs: [
              'The supervisor’s responsibility goes beyond signing minutes. Transparency in recording observations, independence of technical judgement and the courage to declare non-conformities strengthen public trust in buildings and in the engineering profession.',
              'In projects where the supervisor is involved from the start of design and construction, that responsibility becomes a constructive collaboration — with higher quality and lower costs as its result.',
            ],
          },
        ],
      },
    ],
  },

  contact: {
    page: {
      eyebrow: 'Contact',
      label: 'CONTACT',
      title: 'Professional contact',
      lead: 'Get in touch for professional collaborations and engineering projects.',
    },
    channels: [
      {
        key: 'phone',
        label: 'Phone',
        value: '+98 915 864 1510',
        href: 'tel:+989158641510',
        hint: 'Direct call',
      },
      {
        key: 'email',
        label: 'Email',
        value: 'contact.civena@gmail.com',
        href: 'mailto:contact.civena@gmail.com',
        hint: 'Send an email',
      },
      {
        key: 'whatsapp',
        label: 'WhatsApp',
        value: 'Chat on WhatsApp',
        href: 'https://wa.me/989158641510',
        hint: 'Quick message',
      },
      {
        key: 'website',
        label: 'Website',
        value: 'khorashadizadeh.ir',
        href: 'https://khorashadizadeh.ir',
        hint: 'Official website',
      },
    ],
    socials: {
      title: 'Professional networks',
      note: 'No social links are created until the real profile addresses are provided.',
      items: [
        { id: 'linkedin', label: 'LinkedIn', placeholder: 'LinkedIn profile address — placeholder' },
        { id: 'instagram', label: 'Instagram', placeholder: 'Instagram profile address — placeholder' },
      ],
    },
    form: {
      eyebrow: 'Contact form',
      title: 'Write your message',
      note: 'When you press “Send message”, your text is prepared in your device’s email app so you can send it with one confirmation. If you prefer a faster reply, use the WhatsApp option.',
      fields: {
        name: { label: 'Full name', placeholder: 'e.g. John Smith' },
        contact: { label: 'Email or phone number', placeholder: 'So I can reply' },
        subject: { label: 'Subject', placeholder: 'e.g. Design consultation for a residential project' },
        message: { label: 'Message', placeholder: 'Tell me a little about your project, need or question…' },
      },
      submit: 'Send message',
      whatsapp: 'Send via WhatsApp',
      errors: {
        name: 'Please enter your name.',
        contact: 'Please enter a valid email or phone number.',
        subject: 'Please write a subject.',
        message: 'Please write a fuller message.',
      },
      status: {
        mail: 'Your email app has opened; confirm the message there to send it. If nothing opened, press “Send message” once more.',
        whatsapp: 'WhatsApp opened in a new window with your message ready to send.',
      },
      privacyNote: 'Your details are used only to reply to this message.',
      mailIntro: 'Message from the website',
    },
    aside: {
      title: 'Starting the conversation',
      text: 'For design, supervision, technical consulting or long-term collaboration, you can send a short description of the project and any existing documents to begin the conversation with a clearer picture.',
      points: [
        'Project type and current stage',
        'The scope of services you need',
        'Your preferred timeframe and available documents',
      ],
    },
  },

  privacy: {
    page: {
      eyebrow: 'Privacy',
      label: 'PRIVACY',
      title: 'Privacy policy',
      lead: 'This page explains how the information you share through this website is used and protected.',
    },
    updatedLabel: 'Last updated',
    updated: '2026-12-01',
    sections: [
      {
        title: 'Information we receive',
        paragraphs: [
          'This website has no registration form or user account. If you contact us by email, WhatsApp or the contact form, we receive the information you choose to send — such as your name, contact details and message.',
        ],
      },
      {
        title: 'How the information is used',
        paragraphs: [
          'The information you send is used only to answer and follow up that same message or request, and is not shared with third parties unless it is necessary to fulfil your request or required by law.',
        ],
      },
      {
        title: 'Contact form',
        paragraphs: [
          'The contact form does not store your message on a server; when you submit it, the text is prepared in your device’s email app and is only sent once you confirm. The WhatsApp option also sends the message from your own WhatsApp account.',
        ],
      },
      {
        title: 'Cookies and analytics',
        paragraphs: [
          'This website does not use advertising or profiling cookies. Aggregate traffic may be measured with a cookie-free analytics service (Vercel Analytics) that produces anonymous, aggregated data.',
        ],
      },
      {
        title: 'Retention and security',
        paragraphs: [
          'Email and WhatsApp correspondence is kept only as long as needed to follow up a request. However, no method of transmission or storage on the internet is completely secure.',
        ],
      },
      {
        title: 'Your rights',
        paragraphs: [
          'You can contact us by email or WhatsApp to ask what information we hold about you, or to request its correction or deletion.',
        ],
      },
      {
        title: 'Changes to this policy',
        paragraphs: [
          'This policy may be updated; the date of the latest revision appears at the top of the page.',
        ],
      },
      {
        title: 'Contact',
        paragraphs: [
          'For any question about privacy, reach out at contact.civena@gmail.com or +98 915 864 1510.',
        ],
      },
    ],
  },

  footer: {
    statement: 'Engineering beyond construction; creating what lasts.',
    pagesTitle: 'Pages',
    expertiseTitle: 'Expertise',
    contactTitle: 'Contact',
  },
} satisfies Content
