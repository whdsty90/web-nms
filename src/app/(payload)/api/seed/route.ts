import { getPayload } from 'payload'
import config from '@payload-config'
import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const SEED_KEY = process.env.PAYLOAD_SEED_KEY || 'nms-seed-2024'

// Helper: convert plain text to Payload Lexical rich text format
function textToLexical(text: string) {
  return {
    root: {
      type: 'root',
      children: text
        .split('\n\n')
        .map((para) => para.trim())
        .filter(Boolean)
        .map((para) => ({
          type: 'paragraph',
          children: [{ type: 'text', text: para, version: 1 }],
          direction: 'ltr' as const,
          format: '' as const,
          indent: 0,
          version: 1,
        })),
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      version: 1,
    },
  }
}

const categoryMap: Record<string, string> = {
  Cybersecurity: 'cybersecurity',
  Cloud: 'cloud',
  'Web Development': 'webdev',
  'System Admin': 'consulting',
  Infrastructure: 'infrastructure',
  'IT Consulting': 'consulting',
  'Tips & Tutorial': 'tips',
}

const iconNameMap: Record<string, string> = {
  'it-infrastructure': 'Server',
  'system-admin': 'Monitor',
  cybersecurity: 'ShieldCheck',
  'web-development': 'Code',
  'cloud-administration': 'Cloud',
  'it-consulting': 'Headphones',
}

