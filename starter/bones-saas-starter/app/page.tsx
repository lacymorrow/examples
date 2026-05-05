import { Page, Text, Link, List } from '@vercel/examples-ui'

export default function Home() {
  return (
    <Page className="flex flex-col gap-12">
      <section className="flex flex-col gap-6">
        <Text variant="h1">Bones SaaS Starter</Text>
        <Text>
          A production-ready Next.js SaaS starter with built-in authentication,
          payments, CMS, AI integration, and 100+ components. Launch your SaaS
          in 30 seconds.
        </Text>
      </section>

      <section className="flex flex-col gap-3">
        <Text variant="h2">Included Features</Text>
        <List>
          <li>Auth.js authentication with Discord, GitHub, and Google</li>
          <li>Lemon Squeezy payment processing</li>
          <li>Payload CMS with Builder.io visual editor</li>
          <li>OpenAI and Anthropic AI integration</li>
          <li>100+ Shadcn/UI and Radix components</li>
          <li>Drizzle ORM with PostgreSQL</li>
          <li>tRPC end-to-end typesafe APIs</li>
          <li>PostHog and Vercel Analytics</li>
          <li>Resend transactional email</li>
        </List>
      </section>

      <section className="flex flex-col gap-3">
        <Text variant="h2">Getting Started</Text>
        <Text>
          Clone the{' '}
          <Link href="https://github.com/shipkit-io/bones" target="_blank">
            Bones repository
          </Link>{' '}
          and deploy it to Vercel with one click. See the{' '}
          <Link href="https://bones.sh" target="_blank">
            live demo
          </Link>{' '}
          to explore the full feature set.
        </Text>
      </section>
    </Page>
  )
}
