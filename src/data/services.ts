import { Server, Monitor, ShieldCheck, Code, Cloud, Headphones } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface ServiceProcess {
  step: number
  title: string
  description: string
}

export interface Service {
  slug: string
  title: string
  icon: LucideIcon
  shortDescription: string
  description: string
  features: string[]
  process: ServiceProcess[]
}

export const services: Service[] = [
  {
    slug: 'it-infrastructure',
    title: 'IT Infrastructure',
    icon: Server,
    shortDescription: 'Setup jaringan, server, CCTV, dan infrastruktur IT enterprise.',
    description:
      'Layanan perencanaan, implementasi, dan pemeliharaan infrastruktur IT yang andal. Mulai dari setup jaringan, konfigurasi server, instalasi CCTV, hingga data center management.',
    features: [
      'Network Design & Implementation',
      'Server Setup & Configuration',
      'CCTV & Access Control',
      'Data Center Management',
      'Cabling & Wiring',
      'Hardware Procurement',
    ],
    process: [
      { step: 1, title: 'Assessment', description: 'Analisis kebutuhan infrastruktur IT existing dan target.' },
      { step: 2, title: 'Planning', description: 'Perancangan arsitektur dan pemilihan teknologi yang tepat.' },
      { step: 3, title: 'Implementation', description: 'Instalasi dan konfigurasi sesuai rencana yang disetujui.' },
      { step: 4, title: 'Testing', description: 'Pengujian menyeluruh untuk memastikan semua berfungsi optimal.' },
      { step: 5, title: 'Maintenance', description: 'Dukungan dan pemeliharaan berkelanjutan.' },
    ],
  },
  {
    slug: 'system-admin',
    title: 'System Admin',
    icon: Monitor,
    shortDescription: 'Manajemen server, monitoring, maintenance, dan optimasi sistem.',
    description:
      'Layanan administrasi sistem profesional untuk menjaga server dan sistem Anda berjalan optimal 24/7. Monitoring proaktif, patching, backup, dan performance tuning.',
    features: [
      'Server Monitoring 24/7',
      'Patch Management',
      'Backup & Recovery',
      'Performance Tuning',
      'User & Access Management',
      'System Documentation',
    ],
    process: [
      { step: 1, title: 'Audit', description: 'Review konfigurasi dan performa sistem saat ini.' },
      { step: 2, title: 'Optimization', description: 'Tuning dan perbaikan konfigurasi untuk performa optimal.' },
      { step: 3, title: 'Monitoring Setup', description: 'Implementasi monitoring dan alerting system.' },
      { step: 4, title: 'Maintenance', description: 'Jadwal maintenance rutin dan patch management.' },
    ],
  },
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    icon: ShieldCheck,
    shortDescription: 'Audit keamanan, firewall, penetration testing, dan proteksi data.',
    description:
      'Layanan keamanan siber komprehensif untuk melindungi aset digital bisnis Anda. Vulnerability assessment, penetration testing, firewall management, dan incident response.',
    features: [
      'Vulnerability Assessment',
      'Penetration Testing',
      'Firewall Management',
      'Incident Response',
      'Security Awareness Training',
      'Compliance Audit (ISO 27001)',
    ],
    process: [
      { step: 1, title: 'Assessment', description: 'Identifikasi kerentanan dan risiko keamanan.' },
      { step: 2, title: 'Strategy', description: 'Penyusunan strategi keamanan yang sesuai.' },
      { step: 3, title: 'Implementation', description: 'Penerapan solusi keamanan dan hardening.' },
      { step: 4, title: 'Monitoring', description: 'Pemantauan ancaman secara real-time.' },
      { step: 5, title: 'Response', description: 'Penanganan insiden dan continuous improvement.' },
    ],
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    icon: Code,
    shortDescription: 'Pembuatan website, aplikasi web, dan sistem informasi custom.',
    description:
      'Layanan pengembangan website dan aplikasi web modern menggunakan teknologi terkini. Dari company profile hingga sistem informasi kompleks dengan UI/UX yang menarik.',
    features: [
      'Company Profile Website',
      'E-Commerce Platform',
      'Custom Web Application',
      'Content Management System',
      'API Development',
      'UI/UX Design',
    ],
    process: [
      { step: 1, title: 'Discovery', description: 'Analisis kebutuhan dan riset target pengguna.' },
      { step: 2, title: 'Design', description: 'Wireframe, mockup, dan prototype UI/UX.' },
      { step: 3, title: 'Development', description: 'Coding dengan teknologi modern dan best practices.' },
      { step: 4, title: 'Testing', description: 'QA testing, performance testing, dan security audit.' },
      { step: 5, title: 'Launch', description: 'Deployment, training, dan dukungan pasca-launch.' },
    ],
  },
  {
    slug: 'cloud-administration',
    title: 'Cloud Administration',
    icon: Cloud,
    shortDescription: 'Migrasi cloud, manajemen AWS/GCP/Azure, dan DevOps.',
    description:
      'Layanan manajemen dan migrasi cloud untuk AWS, Google Cloud Platform, dan Microsoft Azure. Optimasi biaya, scaling otomatis, dan DevOps pipeline.',
    features: [
      'Cloud Migration',
      'Multi-Cloud Management',
      'Cost Optimization',
      'Auto-Scaling Setup',
      'CI/CD Pipeline',
      'Container Orchestration (Kubernetes)',
    ],
    process: [
      { step: 1, title: 'Assessment', description: 'Evaluasi workload dan readiness assessment.' },
      { step: 2, title: 'Architecture', description: 'Desain arsitektur cloud yang optimal.' },
      { step: 3, title: 'Migration', description: 'Migrasi bertahap dengan minimalisir downtime.' },
      { step: 4, title: 'Optimization', description: 'Tuning performa dan optimasi biaya.' },
    ],
  },
  {
    slug: 'it-consulting',
    title: 'IT Consulting',
    icon: Headphones,
    shortDescription: 'Konsultasi strategi IT, transformasi digital, dan perencanaan.',
    description:
      'Layanan konsultasi strategis untuk transformasi digital bisnis Anda. IT roadmap, technology stack selection, dan digital transformation planning.',
    features: [
      'IT Strategy & Roadmap',
      'Digital Transformation',
      'Technology Stack Selection',
      'IT Budget Planning',
      'Vendor Management',
      'IT Governance',
    ],
    process: [
      { step: 1, title: 'Discovery', description: 'Pemahaman mendalam tentang bisnis dan tantangan IT.' },
      { step: 2, title: 'Analysis', description: 'Analisis gap antara kondisi saat ini dan target.' },
      { step: 3, title: 'Recommendation', description: 'Penyusunan rekomendasi dan roadmap.' },
      { step: 4, title: 'Implementation Support', description: 'Pendampingan selama implementasi.' },
    ],
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}
