export interface PortfolioItem {
  slug: string
  title: string
  client: string
  category: string
  challenge: string
  solution: string
  result: string
  technologies: string[]
  featured: boolean
}

export const portfolioItems: PortfolioItem[] = [
  {
    slug: 'migrasi-cloud-enterprise',
    title: 'Migrasi Cloud Enterprise',
    client: 'PT Global Teknologi',
    category: 'cloud',
    challenge:
      'Infrastruktur on-premise yang mahal dan sulit di-scale untuk menangani lonjakan traffic 10x saat peak season.',
    solution:
      'Migrasi bertahap ke AWS dengan arsitektur microservices, auto-scaling group, dan multi-AZ deployment untuk high availability.',
    result:
      'Penghematan biaya infrastruktur 40%, uptime 99.9%, dan kemampuan scale otomatis saat peak.',
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CloudWatch'],
    featured: true,
  },
  {
    slug: 'sistem-keamanan-jaringan',
    title: 'Sistem Keamanan Jaringan',
    client: 'Bank Digital Nusantara',
    category: 'cybersecurity',
    challenge:
      'Meningkatnya ancaman siber dengan rata-rata 500 percobaan serangan per hari dan kebutuhan compliance PCI-DSS.',
    solution:
      'Implementasi multi-layer security: next-gen firewall, IDS/IPS, SIEM, dan security awareness training untuk 200+ karyawan.',
    result:
      'Zero breach dalam 2 tahun, compliance PCI-DSS tercapai, dan response time insiden turun 80%.',
    technologies: ['Fortinet', 'Splunk', 'CrowdStrike', 'Nessus', 'Wireshark'],
    featured: true,
  },
  {
    slug: 'platform-ecommerce-custom',
    title: 'Platform E-Commerce Custom',
    client: 'Retail Mart Indonesia',
    category: 'webdev',
    challenge:
      'Website lama dengan load time >8 detik, bounce rate 70%, dan tidak mobile-friendly.',
    solution:
      'Redesign total dengan Next.js, headless CMS, optimasi gambar, dan progressive web app features.',
    result:
      'Load time <2 detik, peningkatan konversi 65%, dan bounce rate turun ke 25%.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Vercel'],
    featured: true,
  },
  {
    slug: 'setup-infrastruktur-kantor',
    title: 'Setup Infrastruktur Kantor Baru',
    client: 'PT Maju Bersama',
    category: 'infrastructure',
    challenge:
      'Kantor baru 3 lantai membutuhkan jaringan, server, CCTV, dan access control dari nol.',
    solution:
      'Desain dan implementasi full infrastructure: structured cabling, rack server, WiFi enterprise, CCTV 32 kamera, dan fingerprint access.',
    result:
      'Infrastruktur siap operasi dalam 3 minggu, zero downtime sejak go-live.',
    technologies: ['Cisco', 'UniFi', 'Hikvision', 'Dell PowerEdge', 'pfSense'],
    featured: false,
  },
  {
    slug: 'managed-server-monitoring',
    title: 'Managed Server & Monitoring 24/7',
    client: 'Startup Fintech ABC',
    category: 'sysadmin',
    challenge:
      'Tim internal tidak mampu monitoring 15+ server 24/7, sering terjadi downtime malam hari tanpa deteksi.',
    solution:
      'Setup Prometheus + Grafana monitoring stack, alerting via PagerDuty, dan dedicated on-call team.',
    result:
      'MTTR turun dari 4 jam ke 15 menit, uptime naik dari 95% ke 99.95%.',
    technologies: ['Prometheus', 'Grafana', 'Ansible', 'PagerDuty', 'Linux'],
    featured: false,
  },
  {
    slug: 'transformasi-digital-manufacturing',
    title: 'Transformasi Digital Manufacturing',
    client: 'PT Industri Jaya',
    category: 'consulting',
    challenge:
      'Proses bisnis masih manual dengan spreadsheet, data silo antar departemen, dan tidak ada visibility real-time.',
    solution:
      'IT roadmap 3 tahun, implementasi ERP, integrasi IoT untuk production monitoring, dan dashboard real-time.',
    result:
      'Efisiensi operasional naik 35%, pengurangan human error 60%, dan reporting dari 3 hari menjadi real-time.',
    technologies: ['SAP', 'Power BI', 'IoT Sensors', 'Azure', 'Python'],
    featured: false,
  },
]

export const categories = [
  { value: 'all', label: 'Semua' },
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
