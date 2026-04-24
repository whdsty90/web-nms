import type { GlobalConfig } from 'payload'

export const TrustedBy: GlobalConfig = {
  slug: 'trusted-by',
  label: 'Trusted By (Client Logos)',
  admin: { group: 'Page Content' },
  access: { read: () => true },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Section Heading',
      defaultValue: 'Trusted by Companies Across Indonesia',
    },
    {
      name: 'companies',
      type: 'array',
      label: 'Companies',
      fields: [
        { name: 'name', type: 'text', label: 'Company Name', required: true },
        {
          name: 'logo',
          type: 'upload',
          relationTo: 'media',
          label: 'Logo Image',
        },
      ],
    },
  ],
}
