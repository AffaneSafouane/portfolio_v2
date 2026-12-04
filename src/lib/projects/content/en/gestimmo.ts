import type { TranslatedProject } from './types';

export const gestimmoEn = {
  title: 'GestImmo - Property management for landlords',
  summary: 'A property management application I built independently for a client during an internship. It brings properties, leases, payments and documents together, with a payment allocation engine.',
  lead: 'A tool that replaces manual tracking of rent, prorated charges and arrears with a coherent view of properties, leases and receipts.',
  sections: [
    { title: 'Purpose and features', blocks: [
      'GestImmo is a web application for independent landlords. Commissioned by SCI DINE, it lets one account manage several landlord profiles and their properties. An MVP was delivered in eight weeks as a restricted Private Alpha for the manager to review, then expanded over several iterations.',
      ['Manage properties, tenants, residential or commercial leases, images and occupancy.', 'Record payments, allocate them chronologically or to a selected period, and track partial payments, arrears and credits.', 'Generate payment notices, partial payment receipts and rent receipts according to the amount covered, then download or email them.'],
    ] },
    { title: 'Context and my role', blocks: [
      'I developed the application independently during an internship in my French professional bachelor\'s degree (Licence professionnelle), from gathering requirements and designing Figma mockups to data modeling, implementation, tests and acceptance discussions. The initial request concerned several SCI property companies and other entities managed from one account, with rules varying by lease.',
      ['A partial payment produces an acknowledgment; a full rent receipt is issued only when the period is covered. Documents separate rent from service charge provisions.', 'Each user selects an active landlord profile; every protected operation checks the session and whether the property, lease or document belongs to that profile.', 'Correcting a lease must not erase a payment or rewrite accounting history. Sending a payment notice alone does not count as payment.'],
    ] },
    { title: 'System architecture', blocks: [
      'The frontend and server use Next.js App Router, React and TypeScript. PostgreSQL, Prisma and Zod support data and validation; Better Auth manages sessions, while Turnstile and Upstash protect exposed flows. Documents are generated with React PDF, stored in Cloudflare R2 and sent with Resend. Vercel hosts the service and runs scheduled jobs.',
      'The model distinguishes User, a technical account, from Owner, the active legal entity. Property, Tenant and Lease belong to an owner. Receipt represents a monthly period and retains financial snapshots; Payment records money received, and PaymentAllocation distributes it across periods. A payment can therefore cover several months, or a month can receive several payments.',
      'Server Actions are organized by domain and pass through authentication and ownership guards. Proration, overlapping leases, status, allocation and amount calculations live in a separate business layer. Payments and their allocations are written together in a Prisma Serializable transaction. PDFs are created in memory and uploaded to R2; download links are temporary.',
      { placement: 'GestImmo lease page with rent indicators, a property, tenant and fictional contract details.', alt: 'GestImmo lease page showing balances and contractual information' },
      { placement: 'Preview of a generated rent receipt for a paid period, with fictional landlord, tenant and amounts.', alt: 'GestImmo rent receipt detailing rent, service charges and payment' },
    ] },
    { title: 'Development approach', blocks: [
      'I documented requirements and business invariants in planning and specification files, designed mobile and desktop views in Figma, and split the MVP and later iterations into tickets. Zod validation, per-landlord access checks and tests written before changes guard the Server Actions.',
      'Vitest and React Testing Library cover proration, rounding, overlapping leases, snapshots, FIFO allocation, archiving, transactions, isolation between landlords and sessions. Accounting data scenarios reproduce business cases. I also used coding agents under written conventions, then reviewed their changes and verified them through tests and types.',
    ] },
    { title: 'Technical challenges', blocks: [
      'Reconciling an amended lease with recorded payments',
      'Changing lease dates or amounts retroactively can shift monthly periods already generated. I separated empty periods, which can be recalculated or deleted, from accounted periods that retain their snapshots. If a paid period falls outside the lease dates, it is logically archived and remains exportable. Issuing a payment notice alone no longer freezes a period. Already deleted or archived IDs are excluded from PDF invalidation to avoid a Prisma error during termination.',
      'Allocating payments without losing an audit trail',
      'Chronological FIFO or targeted allocation ties each payment to one or more periods, accounting for partial payments, previous balances and carried credits. Amounts are rounded to cents in the business layer, and related writes are persisted together in an isolated transaction.',
      { placement: 'Payment entry form with an option to allocate funds to earlier arrears first.', alt: 'GestImmo payment form with a FIFO allocation option' },
      'Cleaning up an orphaned session',
      'After resetting the database in development, a leftover cookie could pass an initial filter but cause session resolution to fail. A proxy-level check and cleanup route clear those cookies before redirecting pages. For Server Actions, a client wrapper clears the session after an authentication error and starts full navigation without replacing a React Flight response with JSON.',
    ] },
    { title: 'Results and lessons', blocks: [
      'What I learned',
      'I led a product from requirements and MVP priorities through interface design, acceptance and later changes with a client. Above all, I learned to turn accounting and temporal rules into testable invariants, isolate data belonging to multiple landlords, and connect document generation, storage and communication.',
      'What I would improve',
      'Monetary columns still use Float; I would migrate them to Decimal to secure intermediate database calculations. I would add CI and Playwright tests for payments and rent receipts, along with isolated preview databases. Lease contract generation and some document correction flows remain planned changes, not delivered features.',
    ] },
  ],
} satisfies TranslatedProject;
