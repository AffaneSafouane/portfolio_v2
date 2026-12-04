import type { TranslatedProject } from './types';

export const dtCompagnieEn = {
  title: 'DT Compagnie - Textile e-commerce and DTF customization',
  summary: 'A WooCommerce platform developed at a company during my professional bachelor\'s degree. I took over an existing build, integrated textile customization and automated production and delivery rules.',
  lead: 'A store for custom textiles and DTF transfer sheets that turns manual quote requests into an ordering and production workflow.',
  sections: [
    { title: 'Purpose and features', blocks: [
      'The DT Compagnie platform sells custom textiles and DTF transfer sheets to consumers and businesses. In production since September 2026, it replaces much of the manual quoting process. Its catalog handles sizes, colors, SKUs, volume pricing, size guides and predictive search.',
      ['Customize up to five areas of a garment with a live preview and export production files at 300 DPI.', 'Compose long DTF transfer sheets and send usable files to the workshop.', 'Calculate packaging and delivery rates from weight, volume and length, then generate B2B invoices with SIRET and VAT checks.'],
    ] },
    { title: 'Context and my role', blocks: [
      'I was the sole full-stack developer on this company project during my French professional bachelor\'s degree (Licence professionnelle). I took over an unfinished WooCommerce build, designed the catalog and initial automations in spring 2026, then reworked the technical foundation, added tests and supported the September launch. I also wrote documentation, trained the workshop team and maintained the product as it evolved.',
      'Budget and schedule required commercial plugins alongside custom rules missing from the standard product. A critical vulnerability led us to remove Fancy Product Designer and switch to Lumise. The final site runs on Hostinger shared hosting with Cloudflare and LiteSpeed Cache; deployments are still manual, without a CI/CD pipeline.',
    ] },
    { title: 'System architecture', blocks: [
      'The foundation combines WordPress, WooCommerce, PHP and JavaScript with Roots Bedrock. Bedrock separates WordPress core from application content and makes configuration and Composer dependencies more predictable. An Astra child theme groups business code by domain: Lumise customization, shipping, B2B validation, WooCommerce UI and search. Plugin fixes are distributed through composer-patches instead of being applied only by hand.',
      'The local Docker Compose environment includes the application, MariaDB, Redis, phpMyAdmin and Stripe CLI for webhooks. Lumise manages print areas and exports; Build a Gang Sheet assembles DTF sheets; Stripe processes payments. Python and PHP scripts automate supplier image imports, variants and metadata needed by the configurator.',
      'The shipping engine combines textile volume, linear DTF sheet length and packaging tare. Rules exclude carriers incompatible with a shipment weight or dimensions. The B2B flow validates business identifiers and sends the necessary information to PDF invoices.',
      { placement: 'Lumise configurator showing a red T-shirt, its print area and an image placed on the front.', alt: 'DT Compagnie textile configurator with a customized red T-shirt' },
    ] },
    { title: 'Development approach', blocks: [
      'I gradually migrated a conventional WordPress installation to Bedrock and Docker, then isolated business rules in independent PHP modules. Supplier imports are reproducible through scripts; Lumise changes are applied through a documented Composer patch. This setup helps maintain a store that depends on several third-party plugins.',
      'The Pest PHP suite covers configurator calculations, shipping, inventory, B2B validation, search, checkout and workshop access; Laravel Pint handles formatting. I also exposed two Lumise business tools through the WordPress capabilities API and an MCP adapter, limited to users with WooCommerce management permission. Handover included technical documentation and workshop training.',
    ] },
    { title: 'Technical challenges', blocks: [
      'Separating the preview from the 300 DPI export',
      'Lumise linked the visible editing area to its physical resolution: a correct preview could produce a file too small for printing. I calculated pixel area and centimeter dimensions independently from actual product measurements, then synchronized variant metadata. The update passes through several URL, JSON and Base64 encoding layers.',
      'I also extended the configurator to five sides and fixed a Fabric.js export that cropped hidden sides: masks are suspended during capture and restored in a cleanup block. For order emails, a PNG transparency check excludes uncustomized sides while keeping the correct indices between captures and files.',
      'Choosing compatible packaging and carriers',
      'Weight-only pricing underestimated bulky textile orders and long DTF sheets. The algorithm adds textile volumes and sheet lengths, distinguishes small flat DTF orders from mixed parcels, and selects packaging by size band. It adds packaging tare before filtering Mondial Relay, Chronopost, Lettre Verte and Colissimo against their weight and dimension limits.',
      { placement: 'First delivery step: a cart with two textile products and demonstration quantities.', alt: 'DT Compagnie cart containing two demonstration textile products' },
      { placement: 'Second delivery step: a vertical summary of carriers and their rates.', alt: 'Delivery options and rates in the DT Compagnie cart total' },
    ] },
    { title: 'Results and lessons', blocks: [
      'What I learned',
      'I learned to take over an incomplete e-commerce platform, assess a dependency with a security risk and organize maintainable WordPress code. Printing, PNG, logistics and invoicing challenges led me to turn physical and business constraints into deterministic, testable calculations. Training the workshop also showed me how the product was used after delivery.',
      'What I would improve',
      'I would add CI to run Pest and Pint before automated delivery to Hostinger; deployment is currently manual. Longer term, a dedicated frontend configurator could communicate with the e-commerce backend and reduce reliance on internal patches to commercial plugins.',
    ] },
  ],
} satisfies TranslatedProject;
