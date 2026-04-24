import type { Metadata } from 'next'
import Image from 'next/image'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Shield, Zap, Users, Target } from 'lucide-react'
import { getPayload } from 'payload'
import config from '@payload-config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn more about CV Netizen Media Solusindo, a professional IT consultant with over 10 years of experience.',
}

const values = [
  {
    icon: Shield,
    title: 'Integrity',
    description: 'We uphold honesty and transparency in every project.',
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Always adopting the latest technology for the best solutions.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Working with clients as partners, not just vendors.',
  },
  {
    icon: Target,
    title: 'Results',
    description: 'Focus on real impact and ROI for every IT investment.',
  },
]

const DEFAULT_TEAM = [
  { name: 'Wahid Setyawan', role: 'Founder & CEO', bio: '10+ years experience in IT infrastructure and cybersecurity.', photoUrl: null },
  { name: 'Engineering Team', role: 'Lead Developer', bio: 'Full-stack developers with expertise in modern technologies.', photoUrl: null },
  { name: 'Support Team', role: 'System Admin', bio: 'Experts in server management and cloud infrastructure.', photoUrl: null },
]

export default async function AboutPage() {
  let team: { name: string; role: string; bio: string; photoUrl: string | null }[] = DEFAULT_TEAM
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({ collection: 'team-members', limit: 20, sort: 'order' })
    if (docs.length > 0) {
      team = docs.map((m) => {
        const photo = m.photo && typeof m.photo !== 'string' ? m.photo as { url?: string } : null
        return {
          name: m.name as string,
          role: m.role as string,
          bio: m.bio as string ?? '',
          photoUrl: photo?.url ?? null,
        }
      })
    }
  } catch {
    team = DEFAULT_TEAM
  }
  return (
    <>
      {/* Company Story — Hero with image */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text */}
            <div>
              <SectionHeading
                eyebrow="About Us"
                title="CV Netizen Media Solusindo"
                subtitle="A professional IT consultant that has helped hundreds of businesses with digital transformation."
                align="left"
              />
              <p className="text-muted-foreground leading-relaxed">
                Founded with the vision of becoming a trusted IT partner for businesses in Indonesia,
                CV Netizen Media Solusindo has grown into a comprehensive IT service provider.
                With over 10 years of experience, we have helped more than 50 companies
                across various industries optimize their IT infrastructure.
              </p>
              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-6 mt-10">
                {[
                  { value: '10+', label: 'Years Experience' },
                  { value: '50+', label: 'Clients Served' },
                  { value: '99%', label: 'Client Satisfaction' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-heading text-3xl font-bold text-gradient">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Image — blending into dark bg */}
            <div className="relative hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden">
                <Image
                  src="/images/about-team.svg"
                  alt="NMS Team collaboration"
                  width={700}
                  height={500}
                  className="w-full h-[420px] object-cover rounded-2xl image-fade"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />
              </div>
              {/* Ambient glow */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px]" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission — with side image */}
      <section className="py-20 lg:py-28 bg-card/50 border-y border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto items-center">
            {/* Image column */}
            <div className="lg:col-span-2 hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden">
                <Image
                  src="/images/about-office.svg"
                  alt="Modern office workspace"
                  width={500}
                  height={600}
                  className="w-full h-[450px] object-cover rounded-2xl image-fade"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-l from-card/60 to-transparent" />
              </div>
            </div>

            {/* Text columns */}
            <div className="lg:col-span-3 grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the leading IT consultant in Indonesia, providing innovative and
                  trusted technology solutions to support business growth in the digital era.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Mission</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">1.</span>
                    Provide high-quality IT services with international standards.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">2.</span>
                    Help businesses optimize IT infrastructure for maximum efficiency.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">3.</span>
                    Prioritize client data security and information systems.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">4.</span>
                    Deliver responsive and professional technical support.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values — with background image */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        {/* Subtle background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/service-cloud.svg"
            alt=""
            fill
            className="object-cover opacity-[0.04]"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <SectionHeading
            eyebrow="Our Values"
            title="Principles That Drive Our Work"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 max-w-5xl mx-auto">
            {values.map((value) => (
              <div key={value.title} className="text-center p-6 lg:p-8 rounded-2xl bg-card/80 backdrop-blur-sm border border-border hover:border-white/10 transition-all duration-300">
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

      {/* Certifications & Partnerships */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Credentials"
            title="Certified & Trusted"
            subtitle="Our team holds industry-recognized certifications to deliver world-class IT services."
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mb-16">
            {[
              { src: '/images/cert-iso27001.svg', name: 'ISO 27001', desc: 'Information Security' },
              { src: '/images/cert-aws.svg', name: 'AWS', desc: 'Solutions Architect' },
              { src: '/images/cert-cisco.svg', name: 'Cisco CCNA', desc: 'Network Certified' },
              { src: '/images/cert-microsoft.svg', name: 'Microsoft Azure', desc: 'Azure Certified' },
            ].map((cert) => (
              <div key={cert.name} className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border hover:border-white/10 transition-all duration-300 group">
                <Image
                  src={cert.src}
                  alt={cert.name}
                  width={80}
                  height={80}
                  className="group-hover:scale-110 transition-transform duration-300"
                />
                <p className="font-heading font-semibold text-sm text-foreground text-center">{cert.name}</p>
                <p className="text-xs text-muted-foreground text-center">{cert.desc}</p>
              </div>
            ))}
          </div>

          {/* Partnership logos -->*/}
          <p className="text-center text-sm text-muted-foreground mb-8">Official Partner & Reseller</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
            {['Telkom Indonesia', 'Dell Technologies', 'HPE', 'Fortinet', 'VMware'].map((partner) => (
              <span key={partner} className="font-heading font-bold text-muted-foreground text-sm tracking-wide">
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Team — with photos */}
      <section className="py-20 lg:py-28 bg-card/50 border-y border-white/5">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Our Team"
            title="The Professionals Behind NMS"
            subtitle="Experienced expert team ready to help your business."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member) => (
              <div key={member.name} className="text-center group">
                <div className="relative w-32 h-32 mx-auto mb-5 rounded-2xl overflow-hidden border-2 border-white/10 group-hover:border-blue-500/30 transition-all duration-300">
                  {member.photoUrl ? (
                    <Image src={member.photoUrl} alt={member.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" sizes="128px" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-violet-500/20 flex items-center justify-center">
                      <span className="font-heading font-bold text-3xl text-foreground/40">{member.name.charAt(0)}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
                </div>
                <h4 className="font-heading font-semibold text-foreground">{member.name}</h4>
                <p className="text-sm text-blue-400 font-medium">{member.role}</p>
                <p className="text-sm text-muted-foreground mt-2">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
