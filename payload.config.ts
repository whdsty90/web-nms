import path from 'path'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { pushDevSchema } from '@payloadcms/drizzle'
import sharp from 'sharp'

import { Services } from './src/cms/collections/Services'
import { Portfolio } from './src/cms/collections/Portfolio'
import { BlogPosts } from './src/cms/collections/BlogPosts'
import { Testimonials } from './src/cms/collections/Testimonials'
import { TeamMembers } from './src/cms/collections/TeamMembers'
import { Media } from './src/cms/collections/Media'
import { Users } from './src/cms/collections/Users'
import { SiteSettings } from './src/cms/globals/SiteSettings'
import { HeroContent } from './src/cms/globals/HeroContent'
import { CompanyStats } from './src/cms/globals/CompanyStats'
import { TrustedBy } from './src/cms/globals/TrustedBy'
import { CTAContent } from './src/cms/globals/CTAContent'

export default buildConfig({
  onInit: async (payload) => {
    if (process.env.PAYLOAD_DB_PUSH === 'true') {
      try {
        payload.logger.info('Running database schema push...')
        process.env.PAYLOAD_FORCE_DRIZZLE_PUSH = 'true'
        await pushDevSchema(payload.db as Parameters<typeof pushDevSchema>[0])
        payload.logger.info('Schema push complete.')
      } catch (err) {
        payload.logger.error({ err }, 'Schema push failed')
      }
    }
  },
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '— NMS Admin',
    },
  },
  collections: [
    Users,
    Media,
    Services,
    Portfolio,
    BlogPosts,
    Testimonials,
    TeamMembers,
  ],
  globals: [SiteSettings, HeroContent, CompanyStats, TrustedBy, CTAContent],
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET || 'dev-secret-change-in-production',
  typescript: {
    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString:
        process.env.DATABASE_URI ||
        'postgresql://nms_user:nms_dev_password_2024@localhost:5432/nms_website',
    },
    migrationDir: './src/cms/migrations',
  }),
  sharp,
})
