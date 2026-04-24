export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  tags: string[]
  author: string
  authorRole: string
  image: string
  readTime: string
  publishedAt: string
  featured: boolean
}

export const blogPosts: BlogPost[] = [
  {
    slug: '5-langkah-mengamankan-infrastruktur-it',
    title: '5 Steps to Secure Your Company IT Infrastructure',
    excerpt:
      'Learn the essential steps to protect your company IT infrastructure from increasingly sophisticated cyber threats.',
    content: `
IT infrastructure security is a crucial foundation for every business in the digital era. Here are 5 steps you can implement:

## 1. Regular Security Audits
Conduct security audits at least every 6 months. Identify vulnerabilities before they are exploited by malicious actors.

## 2. Implement Firewall & IDS/IPS
Ensure your network is protected by a next-generation firewall and intrusion detection/prevention systems that are always updated.

## 3. Patch Management
Regularly update all software and operating systems. Many cyber attacks exploit vulnerabilities that already have patches available.

## 4. Backup Strategy 3-2-1
Implement the 3-2-1 backup strategy: 3 copies of data, 2 different media types, 1 offsite. Test restores regularly.

## 5. Security Awareness Training
Employees are the first line of defense. Provide training on phishing, social engineering, and security best practices.

By implementing these 5 steps, you have built a solid security foundation for your business.
    `.trim(),
    category: 'Cybersecurity',
    tags: ['security', 'infrastructure', 'best-practice'],
    author: 'NMS Team',
    authorRole: 'Cybersecurity Division',
    image: '/images/blog-security.svg',
    readTime: '27 min read',
    publishedAt: '2026-04-15',
    featured: true,
  },
  {
    slug: 'panduan-migrasi-cloud',
    title: 'Cloud Migration Guide: AWS vs GCP vs Azure',
    excerpt:
      'A complete comparison of the three largest cloud providers to help you choose the right platform.',
    content: `
Choosing the right cloud provider is a strategic decision. Let's compare the three major players:

## AWS (Amazon Web Services)
- **Pros:** Most complete ecosystem, market leader, large community
- **Cons:** Complex pricing, steep learning curve
- **Best for:** Large enterprises, startups needing flexibility

## GCP (Google Cloud Platform)
- **Pros:** Best AI/ML, Kubernetes native, transparent pricing
- **Cons:** Smaller ecosystem, newer enterprise support
- **Best for:** Data-heavy companies, AI/ML projects

## Azure (Microsoft)
- **Pros:** Microsoft ecosystem integration, best hybrid cloud
- **Cons:** Complex portal, documentation could be better
- **Best for:** Enterprises already using the Microsoft stack

## Tips for Choosing
1. Evaluate your workload specifically
2. Calculate TCO (Total Cost of Ownership) for 3 years
3. Consider your team's existing skills
4. Start with a small pilot project
    `.trim(),
    category: 'Cloud',
    tags: ['cloud', 'aws', 'gcp', 'azure', 'migration'],
    author: 'NMS Team',
    authorRole: 'Cloud Engineer',
    image: '/images/blog-cloud.svg',
    readTime: '12 min read',
    publishedAt: '2026-04-10',
    featured: false,
  },
  {
    slug: 'mengapa-website-cepat-penting',
    title: 'Why Fast Websites Matter for Your Business',
    excerpt:
      'The impact of website speed on conversion, SEO, and user experience that cannot be ignored.',
    content: `
Website speed is not just a technical issue — it directly impacts your business revenue.

## Facts & Data
- 53% of mobile visitors leave websites that take > 3 seconds to load
- Every 1 second delay reduces conversions by 7%
- Google has made Core Web Vitals a ranking factor

## What are Core Web Vitals?
- **LCP (Largest Contentful Paint):** < 2.5 seconds — how fast the main content appears
- **FID (First Input Delay):** < 100ms — how quickly the website responds to interaction
- **CLS (Cumulative Layout Shift):** < 0.1 — visual stability of the page

## How to Improve Speed
1. **Optimize images:** Use WebP/AVIF formats and lazy loading
2. **Minify CSS & JS:** Reduce the size of files sent to the browser
3. **CDN:** Distribute content from servers closest to the user
4. **Server-side rendering:** Send pre-rendered HTML to the browser
5. **Caching:** Leverage browser cache and CDN cache

Investing in website speed is investing in business growth.
    `.trim(),
    category: 'Web Development',
    tags: ['performance', 'seo', 'web-vitals'],
    author: 'NMS Team',
    authorRole: 'Frontend Developer',
    image: '/images/blog-webperf.svg',
    readTime: '12 min read',
    publishedAt: '2026-04-05',
    featured: false,
  },
  {
    slug: 'pentingnya-backup-data-bisnis',
    title: 'The Importance of Data Backup for Business Continuity',
    excerpt:
      'The right backup strategy can save your business from fatal data loss.',
    content: `
Data is the most valuable asset for modern businesses. Losing data can be fatal.

## Why is Backup Important?
- 60% of small businesses close within 6 months after data loss
- Ransomware attacks increase 150% every year
- Human error is the #1 cause of data loss

## 3-2-1 Backup Strategy
- **3** copies of your data
- **2** different storage media types
- **1** offsite copy (cloud or separate physical location)

## Practical Implementation
1. Daily automatic backups for operational data
2. Weekly full backups for the entire system
3. Monthly backups to cold storage for archiving
4. Test restores every quarter

Don't wait until it's too late. Start your backup strategy today.
    `.trim(),
    category: 'System Admin',
    tags: ['backup', 'disaster-recovery', 'data-protection'],
    author: 'NMS Team',
    authorRole: 'System Administrator',
    image: '/images/blog-backup.svg',
    readTime: '6 min read',
    publishedAt: '2026-03-28',
    featured: false,
  },
]

export const blogCategories = [
  'All',
  'Cybersecurity',
  'Cloud',
  'Web Development',
  'System Admin',
  'Infrastructure',
]

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
