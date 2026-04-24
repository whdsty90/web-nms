import type { GlobalConfig } from 'payload'

export const CompanyStats: GlobalConfig = {
  slug: 'company-stats',
  label: 'Company Stats (Why Choose Us)',
  admin: { group: 'Page Content' },
  access: { read: () => true },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Section Heading',
      defaultValue: 'The IT Partner You Need',
    },
    {
      name: 'subtitle',
      type: 'textarea',
      label: 'Section Subtitle',
      defaultValue: 'Our experience and dedication guarantee the best quality service for your business.',
    },
    {
      name: 'stats',
      type: 'array',
      label: 'Stats',
      fields: [
        { name: 'value', type: 'number', label: 'Number Value', required: true },
        { name: 'suffix', type: 'text', label: 'Suffix (e.g. +, %)', defaultValue: '+' },
        { name: 'label', type: 'text', label: 'Label', required: true },
      ],
    },
  ],
}
