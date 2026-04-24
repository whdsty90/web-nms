import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: {
    group: 'Settings',
  },
  access: { read: () => true },
  fields: [
    {
      name: 'companyName',
      type: 'text',
      label: 'Company Name',
      defaultValue: 'CV Netizen Media Solusindo',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: 'Logo',
    },
    {
      name: 'phone',
      type: 'text',
      label: 'Phone Number',
    },
    {
      name: 'email',
      type: 'email',
      label: 'Contact Email',
    },
    {
      name: 'address',
      type: 'textarea',
      label: 'Office Address',
    },
    {
      name: 'waNumber',
      type: 'text',
      label: 'WhatsApp Number',
      admin: { description: 'Format: 62812xxxxxxx (without + or spaces)' },
    },
    {
      name: 'socialLinks',
      type: 'group',
      label: 'Social Media Links',
      fields: [
        { name: 'instagram', type: 'text', label: 'Instagram URL' },
        { name: 'linkedin', type: 'text', label: 'LinkedIn URL' },
        { name: 'facebook', type: 'text', label: 'Facebook URL' },
        { name: 'youtube', type: 'text', label: 'YouTube URL' },
      ],
    },
    {
      name: 'footerText',
      type: 'text',
      label: 'Footer Copyright Text',
      defaultValue: '© 2024 CV Netizen Media Solusindo. All rights reserved.',
    },
  ],
}
