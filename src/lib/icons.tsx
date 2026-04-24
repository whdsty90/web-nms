import {
  Server,
  Monitor,
  ShieldCheck,
  Code,
  Cloud,
  Headphones,
  Settings,
  Globe,
  Lock,
  Database,
  Cpu,
  BarChart,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Server,
  Monitor,
  ShieldCheck,
  Code,
  Cloud,
  Headphones,
  Settings,
  Globe,
  Lock,
  Database,
  Cpu,
  BarChart,
}

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Server
}
