import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  access: { read: () => true },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Service Title',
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
      name: 'icon',
      type: 'text',
      label: 'Lucide Icon Name',
      admin: { description: 'e.g. "Server", "Shield", "Cloud"' },
    },
    {
      name: 'shortDescription',
      type: 'textarea',
      label: 'Short Description',
      required: true,
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Full Description',
    },
    {
      name: 'features',
      type: 'array',
      label: 'Features / What\'s Included',
      fields: [
        { name: 'feature', type: 'text', label: 'Feature', required: true },
      ],
    },
    {
      name: 'process',
      type: 'array',
      label: 'Work Process Steps',
      fields: [
        { name: 'step', type: 'number', label: 'Step Number', required: true },
        { name: 'title', type: 'text', label: 'Step Title', required: true },
        { name: 'description', type: 'textarea', label: 'Description' },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Service Image',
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
