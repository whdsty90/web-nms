export interface PortfolioItem {
  slug: string
  title: string
  client: string
  category: string
  image: string
  challenge: string
  solution: string
  result: string
  technologies: string[]
  featured: boolean
}

export const portfolioItems: PortfolioItem[] = [
  {
    slug: 'migrasi-cloud-enterprise',
    title: 'Enterprise Cloud Migration',
    client: 'PT Global Teknologi',
    category: 'cloud',
    image: '/images/portfolio-cloud.svg',
    challenge:
      'Expensive on-premise infrastructure that was difficult to scale for handling 10x traffic spikes during peak season.',
    solution:
      'Phased migration to AWS with microservices architecture, auto-scaling groups, and multi-AZ deployment for high availability.',
    result:
      '40% infrastructure cost savings, 99.9% uptime, and automatic scaling capability during peak.',
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CloudWatch'],
    featured: true,
  },
  {
    slug: 'sistem-keamanan-jaringan',
    title: 'Network Security System',
    client: 'Bank Digital Nusantara',
    category: 'cybersecurity',
    image: '/images/portfolio-security.svg',
    challenge:
      'Increasing cyber threats with an average of 500 attack attempts per day and PCI-DSS compliance requirements.',
    solution:
      'Multi-layer security implementation: next-gen firewall, IDS/IPS, SIEM, and security awareness training for 200+ employees.',
    result:
      'Zero breach in 2 years, PCI-DSS compliance achieved, and incident response time reduced by 80%.',
    technologies: ['Fortinet', 'Splunk', 'CrowdStrike', 'Nessus', 'Wireshark'],
    featured: true,
  },
  {
    slug: 'platform-ecommerce-custom',
    title: 'Custom E-Commerce Platform',
    client: 'Retail Mart Indonesia',
    category: 'webdev',
    image: '/images/portfolio-ecommerce.svg',
    challenge:
      'Legacy website with >8 second load time, 70% bounce rate, and not mobile-friendly.',
    solution:
      'Complete redesign with Next.js, headless CMS, image optimization, and progressive web app features.',
    result:
      'Load time <2 seconds, 65% conversion increase, and bounce rate dropped to 25%.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Vercel'],
    featured: true,
  },
  {
    slug: 'setup-infrastruktur-kantor',
    title: 'New Office Infrastructure Setup',
    client: 'PT Maju Bersama',
    category: 'infrastructure',
    image: '/images/portfolio-infrastructure.svg',
    challenge:
      'New 3-story office needed network, server, CCTV, and access control from scratch.',
    solution:
      'Full infrastructure design and implementation: structured cabling, rack server, enterprise WiFi, 32-camera CCTV, and fingerprint access.',
    result:
      'Infrastructure operational in 3 weeks, zero downtime since go-live.',
    technologies: ['Cisco', 'UniFi', 'Hikvision', 'Dell PowerEdge', 'pfSense'],
    featured: false,
  },
  {
    slug: 'managed-server-monitoring',
    title: 'Managed Server & 24/7 Monitoring',
    client: 'Startup Fintech ABC',
    category: 'sysadmin',
    image: '/images/portfolio-sysadmin.svg',
    challenge:
      'Internal team unable to monitor 15+ servers 24/7, frequent nighttime downtime went undetected.',
    solution:
      'Setup Prometheus + Grafana monitoring stack, alerting via PagerDuty, and dedicated on-call team.',
    result:
      'MTTR reduced from 4 hours to 15 minutes, uptime increased from 95% to 99.95%.',
    technologies: ['Prometheus', 'Grafana', 'Ansible', 'PagerDuty', 'Linux'],
    featured: false,
  },
  {
    slug: 'transformasi-digital-manufacturing',
    title: 'Manufacturing Digital Transformation',
    client: 'PT Industri Jaya',
    category: 'consulting',
    image: '/images/portfolio-consulting.svg',
    challenge:
      'Business processes still manual with spreadsheets, data silos between departments, and no real-time visibility.',
    solution:
      '3-year IT roadmap, ERP implementation, IoT integration for production monitoring, and real-time dashboard.',
    result:
      '35% increase in operational efficiency, 60% reduction in human error, and reporting from 3 days to real-time.',
    technologies: ['SAP', 'Power BI', 'IoT Sensors', 'Azure', 'Python'],
    featured: false,
  },
]

export const categories = [
  { value: 'all', label: 'All' },
  { value: 'infrastructure', label: 'Infrastructure' },
  { value: 'sysadmin', label: 'System Admin' },
  { value: 'cybersecurity', label: 'Cybersecurity' },
  { value: 'webdev', label: 'Web Development' },
  { value: 'cloud', label: 'Cloud' },
  { value: 'consulting', label: 'Consulting' },
]

export function getPortfolioBySlug(slug: string): PortfolioItem | undefined {
  return portfolioItems.find((p) => p.slug === slug)
}
