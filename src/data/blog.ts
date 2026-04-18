export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  tags: string[]
  author: string
  publishedAt: string
  featured: boolean
}

export const blogPosts: BlogPost[] = [
  {
    slug: '5-langkah-mengamankan-infrastruktur-it',
    title: '5 Langkah Mengamankan Infrastruktur IT Perusahaan Anda',
    excerpt:
      'Pelajari langkah-langkah penting untuk melindungi infrastruktur IT perusahaan dari ancaman siber yang semakin canggih.',
    content: `
Keamanan infrastruktur IT adalah fondasi penting bagi setiap bisnis di era digital. Berikut 5 langkah yang bisa Anda terapkan:

## 1. Audit Keamanan Berkala
Lakukan audit keamanan minimal setiap 6 bulan. Identifikasi kerentanan sebelum dieksploitasi oleh pihak yang tidak bertanggung jawab.

## 2. Implementasi Firewall & IDS/IPS
Pastikan jaringan Anda dilindungi oleh firewall next-generation dan sistem deteksi/pencegahan intrusi yang selalu diupdate.

## 3. Patch Management
Update semua software dan sistem operasi secara rutin. Banyak serangan siber memanfaatkan kerentanan yang sebenarnya sudah ada patch-nya.

## 4. Backup Strategy 3-2-1
Terapkan strategi backup 3-2-1: 3 salinan data, 2 media berbeda, 1 offsite. Test restore secara berkala.

## 5. Security Awareness Training
Karyawan adalah lini pertahanan pertama. Berikan training tentang phishing, social engineering, dan best practice keamanan.

Dengan menerapkan 5 langkah ini, Anda sudah membangun fondasi keamanan yang solid untuk bisnis Anda.
    `.trim(),
    category: 'Cybersecurity',
    tags: ['security', 'infrastructure', 'best-practice'],
    author: 'Tim NMS',
    publishedAt: '2026-04-15',
    featured: true,
  },
  {
    slug: 'panduan-migrasi-cloud',
    title: 'Panduan Migrasi Cloud: AWS vs GCP vs Azure',
    excerpt:
      'Perbandingan lengkap tiga penyedia cloud terbesar untuk membantu Anda memilih platform yang tepat.',
    content: `
Memilih penyedia cloud yang tepat adalah keputusan strategis. Mari bandingkan tiga pemain utama:

## AWS (Amazon Web Services)
- **Kelebihan:** Ekosistem terlengkap, market leader, komunitas besar
- **Kekurangan:** Pricing kompleks, learning curve tinggi
- **Cocok untuk:** Enterprise besar, startup yang butuh fleksibilitas

## GCP (Google Cloud Platform)
- **Kelebihan:** AI/ML terbaik, Kubernetes native, pricing transparan
- **Kekurangan:** Ekosistem lebih kecil, enterprise support lebih baru
- **Cocok untuk:** Data-heavy company, AI/ML projects

## Azure (Microsoft)
- **Kelebihan:** Integrasi Microsoft ecosystem, hybrid cloud terbaik
- **Kekurangan:** Portal yang kompleks, documentation bisa lebih baik
- **Cocok untuk:** Enterprise yang sudah pakai Microsoft stack

## Tips Memilih
1. Evaluasi workload Anda secara spesifik
2. Hitung TCO (Total Cost of Ownership) untuk 3 tahun
3. Pertimbangkan skill tim yang ada
4. Mulai dengan pilot project kecil
    `.trim(),
    category: 'Cloud',
    tags: ['cloud', 'aws', 'gcp', 'azure', 'migration'],
    author: 'Tim NMS',
    publishedAt: '2026-04-10',
    featured: false,
  },
  {
    slug: 'mengapa-website-cepat-penting',
    title: 'Mengapa Website Cepat Penting untuk Bisnis Anda',
    excerpt:
      'Dampak kecepatan website terhadap konversi, SEO, dan pengalaman pengguna yang tidak bisa diabaikan.',
    content: `
Kecepatan website bukan hanya masalah teknis — ini langsung berdampak pada revenue bisnis Anda.

## Fakta & Data
- 53% pengunjung mobile meninggalkan website yang load > 3 detik
- Setiap 1 detik delay menurunkan konversi 7%
- Google menjadikan Core Web Vitals sebagai faktor ranking

## Apa itu Core Web Vitals?
- **LCP (Largest Contentful Paint):** < 2.5 detik — seberapa cepat konten utama muncul
- **FID (First Input Delay):** < 100ms — seberapa cepat website merespons interaksi
- **CLS (Cumulative Layout Shift):** < 0.1 — stabilitas visual halaman

## Cara Meningkatkan Kecepatan
1. **Optimasi gambar:** Gunakan format WebP/AVIF dan lazy loading
2. **Minify CSS & JS:** Kurangi ukuran file yang dikirim ke browser
3. **CDN:** Distribusikan konten dari server terdekat dengan pengguna
4. **Server-side rendering:** Kirim HTML yang sudah jadi ke browser
5. **Caching:** Manfaatkan browser cache dan CDN cache

Investasi dalam kecepatan website adalah investasi dalam pertumbuhan bisnis.
    `.trim(),
    category: 'Web Development',
    tags: ['performance', 'seo', 'web-vitals'],
    author: 'Tim NMS',
    publishedAt: '2026-04-05',
    featured: false,
  },
  {
    slug: 'pentingnya-backup-data-bisnis',
    title: 'Pentingnya Backup Data untuk Kelangsungan Bisnis',
    excerpt:
      'Strategi backup yang tepat bisa menyelamatkan bisnis Anda dari kehilangan data yang fatal.',
    content: `
Data adalah aset paling berharga bagi bisnis modern. Kehilangan data bisa berakibat fatal.

## Mengapa Backup Penting?
- 60% bisnis kecil tutup dalam 6 bulan setelah kehilangan data
- Ransomware attack meningkat 150% setiap tahun
- Human error adalah penyebab nomor 1 kehilangan data

## Strategi Backup 3-2-1
- **3** salinan data Anda
- **2** jenis media penyimpanan berbeda
- **1** salinan offsite (cloud atau lokasi fisik terpisah)

## Implementasi Praktis
1. Backup otomatis harian untuk data operasional
2. Weekly full backup untuk seluruh sistem
3. Monthly backup ke cold storage untuk arsip
4. Test restore setiap kuartal

Jangan tunggu sampai terlambat. Mulai strategi backup Anda hari ini.
    `.trim(),
    category: 'System Admin',
    tags: ['backup', 'disaster-recovery', 'data-protection'],
    author: 'Tim NMS',
    publishedAt: '2026-03-28',
    featured: false,
  },
]

export const blogCategories = [
  'Semua',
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
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
