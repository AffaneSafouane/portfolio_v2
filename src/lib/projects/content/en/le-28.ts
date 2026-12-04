import type { TranslatedProject } from './types';

export const le28En = {
  title: 'Le 28 - Click & Collect and catering orders',
  summary: 'A restaurant client project started with a team and later taken over and expanded independently. The platform combines online orders, collection, payment and management tools for the owner.',
  lead: 'A live application for a restaurant in Villejuif: customers place orders or request catering, while the team manages products, stock and orders.',
  sections: [
    { title: 'Purpose and features', blocks: [
      'Le 28 is a Click & Collect and catering request platform launched in July 2026. It brings together a menu and product pages, stock, collection slots, basket, Stripe or on-site payment, order tracking, customer accounts and administration.',
      ['For customers: browse the menu, order from a product page, choose a collection slot and pay online or on site.', 'For the restaurant: manage products, orders, users, the catering menu, menu visuals and new-order alerts.', 'For catering customers: explore the offer and send a quote request through a spam-protected form.'],
    ] },
    { title: 'Context and my role', blocks: [
      'This was a commission from a real restaurant. It began as a three-person academic project: Tharsan coordinated the project and developed stock and slot reservations, payments, authentication and deployment; Loïc led the design and much of the customer-facing site and order dashboard; I initially worked on content, quality and several screens.',
      'In this first phase, I designed mockups for key pages, built the Catering and Contact pages and quote form, wrote product descriptions and SEO copy, then tested the form, payment and compliance flows.',
      'I later took sole responsibility for a codebase largely written by my teammates. I expanded product pages, the PDF catering menu, PNG menu exports, Web Push notifications, admin and customer accounts, email recipients and Stripe refunds. I also stabilized end-to-end tests and addressed security and interface fixes.',
      ['A canceled order may still receive a late payment confirmation: local state and refunds must remain reconcilable.', 'Alerts must reach both open interfaces and subscribed devices without blocking order confirmation.', 'Menu exports must remain readable in four sizes and on different devices.'],
    ] },
    { title: 'System architecture', blocks: [
      'The app uses Next.js App Router, React, TypeScript and Tailwind. PostgreSQL and Prisma hold products, accounts, orders, collection slots, settings and Stripe events. Better Auth separates customer email-code sign-in from administrator password and role-based access; protected routes check permissions, with rate limits adding another layer of security.',
      'Stripe Payment Element and webhooks handle payments. Cloudflare R2 stores media, Resend and React Email handle messages, while Web Push/VAPID and SSE carry new-order alerts. The code separates pages and routes in app/, business rules and integrations in lib/, UI components in components/ and email templates in emails/. Vercel hosts the service; E2E tests use their own PostgreSQL Docker database.',
      { placement: 'Active orders in the Le 28 administration, with status filters and demonstration data.', alt: 'Le 28 administration showing active orders and their statuses' },
    ] },
    { title: 'Development approach', blocks: [
      'The first phase used a shared repository, explicit ownership of tasks, dedicated branches, pull requests and functional acceptance testing. On taking over, I needed to understand the original decisions and interactions between payments, orders, notifications and administration before changing areas I had not built.',
      'The project uses a design document, workstream specifications and code conventions. GitHub Actions CI runs reproducible installation, Prisma generation, a security audit, ESLint, TypeScript, Vitest and the build, then Playwright against an isolated database and simulated Stripe server. Critical paths include webhooks and menu generation.',
    ] },
    { title: 'Technical challenges', blocks: [
      'Refunding correctly after cancellation',
      'A payment_intent.succeeded event could arrive after an order was canceled. A deferred refund might never retry if the webhook had already been marked as processed. I moved the refund into request handling, kept an idempotency key, checked already accepted refunds and returned a temporary error if Stripe failed. Replaying the webhook can then resume without restoring stock and the collection slot twice; signed-webhook tests cover these cases.',
      'Alerting multiple tabs and devices',
      'SSE alone notified only open admin interfaces; a counter could miss or repeat an alert after reconnection. I added Web Push subscriptions tied to admin sessions and a lookup of recent confirmations by ID. IndexedDB and BroadcastChannel coordinate tabs, with per-device display acknowledgment before a push delivery is removed. Alerts are sent after confirmation without delaying checkout.',
      { placement: 'Le 28 dashboard with counters, orders to process and a new-order notification.', alt: 'Le 28 dashboard with a new-order notification at the bottom of the screen' },
      'Exporting a complete menu in four formats',
      'Descriptions and footers were cropped because pagination relied on estimated heights and fixed-height cards. Cards now follow their content; actual DOM measurements determine pagination after fonts load. Playwright tests check PNG output in all four formats.',
      { placement: 'Le 28 menu export interface previewing the square 1:1 format.', alt: 'Preview of the square Le 28 menu in the export tool' },
      { placement: 'Le 28 menu export interface previewing the portrait 4:5 format; the full screenshot is landscape.', alt: 'Preview of the portrait Le 28 menu in the export tool' },
    ] },
    { title: 'Results and lessons', blocks: [
      'What I learned',
      'This project taught me to work with a team on a product delivered to a client, then independently take over code I did not fully know. I strengthened my practice of reviews, CI and E2E tests, and of diagnosing payment, alert and rendering incidents in production. Taking over also required documenting decisions to keep the project maintainable.',
      'What I would improve',
      'I would address asynchronous payment cases earlier - replay, network failure and concurrent refunds - along with menu rendering constraints across sizes and fonts. I would also keep the design document updated after each major change. Automated Web Push tests cannot replace a check on the restaurant owner’s iOS device.',
    ] },
  ],
} satisfies TranslatedProject;
