import type { CollectionConfig } from 'payload'

export const Portfolio: CollectionConfig = {
  slug: 'portfolio',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'client', 'category', 'updatedAt'],
  },
  access: { read: () => true },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Project Title',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      label: 'Slug',
      required: true,
      unique: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'client',
      type: 'text',
      label: 'Client Name',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      label: 'Category',
      required: true,
      options: [
        { label: 'Infrastructure', value: 'infrastructure' },
        { label: 'System Admin', value: 'sysadmin' },
        { label: 'Cybersecurity', value: 'cybersecurity' },
        { label: 'Web Development', value: 'webdev' },
        { label: 'Cloud', value: 'cloud' },
        { label: 'IT Consulting', value: 'consulting' },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Featured Project',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'challenge',
      type: 'textarea',
      label: 'Challenge',
      required: true,
    },
    {
      name: 'solution',
      type: 'richText',
      label: 'Solution',
    },
    {
      name: 'result',
      type: 'textarea',
      label: 'Result / Impact',
      required: true,
    },
    {
      name: 'technologies',
      type: 'array',
      label: 'Technologies Used',
      fields: [
        { name: 'tech', type: 'text', label: 'Technology', required: true },
      ],
    },
    {
      name: 'images',
      type: 'array',
      label: 'Project Images',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'meta',
      type: 'group',
      label: 'SEO',
      fields: [
        { name: 'title', type: 'text', label: 'Meta Title' },
        { name: 'description', type: 'textarea', label: 'Meta Description' },
      ],
    },
  ],
}