const servicesData = [
  {
    slug: 'it-infrastructure',
    title: 'IT Infrastructure',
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

const blogData = [
  {
    slug: '5-langkah-mengamankan-infrastruktur-it',
    title: '5 Steps to Secure Your Company IT Infrastructure',
    excerpt: 'Learn the essential steps to protect your company IT infrastructure from increasingly sophisticated cyber threats.',
    content: 'IT infrastructure security is a crucial foundation for every business in the digital era.\n\nRegular Security Audits: Conduct security audits at least every 6 months. Identify vulnerabilities before they are exploited by malicious actors.\n\nImplement Firewall & IDS/IPS: Ensure your network is protected by a next-generation firewall and intrusion detection/prevention systems that are always updated.\n\nPatch Management: Regularly update all software and operating systems. Many cyber attacks exploit vulnerabilities that already have patches available.\n\nBackup Strategy 3-2-1: Implement the 3-2-1 backup strategy: 3 copies of data, 2 different media types, 1 offsite.\n\nSecurity Awareness Training: Employees are the first line of defense. Provide training on phishing, social engineering, and security best practices.',
    category: 'Cybersecurity',
    tags: ['security', 'infrastructure', 'best-practice'],
    author: 'NMS Team',
    authorRole: 'Cybersecurity Division',
    readTime: 27,
    publishedAt: '2026-04-15T00:00:00.000Z',
    featured: true,
  },
  {
    slug: 'panduan-migrasi-cloud',
    title: 'Cloud Migration Guide: AWS vs GCP vs Azure',
    excerpt: 'A complete comparison of the three largest cloud providers to help you choose the right platform.',
    content: 'Choosing the right cloud provider is a strategic decision. Let\'s compare the three major players.\n\nAWS (Amazon Web Services): Most complete ecosystem, market leader, large community. Best for large enterprises and startups needing flexibility.\n\nGCP (Google Cloud Platform): Best AI/ML, Kubernetes native, transparent pricing. Best for data-heavy companies and AI/ML projects.\n\nAzure (Microsoft): Microsoft ecosystem integration, best hybrid cloud. Best for enterprises already using the Microsoft stack.\n\nTips: Evaluate your workload specifically, calculate TCO for 3 years, consider your team\'s existing skills, and start with a small pilot project.',
    category: 'Cloud',
    tags: ['cloud', 'aws', 'gcp', 'azure', 'migration'],
    author: 'NMS Team',
    authorRole: 'Cloud Engineer',
    readTime: 12,
    publishedAt: '2026-04-10T00:00:00.000Z',
    featured: false,
  },
  {
    slug: 'mengapa-website-cepat-penting',
    title: 'Why Fast Websites Matter for Your Business',
    excerpt: 'The impact of website speed on conversion, SEO, and user experience that cannot be ignored.',
    content: 'Website speed is not just a technical issue — it directly impacts your business revenue.\n\n53% of mobile visitors leave websites that take more than 3 seconds to load. Every 1 second delay reduces conversions by 7%. Google has made Core Web Vitals a ranking factor.\n\nCore Web Vitals: LCP (Largest Contentful Paint) should be under 2.5 seconds. FID (First Input Delay) should be under 100ms. CLS (Cumulative Layout Shift) should be under 0.1.\n\nOptimize images using WebP/AVIF formats and lazy loading. Minify CSS & JS to reduce file sizes. Use CDN to distribute content from servers closest to users. Leverage browser cache and CDN cache.',
    category: 'Web Development',
    tags: ['performance', 'seo', 'web-vitals'],
    author: 'NMS Team',
    authorRole: 'Frontend Developer',
    readTime: 12,
    publishedAt: '2026-04-05T00:00:00.000Z',
    featured: false,
  },
  {
    slug: 'pentingnya-backup-data-bisnis',
    title: 'The Importance of Data Backup for Business Continuity',
    excerpt: 'The right backup strategy can save your business from fatal data loss.',
    content: 'Data is the most valuable asset for modern businesses. Losing data can be fatal.\n\n60% of small businesses close within 6 months after data loss. Ransomware attacks increase 150% every year. Human error is the #1 cause of data loss.\n\n3-2-1 Backup Strategy: 3 copies of your data, 2 different storage media types, 1 offsite copy.\n\nPractical Implementation: Daily automatic backups for operational data. Weekly full backups for the entire system. Monthly backups to cold storage for archiving. Test restores every quarter.',
    category: 'System Admin',
    tags: ['backup', 'disaster-recovery', 'data-protection'],
    author: 'NMS Team',
    authorRole: 'System Administrator',
    readTime: 6,
    publishedAt: '2026-03-28T00:00:00.000Z',
    featured: false,
  },
]

const portfolioData = [
  {
    slug: 'migrasi-cloud-enterprise',
    title: 'Enterprise Cloud Migration',
    client: 'PT Global Teknologi',
    category: 'cloud',
    challenge: 'Expensive on-premise infrastructure that was difficult to scale for handling 10x traffic spikes during peak season.',
    solution: 'Phased migration to AWS with microservices architecture, auto-scaling groups, and multi-AZ deployment for high availability.',
    result: '40% infrastructure cost savings, 99.9% uptime, and automatic scaling capability during peak.',
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CloudWatch'],
    featured: true,
  },
  {
    slug: 'sistem-keamanan-jaringan',
    title: 'Network Security System',
    client: 'Bank Digital Nusantara',
    category: 'cybersecurity',
    challenge: 'Increasing cyber threats with an average of 500 attack attempts per day and PCI-DSS compliance requirements.',
    solution: 'Multi-layer security implementation: next-gen firewall, IDS/IPS, SIEM, and security awareness training for 200+ employees.',
    result: 'Zero breach in 2 years, PCI-DSS compliance achieved, and incident response time reduced by 80%.',
    technologies: ['Fortinet', 'Splunk', 'CrowdStrike', 'Nessus', 'Wireshark'],
    featured: true,
  },
  {
    slug: 'platform-ecommerce-custom',
    title: 'Custom E-Commerce Platform',
    client: 'Retail Mart Indonesia',
    category: 'webdev',
    challenge: 'Legacy website with more than 8 second load time, 70% bounce rate, and not mobile-friendly.',
    solution: 'Complete redesign with Next.js, headless CMS, image optimization, and progressive web app features.',
    result: 'Load time under 2 seconds, 65% conversion increase, and bounce rate dropped to 25%.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Vercel'],
    featured: true,
  },
  {
    slug: 'setup-infrastruktur-kantor',
    title: 'New Office Infrastructure Setup',
    client: 'PT Maju Bersama',
    category: 'infrastructure',
    challenge: 'New 3-story office needed network, server, CCTV, and access control from scratch.',
    solution: 'Full infrastructure design and implementation: structured cabling, rack server, enterprise WiFi, 32-camera CCTV, and fingerprint access.',
    result: 'Infrastructure operational in 3 weeks, zero downtime since go-live.',
    technologies: ['Cisco', 'UniFi', 'Hikvision', 'Dell PowerEdge', 'pfSense'],
    featured: false,
  },
  {
    slug: 'managed-server-monitoring',
    title: 'Managed Server & 24/7 Monitoring',
    client: 'Startup Fintech ABC',
    category: 'sysadmin',
    challenge: 'Internal team unable to monitor 15+ servers 24/7, frequent nighttime downtime went undetected.',
    solution: 'Setup Prometheus + Grafana monitoring stack, alerting via PagerDuty, and dedicated on-call team.',
    result: 'MTTR reduced from 4 hours to 15 minutes, uptime increased from 95% to 99.95%.',
    technologies: ['Prometheus', 'Grafana', 'Ansible', 'PagerDuty', 'Linux'],
    featured: false,
  },
  {
    slug: 'transformasi-digital-manufacturing',
    title: 'Manufacturing Digital Transformation',
    client: 'PT Industri Jaya',
    category: 'consulting',
    challenge: 'Business processes still manual with spreadsheets, data silos between departments, and no real-time visibility.',
    solution: '3-year IT roadmap, ERP implementation, IoT integration for production monitoring, and real-time dashboard.',
    result: '35% increase in operational efficiency, 60% reduction in human error, and reporting from 3 days to real-time.',
    technologies: ['SAP', 'Power BI', 'IoT Sensors', 'Azure', 'Python'],
    featured: false,
  },
]

const testimonialsData = [
  {
    name: 'Ahmad Fauzi',
    title: 'IT Director',
    company: 'PT Global Teknologi',
    quote: 'The NMS team is very professional and responsive. Our network infrastructure is now much more stable and secure.',
    rating: 5,
    order: 1,
  },
  {
    name: 'Sarah Wijaya',
    title: 'CTO',
    company: 'Startup Inovasi Digital',
    quote: 'Cloud migration went smoothly with zero downtime. Our infrastructure cost savings reached 40%.',
    rating: 5,
    order: 2,
  },
  {
    name: 'Budi Santoso',
    title: 'Marketing Manager',
    company: 'Retail Mart Indonesia',
    quote: 'The website they built is very modern and fast. Our conversion rate increased significantly since launch.',
    rating: 5,
    order: 3,
  },
]

export async function POST(req: NextRequest) {
  const key = req.headers.get('x-seed-key')
  if (key !== SEED_KEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const payload = await getPayload({ config })
  const results: Record<string, number> = { services: 0, 'blog-posts': 0, portfolio: 0, testimonials: 0, globals: 0, media: 0 }

  // Seed Services
  for (const s of servicesData) {
    const existing = await payload.find({
      collection: 'services',
      where: { slug: { equals: s.slug } },
      limit: 1,
    })
    if (existing.docs.length > 0) continue

    await payload.create({
      collection: 'services',
      data: {
        title: s.title,
        slug: s.slug,
        icon: iconNameMap[s.slug] || 'Server',
        shortDescription: s.shortDescription,
        description: textToLexical(s.description),
        features: s.features.map((f) => ({ feature: f })),
        process: s.process,
      },
    })
    results['services']++
  }

  // Seed Blog Posts
  for (const b of blogData) {
    const existing = await payload.find({
      collection: 'blog-posts',
      where: { slug: { equals: b.slug } },
      limit: 1,
    })
    if (existing.docs.length > 0) continue

    await payload.create({
      collection: 'blog-posts',
      data: {
        title: b.title,
        slug: b.slug,
        excerpt: b.excerpt,
        content: textToLexical(b.content),
        category: categoryMap[b.category] || 'tips',
        tags: b.tags.map((t) => ({ tag: t })),
        author: b.author,
        authorRole: b.authorRole,
        readTime: b.readTime,
        publishedAt: b.publishedAt,
        featured: b.featured,
      },
    })
    results['blog-posts']++
  }

  // Seed Portfolio
  for (const p of portfolioData) {
    const existing = await payload.find({
      collection: 'portfolio',
      where: { slug: { equals: p.slug } },
      limit: 1,
    })
    if (existing.docs.length > 0) continue

    await payload.create({
      collection: 'portfolio',
      data: {
        title: p.title,
        slug: p.slug,
        client: p.client,
        category: p.category,
        challenge: p.challenge,
        solution: textToLexical(p.solution),
        result: p.result,
        technologies: p.technologies.map((t) => ({ tech: t })),
        featured: p.featured,
      },
    })
    results['portfolio']++
  }

  // Seed Testimonials (idempotent: skip if same name+company exists)
  for (const t of testimonialsData) {
    const existing = await payload.find({
      collection: 'testimonials',
      where: { name: { equals: t.name } },
      limit: 1,
    })
    if (existing.docs.length > 0) continue
    await payload.create({ collection: 'testimonials', data: t })
    results['testimonials']++
  }

  // Seed Globals (always update with default content if fields are empty)
  const siteSettings = await payload.findGlobal({ slug: 'site-settings' })
  if (!siteSettings.companyName) {
    await payload.updateGlobal({
      slug: 'site-settings',
      data: {
        companyName: 'CV Netizen Media Solusindo',
        phone: '+62 812-3456-7890',
        email: 'info@netizenmedia.co.id',
        address: 'Jl. Contoh No. 123, Surabaya, East Java 60000',
        waNumber: '6281234567890',
        footerText: `© ${new Date().getFullYear()} CV Netizen Media Solusindo. All rights reserved.`,
        socialLinks: {
          instagram: 'https://instagram.com/netizenmedia',
          linkedin: 'https://linkedin.com/company/netizenmedia',
        },
      },
    })
    results['globals']++
  }

  const heroContent = await payload.findGlobal({ slug: 'hero-content' })
  if (!heroContent.headline) {
    await payload.updateGlobal({
      slug: 'hero-content',
      data: {
        tagline: 'Professional IT Consultant',
        headline: 'Empowering Superior IT Solutions for Business',
        subheadline: 'Infrastructure, security, and digital development — everything your business needs to succeed in the digital era.',
        note: 'Building Enterprise Growth: An Efficient Blueprint',
        primaryCTA: { text: 'Free Consultation', url: '/contact' },
        secondaryCTA: { text: 'Explore more', url: '/services' },
        featurePills: [
          { text: 'Infrastructure 24/7' },
          { text: 'Cybersecurity Certified' },
          { text: 'Cloud Migration Expert' },
        ],
        stats: [
          { value: '50+', label: 'Client & Partners' },
        ],
      },
    })
    results['globals']++
  }

  const companyStats = await payload.findGlobal({ slug: 'company-stats' })
  if (!companyStats.heading) {
    await payload.updateGlobal({
      slug: 'company-stats',
      data: {
        heading: 'The IT Partner You Need',
        subtitle: 'Our experience and dedication guarantee the best quality service for your business.',
        stats: [
          { value: 10, suffix: '+', label: 'Years Experience' },
          { value: 200, suffix: '+', label: 'Projects Completed' },
          { value: 50, suffix: '+', label: 'Happy Clients' },
          { value: 99, suffix: '%', label: 'Uptime Guarantee' },
        ],
      },
    })
    results['globals']++
  }

  const trustedBy = await payload.findGlobal({ slug: 'trusted-by' })
  if (!trustedBy.heading) {
    await payload.updateGlobal({
      slug: 'trusted-by',
      data: {
        heading: 'Trusted by Companies Across Indonesia',
        companies: [
          { name: 'Telkom Indonesia' },
          { name: 'BCA Digital' },
          { name: 'Pertamina' },
          { name: 'Tokopedia' },
          { name: 'Gojek' },
          { name: 'Astra Intl' },
        ],
      },
    })
    results['globals']++
  }

  const ctaContent = await payload.findGlobal({ slug: 'cta-content' })
  if (!ctaContent.title) {
    await payload.updateGlobal({
      slug: 'cta-content',
      data: {
        title: 'Ready for Digital Transformation?',
        subtitle: 'Consult your business IT needs with our expert team. Free, no commitment.',
        primaryButton: { text: 'Contact Us', url: '/contact' },
        secondaryButton: { text: 'View Portfolio', url: '/portfolio' },
      },
    })
    results['globals']++
  }

  // ─── Seed Media from public/images/ ───────────────────────────────────
  const imagesDir = path.join(process.cwd(), 'public/images')

  const imageAltMap: Record<string, string> = {
    'hero-1.svg': 'IT Professional at Work',
    'hero-2.svg': 'Business Technology Consultant',
    'hero-3.svg': 'Digital Transformation',
    'hero-4.svg': 'Cloud Infrastructure',
    'service-infrastructure.svg': 'IT Infrastructure Services',
    'service-sysadmin.svg': 'System Administration Services',
    'service-cybersecurity.svg': 'Cybersecurity Services',
    'service-webdev.svg': 'Web Development Services',
    'service-cloud.svg': 'Cloud Administration Services',
    'service-consulting.svg': 'IT Consulting Services',
    'blog-security.svg': 'Cybersecurity Blog',
    'blog-cloud.svg': 'Cloud Migration Blog',
    'blog-webperf.svg': 'Web Performance Blog',
    'blog-backup.svg': 'Data Backup Blog',
    'portfolio-cloud.svg': 'Cloud Migration Project',
    'portfolio-security.svg': 'Network Security Project',
    'portfolio-ecommerce.svg': 'E-Commerce Platform Project',
    'portfolio-infrastructure.svg': 'Office Infrastructure Project',
    'portfolio-sysadmin.svg': 'Managed Server Project',
    'portfolio-consulting.svg': 'Digital Transformation Project',
    'team-ceo.svg': 'Founder & CEO',
    'team-dev.svg': 'Lead Developer',
    'team-sysadmin.svg': 'System Admin Team',
    'about-office.svg': 'NMS Office',
    'about-team.svg': 'NMS Team',
    'cert-aws.svg': 'AWS Certification',
    'cert-cisco.svg': 'Cisco Certification',
    'cert-iso27001.svg': 'ISO 27001 Certification',
    'cert-microsoft.svg': 'Microsoft Certification',
  }

  // Import images to Payload Media (idempotent)
  const mediaIds: Record<string, number> = {}
  for (const [filename, alt] of Object.entries(imageAltMap)) {
    const filePath = path.join(imagesDir, filename)
    if (!fs.existsSync(filePath)) continue

    const existing = await payload.find({
      collection: 'media',
      where: { filename: { equals: filename } },
      limit: 1,
    })
    if (existing.docs.length > 0) {
      // Check if file actually exists on disk — copy directly if missing (avoid FK delete)
      const uploadsDir = path.join(process.cwd(), 'public/uploads')
      const storedFilename = (existing.docs[0].filename as string | undefined) || filename
      const uploadedPath = path.join(uploadsDir, storedFilename)
      if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true })
      if (!fs.existsSync(uploadedPath)) {
        fs.copyFileSync(filePath, uploadedPath)
        results['media']++
      }
      mediaIds[filename] = existing.docs[0].id as number
      continue
    }

    const fileBuffer = fs.readFileSync(filePath)
    const doc = await payload.create({
      collection: 'media',
      data: { alt },
      file: {
        data: fileBuffer,
        mimetype: 'image/svg+xml',
        name: filename,
        size: fileBuffer.byteLength,
      },
    })
    mediaIds[filename] = doc.id as number
    results['media']++
  }

  // ─── Auto-assign service images ────────────────────────────────────────
  const serviceImageMap: Record<string, string> = {
    'it-infrastructure': 'service-infrastructure.svg',
    'system-admin': 'service-sysadmin.svg',
    'cybersecurity': 'service-cybersecurity.svg',
    'web-development': 'service-webdev.svg',
    'cloud-administration': 'service-cloud.svg',
    'it-consulting': 'service-consulting.svg',
  }
  for (const [slug, imgFile] of Object.entries(serviceImageMap)) {
    const mediaId = mediaIds[imgFile]
    if (!mediaId) continue
    const { docs } = await payload.find({ collection: 'services', where: { slug: { equals: slug } }, limit: 1 })
    if (docs.length === 0 || docs[0].image) continue
    await payload.update({ collection: 'services', id: docs[0].id, data: { image: mediaId } })
  }

  // ─── Auto-assign blog cover images ─────────────────────────────────────
  const blogImageMap: Record<string, string> = {
    '5-langkah-mengamankan-infrastruktur-it': 'blog-security.svg',
    'panduan-migrasi-cloud': 'blog-cloud.svg',
    'mengapa-website-cepat-penting': 'blog-webperf.svg',
    'pentingnya-backup-data-bisnis': 'blog-backup.svg',
  }
  for (const [slug, imgFile] of Object.entries(blogImageMap)) {
    const mediaId = mediaIds[imgFile]
    if (!mediaId) continue
    const { docs } = await payload.find({ collection: 'blog-posts', where: { slug: { equals: slug } }, limit: 1 })
    if (docs.length === 0 || docs[0].coverImage) continue
    await payload.update({ collection: 'blog-posts', id: docs[0].id, data: { coverImage: mediaId } })
  }

  // ─── Auto-assign portfolio images ──────────────────────────────────────
  const portfolioImageMap: Record<string, string> = {
    'migrasi-cloud-enterprise': 'portfolio-cloud.svg',
    'sistem-keamanan-jaringan': 'portfolio-security.svg',
    'platform-ecommerce-custom': 'portfolio-ecommerce.svg',
    'setup-infrastruktur-kantor': 'portfolio-infrastructure.svg',
    'managed-server-monitoring': 'portfolio-sysadmin.svg',
    'transformasi-digital-manufacturing': 'portfolio-consulting.svg',
  }
  for (const [slug, imgFile] of Object.entries(portfolioImageMap)) {
    const mediaId = mediaIds[imgFile]
    if (!mediaId) continue
    const { docs } = await payload.find({ collection: 'portfolio', where: { slug: { equals: slug } }, limit: 1 })
    if (docs.length === 0) continue
    const doc = docs[0]
    const existingImages = doc.images as { image: string | object }[] | undefined
    if (existingImages && existingImages.length > 0) continue
    await payload.update({
      collection: 'portfolio',
      id: doc.id,
      data: { images: [{ image: mediaId }] },
    })
  }

  // ─── Auto-assign hero images to hero-content global ────────────────────
  const heroImageFiles = ['hero-1.svg', 'hero-2.svg', 'hero-3.svg', 'hero-4.svg']
  const heroImageIds = heroImageFiles.map((f) => mediaIds[f]).filter(Boolean)
  if (heroImageIds.length > 0) {
    const hero = await payload.findGlobal({ slug: 'hero-content' })
    const existingHeroImages = hero.images as { image: string | object }[] | undefined
    if (!existingHeroImages || existingHeroImages.length === 0) {
      await payload.updateGlobal({
        slug: 'hero-content',
        data: { images: heroImageIds.map((id) => ({ image: id })) },
      })
    }
  }

  // ─── Seed Team Members with photos ─────────────────────────────────────
  const teamData = [
    { name: 'Wahid Setyawan', role: 'Founder & CEO', bio: '10+ years experience in IT infrastructure and cybersecurity.', photo: 'team-ceo.svg', order: 1 },
    { name: 'Engineering Team', role: 'Lead Developer', bio: 'Full-stack developers with expertise in modern technologies.', photo: 'team-dev.svg', order: 2 },
    { name: 'Support Team', role: 'System Admin', bio: 'Experts in server management and cloud infrastructure.', photo: 'team-sysadmin.svg', order: 3 },
  ]
  for (const member of teamData) {
    const { docs } = await payload.find({ collection: 'team-members', where: { name: { equals: member.name } }, limit: 1 })
    const photoId = mediaIds[member.photo]
    if (docs.length > 0) {
      if (!docs[0].photo && photoId) {
        await payload.update({ collection: 'team-members', id: docs[0].id, data: { photo: photoId } })
      }
      continue
    }
    await payload.create({
      collection: 'team-members',
      data: { name: member.name, role: member.role, bio: member.bio, order: member.order, ...(photoId ? { photo: photoId } : {}) },
    })
  }

  return NextResponse.json({
    success: true,
    seeded: results,
    message: `Seeded: ${results.services} services, ${results['blog-posts']} blog posts, ${results.portfolio} portfolio items, ${results.testimonials} testimonials, ${results.globals} globals, ${results.media} media imported`,
  })
}
