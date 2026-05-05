import type { ReactNode } from 'react'
import { Layout, getMetadata } from '@vercel/examples-ui'
import '@vercel/examples-ui/globals.css'

export const metadata = getMetadata({
  title: 'Bones SaaS Starter',
  description: 'Production-ready Next.js SaaS starter with auth, payments, CMS, and 100+ components.',
})

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Layout path="starter/bones-saas-starter">{children}</Layout>
      </body>
    </html>
  )
}
