import { RootLayout } from '@payloadcms/next/layouts'
import config from '@payload-config'
import { importMap } from './importMap'
import { serverFunction } from './actions'
import './payload-base.css'
// @ts-ignore — pre-compiled Payload admin component styles
import '@payloadcms/next/css'

export default async function PayloadLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <RootLayout config={config} importMap={importMap} serverFunction={serverFunction as any}>
      {children}
    </RootLayout>
  )
}
