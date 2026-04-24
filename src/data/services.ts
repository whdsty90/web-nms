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
  image: string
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
    image: '/images/service-infrastructure.svg',
    shortDescription: 'Network setup, server, CCTV, and enterprise IT infrastructure.',
    description:
      'Reliable IT infrastructure planning, implementation, and maintenance services. From network setup, server configuration, CCTV installation, to data center management.',
    features: [
      'Network Design & Implementation',
      'Server Setup & Configuration',
      'CCTV & Access Control',
      'Data Center Management',
      'Cabling & Wiring',
      'Hardware Procurement',
    ],
    process: [
      { step: 1, title: 'Assessment', description: 'Analyze existing IT infrastructure needs and targets.' },
      { step: 2, title: 'Planning', description: 'Architecture design and appropriate technology selection.' },
      { step: 3, title: 'Implementation', description: 'Installation and configuration according to the approved plan.' },
      { step: 4, title: 'Testing', description: 'Comprehensive testing to ensure everything functions optimally.' },
      { step: 5, title: 'Maintenance', description: 'Ongoing support and maintenance.' },
    ],
  },
  {
    slug: 'system-admin',
    title: 'System Admin',
    icon: Monitor,
    image: '/images/service-sysadmin.svg',
    shortDescription: 'Server management, monitoring, maintenance, and system optimization.',
    description:
      'Professional system administration services to keep your servers and systems running optimally 24/7. Proactive monitoring, patching, backup, and performance tuning.',
    features: [
      'Server Monitoring 24/7',
      'Patch Management',
      'Backup & Recovery',
      'Performance Tuning',
      'User & Access Management',
      'System Documentation',
    ],
    process: [
      { step: 1, title: 'Audit', description: 'Review current system configuration and performance.' },
      { step: 2, title: 'Optimization', description: 'Tuning and configuration improvements for optimal performance.' },
      { step: 3, title: 'Monitoring Setup', description: 'Implement monitoring and alerting system.' },
      { step: 4, title: 'Maintenance', description: 'Scheduled routine maintenance and patch management.' },
    ],
  },
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    icon: ShieldCheck,
    image: '/images/service-cybersecurity.svg',
    shortDescription: 'Security audit, firewall, penetration testing, and data protection.',
    description:
      'Comprehensive cybersecurity services to protect your business digital assets. Vulnerability assessment, penetration testing, firewall management, and incident response.',
    features: [
      'Vulnerability Assessment',
      'Penetration Testing',
      'Firewall Management',
      'Incident Response',
      'Security Awareness Training',
      'Compliance Audit (ISO 27001)',
    ],
    process: [
      { step: 1, title: 'Assessment', description: 'Identify vulnerabilities and security risks.' },
      { step: 2, title: 'Strategy', description: 'Develop an appropriate security strategy.' },
      { step: 3, title: 'Implementation', description: 'Apply security solutions and hardening.' },
      { step: 4, title: 'Monitoring', description: 'Real-time threat monitoring.' },
      { step: 5, title: 'Response', description: 'Incident handling and continuous improvement.' },
    ],
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    icon: Code,
    image: '/images/service-webdev.svg',
    shortDescription: 'Website development, web applications, and custom information systems.',
    description:
      'Modern website and web application development services using the latest technology. From company profiles to complex information systems with engaging UI/UX.',
    features: [
      'Company Profile Website',
      'E-Commerce Platform',
      'Custom Web Application',
      'Content Management System',
      'API Development',
      'UI/UX Design',
    ],
    process: [
      { step: 1, title: 'Discovery', description: 'Requirements analysis and target user research.' },
      { step: 2, title: 'Design', description: 'Wireframe, mockup, and UI/UX prototype.' },
      { step: 3, title: 'Development', description: 'Coding with modern technologies and best practices.' },
      { step: 4, title: 'Testing', description: 'QA testing, performance testing, and security audit.' },
      { step: 5, title: 'Launch', description: 'Deployment, training, and post-launch support.' },
    ],
  },
  {
    slug: 'cloud-administration',
    title: 'Cloud Administration',
    icon: Cloud,
    image: '/images/service-cloud.svg',
    shortDescription: 'Cloud migration, AWS/GCP/Azure management, and DevOps.',
    description:
      'Cloud management and migration services for AWS, Google Cloud Platform, and Microsoft Azure. Cost optimization, auto-scaling, and DevOps pipeline.',
    features: [
      'Cloud Migration',
      'Multi-Cloud Management',
      'Cost Optimization',
      'Auto-Scaling Setup',
      'CI/CD Pipeline',
      'Container Orchestration (Kubernetes)',
    ],
    process: [
      { step: 1, title: 'Assessment', description: 'Workload evaluation and readiness assessment.' },
      { step: 2, title: 'Architecture', description: 'Optimal cloud architecture design.' },
      { step: 3, title: 'Migration', description: 'Phased migration with minimized downtime.' },
      { step: 4, title: 'Optimization', description: 'Performance tuning and cost optimization.' },
    ],
  },
  {
    slug: 'it-consulting',
    title: 'IT Consulting',
    icon: Headphones,
    image: '/images/service-consulting.svg',
    shortDescription: 'IT strategy consulting, digital transformation, and planning.',
    description:
      'Strategic consulting services for your business digital transformation. IT roadmap, technology stack selection, and digital transformation planning.',
    features: [
      'IT Strategy & Roadmap',
      'Digital Transformation',
      'Technology Stack Selection',
      'IT Budget Planning',
      'Vendor Management',
      'IT Governance',
    ],
    process: [
      { step: 1, title: 'Discovery', description: 'Deep understanding of your business and IT challenges.' },
      { step: 2, title: 'Analysis', description: 'Gap analysis between current state and target.' },
      { step: 3, title: 'Recommendation', description: 'Develop recommendations and roadmap.' },
      { step: 4, title: 'Implementation Support', description: 'Guidance throughout implementation.' },
    ],
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}
