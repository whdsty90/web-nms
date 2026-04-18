import type { Metadata } from 'next'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Shield, Zap, Users, Target } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description:
    'Pelajari lebih lanjut tentang CV Netizen Media Solusindo, konsultan IT profesional dengan pengalaman lebih dari 10 tahun.',
}

const values = [
  {
    icon: Shield,
    title: 'Integritas',
    description: 'Kami menjunjung tinggi kejujuran dan transparansi dalam setiap proyek.',
  },
  {
    icon: Zap,
    title: 'Inovasi',
    description: 'Selalu mengadopsi teknologi terbaru untuk solusi terbaik.',
  },
  {
    icon: Users,
    title: 'Kolaborasi',
    description: 'Bekerja sama dengan client sebagai partner, bukan sekedar vendor.',
  },
  {
    icon: Target,
    title: 'Hasil',
    description: 'Fokus pada dampak nyata dan ROI untuk setiap investasi IT.',
  },
]

const team = [
  { name: 'Wahid Setyawan', role: 'Founder & CEO', bio: 'Pengalaman 10+ tahun di bidang IT infrastructure dan cybersecurity.' },
  { name: 'Tim Engineer', role: 'Lead Developer', bio: 'Full-stack developer dengan keahlian di berbagai teknologi modern.' },
  { name: 'Tim Support', role: 'System Admin', bio: 'Ahli dalam manajemen server dan infrastruktur cloud.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Company Story */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeading
              eyebrow="Tentang Kami"
              title="CV Netizen Media Solusindo"
              subtitle="Konsultan IT profesional yang telah membantu ratusan bisnis bertransformasi digital."
            />
            <p className="text-muted-foreground leading-relaxed">
              Didirikan dengan visi untuk menjadi mitra IT terpercaya bagi bisnis di Indonesia,
              CV Netizen Media Solusindo telah berkembang menjadi penyedia layanan IT komprehensif.
              Dengan pengalaman lebih dari 10 tahun, kami telah membantu lebih dari 50 perusahaan
              dari berbagai industri untuk mengoptimalkan infrastruktur IT mereka.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 lg:py-28 bg-card/50 border-y border-white/5">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Visi</h3>
              <p className="text-muted-foreground leading-relaxed">
                Menjadi konsultan IT terdepan di Indonesia yang memberikan solusi teknologi
                inovatif dan terpercaya untuk mendukung pertumbuhan bisnis di era digital.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Misi</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-accent font-bold">1.</span>
                  Menyediakan layanan IT berkualitas tinggi dengan standar internasional.
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">2.</span>
                  Membantu bisnis mengoptimalkan infrastruktur IT untuk efisiensi maksimal.
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">3.</span>
                  Mengutamakan keamanan data dan sistem informasi client.
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">4.</span>
                  Memberikan dukungan teknis yang responsif dan profesional.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Nilai Kami"
            title="Prinsip yang Mendasari Kerja Kami"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 max-w-5xl mx-auto">
            {values.map((value) => (
              <div key={value.title} className="text-center p-6 lg:p-8 rounded-2xl bg-card border border-border">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white/5 mb-4">
                  <value.icon className="h-7 w-7 text-cyan-400" />
                </div>
                <h4 className="font-heading font-semibold text-foreground mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28 bg-card/50 border-y border-white/5">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Tim Kami"
            title="Profesional di Balik NMS"
            subtitle="Tim ahli berpengalaman yang siap membantu bisnis Anda."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-white/10 mx-auto mb-4 flex items-center justify-center">
                  <span className="font-heading text-2xl font-bold text-gradient">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h4 className="font-heading font-semibold text-foreground">{member.name}</h4>
                <p className="text-sm text-accent font-medium">{member.role}</p>
                <p className="text-sm text-muted-foreground mt-2">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
