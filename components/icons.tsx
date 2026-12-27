import {
  Award,
  BadgeCheck,
  BookOpen,
  ClipboardCheck,
  Compass,
  DraftingCompass,
  FileText,
  Globe,
  GraduationCap,
  Layers,
  Lightbulb,
  Link2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  TrendingUp,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  compass: Compass,
  'drafting-compass': DraftingCompass,
  layers: Layers,
  'clipboard-check': ClipboardCheck,
  workflow: Workflow,
  lightbulb: Lightbulb,
  'shield-check': ShieldCheck,
  'file-text': FileText,
  'badge-check': BadgeCheck,
  award: Award,
  'trending-up': TrendingUp,
  'book-open': BookOpen,
  users: Users,
  'graduation-cap': GraduationCap,
  phone: Phone,
  mail: Mail,
  'message-circle': MessageCircle,
  globe: Globe,
  link: Link2,
}

export function Icon({ name, className }: { name: string; className?: string }) {
  const Component = ICONS[name] ?? Compass
  return <Component className={className} aria-hidden="true" />
}
