import type { GlobalConfig } from 'payload'

export const HeroContent: GlobalConfig = {
  slug: 'hero-content',
  label: 'Hero Section',
  admin: { group: 'Page Content' },
  access: { read: () => true },
  fields: [
    {
      name: 'tagline',
      type: 'text',
      label: 'Tagline (small text above headline)',
      defaultValue: 'IT Solutions for Indonesian Business Growth',
    },
    {
      name: 'headline',
      type: 'text',
      label: 'Main Headline',
      defaultValue: 'Build Your Digital Future with NMS',
    },
    {
      name: 'subheadline',
      type: 'textarea',
      label: 'Subheadline / Description',
      defaultValue: 'Professional IT services covering infrastructure, cybersecurity, cloud, and web development.',
    },
    {
      name: 'primaryCTA',
      type: 'group',
      label: 'Primary Button',
      fields: [
        { name: 'text', type: 'text', label: 'Button Text', defaultValue: 'Our Services' },
        { name: 'url', type: 'text', label: 'URL', defaultValue: '/services' },
      ],
    },
    {
      name: 'secondaryCTA',
      type: 'group',
      label: 'Secondary Button',
      fields: [
        { name: 'text', type: 'text', label: 'Button Text', defaultValue: 'View Portfolio' },
        { name: 'url', type: 'text', label: 'URL', defaultValue: '/portfolio' },
      ],
    },
    {
      name: 'featurePills',
      type: 'array',
      label: 'Feature Pills (shown below buttons)',
      fields: [
        { name: 'text', type: 'text', label: 'Text', required: true },
      ],
    },
    {
      name: 'stats',
      type: 'array',
      label: 'Hero Stats (overlay card)',
      fields: [
        { name: 'value', type: 'text', label: 'Value (e.g. 150+)', required: true },
        { name: 'label', type: 'text', label: 'Label', required: true },
      ],
    },
    {
      name: 'images',
      type: 'array',
      label: 'Hero Slideshow Images',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Image',
        },
      ],
    },
  ],
}
