import type { GlobalConfig } from 'payload'

export const CTAContent: GlobalConfig = {
  slug: 'cta-content',
  label: 'CTA Section',
  admin: { group: 'Page Content' },
  access: { read: () => true },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      defaultValue: 'Ready to Transform Your IT Infrastructure?',
    },
    {
      name: 'subtitle',
      type: 'textarea',
      label: 'Subtitle',
      defaultValue: 'Consult with our experts for free and find the best IT solution for your business.',
    },
    {
      name: 'primaryButton',
      type: 'group',
      label: 'Primary Button',
      fields: [
        { name: 'text', type: 'text', label: 'Button Text', defaultValue: 'Free Consultation' },
        { name: 'url', type: 'text', label: 'URL', defaultValue: '/contact' },
      ],
    },
    {
      name: 'secondaryButton',
      type: 'group',
      label: 'Secondary Button',
      fields: [
        { name: 'text', type: 'text', label: 'Button Text', defaultValue: 'View Portfolio' },
        { name: 'url', type: 'text', label: 'URL', defaultValue: '/portfolio' },
      ],
    },
  ],
}
