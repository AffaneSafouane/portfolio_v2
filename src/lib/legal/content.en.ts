import { legalConfig } from './config';
import type { LegalContent, LegalPart } from './content.types';

const { editor, host, upstash } = legalConfig;
const mail = { kind: 'link', label: editor.email, href: `mailto:${editor.email}` } as const;
const strong = (text: string) => ({ kind: 'strong', text } as const);
const code = (text: string) => ({ kind: 'code', text } as const);
const link = (label: string, href: string) => ({ kind: 'link', label, href, newTab: true } as const);
const pageLink = (page: 'legal' | 'privacy', label: string) => ({ kind: 'page-link', page, label, newTab: true } as const);
const paragraph = (...parts: LegalPart[]) => ({ kind: 'paragraph', parts } as const);
const hostAddressEn = host.address.replace('États-Unis', 'United States');
const upstashCountryEn = upstash.country === 'Irlande' ? 'Ireland' : upstash.country;

export const legalContentEn: LegalContent = {
  notice: {
    title: 'Legal notice',
    description: 'Legal information about the publisher, hosting and content of Safouane Affane’s portfolio.',
    updatedAt: '2026-12-02',
    updatedLabel: 'Last updated',
    tocLabel: 'Contents',
    tocAriaLabel: 'Legal notice contents',
    sections: [
      {
        id: 'editeur', title: '1. Publisher and activity', blocks: [
          {
            kind: 'definitions', items: [
              { label: 'Publisher', value: [`${editor.name} - individual entrepreneur (French legal status: ${editor.status}), operating under the French micro-enterprise regime`] },
              { label: 'Registration', value: ['Liberal professional activity registered with the French National Business Register (Registre national des entreprises, RNE), exempt from registration with the French Trade and Companies Register (RCS).'] },
              { label: 'SIREN (French business identifier)', value: [editor.siren] },
              { label: 'SIRET (French establishment identifier)', value: [editor.siret] },
              { label: 'VAT', value: ['VAT not applicable under Article 293 B of the French General Tax Code (CGI) - French small-business VAT exemption (franchise en base de TVA).'] },
              ...(editor.address ? [{ label: 'Publisher address', value: [editor.address] }] : []),
              ...(editor.phone ? [{ label: 'Publisher phone', value: [{ kind: 'link' as const, label: editor.phone, href: `tel:${editor.phone}` }] }] : []),
            ],
          },
          paragraph('This portfolio presents a career path, projects and skills to recruiters and business clients. IT services are offered exclusively to professionals (B2B). No prices, online sales or online payments are offered.'),
        ],
      },
      { id: 'publication', title: '2. Publication director', blocks: [paragraph(`Publication director: ${editor.name}.`)] },
      { id: 'hebergement', title: '3. Hosting', blocks: [paragraph(`The site is hosted by ${host.name}, ${hostAddressEn}. `, link('Contact Vercel', host.contactUrl), '.')] },
      { id: 'contact', title: '4. Contact', blocks: [paragraph('For questions about the site or its content, contact ', mail, '.')] },
      {
        id: 'propriete-intellectuelle', title: '5. Intellectual property', blocks: [
          paragraph(`The architecture, source code, text and screenshots of the work shown belong to ${editor.name}, subject to applicable contracts, licenses and third-party rights. Reproducing or reusing them requires prior permission unless a license or legal exception applies.`),
          paragraph('The names, trademarks, logos and content relating to the companies and clients mentioned, including Le 28, DT Compagnie, SCI DINE, SARL JAMES and SPIE ICS, remain the property of their respective owners.'),
          paragraph('The monogram and graphic frame currently displayed on this site were prepared by the publisher. Future sprites may be created or retouched with digital assistance. Third-party contributions remain subject to their own contracts, licenses and rights; the publisher does not claim exclusive copyright over those contributions.'),
        ],
      },
      { id: 'donnees-personnelles', title: '6. Personal data and trackers', blocks: [paragraph('The contact form uses Cloudflare Turnstile to limit spam. Data processing, providers, retention periods, rights and information on trackers are detailed in the ', pageLink('privacy', 'privacy policy'), '.')] },
    ],
  },
  privacy: {
    title: 'Privacy policy',
    description: 'Data processed by this portfolio, service providers, retention periods and individual rights.',
    updatedAt: '2026-11-27',
    updatedLabel: 'Last updated',
    tocLabel: 'Contents',
    tocAriaLabel: 'Privacy policy contents',
    intro: 'This page explains how data sent through the contact form and technical data needed to operate the site are processed.',
    sections: [
      { id: 'responsable', title: 'Data controller', blocks: [paragraph(`${editor.name}, individual entrepreneur (French legal status: ${editor.status}), SIRET ${editor.siret}. For questions or to exercise your rights, write to `, mail, '. Other identifying details appear in the ', pageLink('legal', 'legal notice'), '.')] },
      {
        id: 'donnees', title: 'Data collected', blocks: [
          paragraph('The form asks for your name, email address, subject and message. All four fields are required to send and handle your request; without them, the form cannot be submitted. Do not include unnecessary sensitive information in your message.'),
          paragraph('Technical data may also be processed when you visit or submit the form: IP address, request headers, browser type and security signals. Cloudflare Turnstile issues a token that the server verifies before sending the message. The IP address is used to limit attempts, while a cryptographic fingerprint of the email address and message helps prevent duplicates in Upstash Redis.'),
        ],
      },
      {
        id: 'finalites', title: 'Purposes and legal bases', blocks: [
          { kind: 'list', items: [
            ['Responding to questions and recruitment inquiries: legitimate interest in communicating with people who contact the publisher (GDPR Article 6(1)(f)).'],
            ['Considering a request for professional services: pre-contractual steps requested by the data subject where applicable (GDPR Article 6(1)(b)); otherwise, legitimate interest in responding to a representative of an organization (Article 6(1)(f)).'],
            ['Protecting the form and site against abuse, limiting submission frequency and filtering duplicate messages: legitimate interest in service security (GDPR Article 6(1)(f)).'],
          ] },
          paragraph('The form is not used for online sales or automatic newsletter sign-ups.'),
        ],
      },
      {
        id: 'prestataires', title: 'Recipients and service providers', blocks: [
          paragraph('The publisher receives inquiries. The following providers are involved only in the steps needed to operate the site and contact form:'),
          { kind: 'list', items: [
            [strong(host.name), ' (United States) hosts the site and runs the function that receives the form. The Paris function region (', code('cdg1'), ') is planned; it is not represented here as already active.'],
            [strong('Cloudflare, Inc.'), ' (United States) provides Turnstile for spam protection and Cloudflare Email Routing to forward messages sent to the professional alias. These services have separate roles.'],
            [strong(upstash.name), ' (United States) provides Redis in region ', code(upstash.region), ` (${upstashCountryEn}) for rate limiting and submission deduplication.`],
            [strong('Resend'), ', operated by Plus Five Five, Inc. (United States), sends contact form messages to the publisher’s professional address.'],
            [strong('Proton Mail'), ', operated by Proton AG (Switzerland), hosts the inbox in which the publisher keeps correspondence.'],
          ] },
        ],
      },
      {
        id: 'transferts', title: 'Locations and transfers', blocks: [
          paragraph('The declared Redis region is in Ireland, but Upstash is a US company and other technical processing may take place outside the European Economic Area. Vercel, Cloudflare and Resend are also US companies. Depending on the provider and service, their public documentation describes participation in the EU-US Data Privacy Framework and standard contractual clauses: ', link('Vercel', 'https://vercel.com/security'), ', ', link('Cloudflare', 'https://www.cloudflare.com/trust-hub/gdpr/'), ', ', link('Upstash', 'https://upstash.com/trust/dpa.pdf'), ' and ', link('Resend', 'https://resend.com/security/gdpr'), '. Whether those safeguards apply depends on the entities and plans involved.'),
          paragraph('Switzerland, where Proton AG is based, benefits from a European Commission adequacy decision. You may ask for details about applicable safeguards at ', mail, '.'),
        ],
      },
      {
        id: 'durees', title: 'Retention periods', blocks: [
          { kind: 'list', items: [
            ['Correspondence received in Proton Mail is kept for ', strong('12 months after the last contact'), ', then manually deleted by the publisher. A contractual file may be subject to a different statutory retention period.'],
            ['On Resend’s Free plan, sent emails and their logs are kept for ', strong('30 days'), ', according to that service’s terms.'],
            ['Upstash rate limiting uses a ten-minute sliding window with automatic expiry of temporary data; the SHA-256 fingerprint of the email address and message expires after five minutes. That fingerprint is pseudonymized and remains personal data.'],
            ['Logs and technical data held by other providers follow their own retention policies; the twelve-month Proton Mail inbox period does not apply to them.'],
          ] },
        ],
      },
      {
        id: 'traceurs', title: 'Trackers and spam protection', blocks: [
          paragraph('The site does not include advertising trackers. On the contact page, Turnstile analyzes technical signals needed to detect abuse and issues a temporary token. Cloudflare says its widget issues a single-use token by default; a pre-clearance cookie, ', code('cf_clearance'), ', is added only if that option is enabled in Cloudflare’s configuration. The actual widget settings must be checked in the dashboard and browser. Read Cloudflare’s information about ', link('Turnstile', 'https://www.cloudflare.com/turnstile-privacy-policy/'), ' and ', link('pre-clearance', 'https://developers.cloudflare.com/cloudflare-challenges/concepts/clearance/'), '.'),
        ],
      },
      {
        id: 'droits', title: 'Your rights', blocks: [
          paragraph('You may request access to your data, rectification, erasure where provided by the GDPR, restriction of processing and, where the conditions are met, portability. You may object to processing based on legitimate interest. Write to ', mail, '. A response is normally provided within one month, subject to the extensions allowed by the GDPR.'),
          paragraph('If you believe your rights have not been respected, you may lodge a complaint with the French Data Protection Authority (', link('CNIL', 'https://www.cnil.fr/fr/plaintes'), ').'),
        ],
      },
    ],
  },
};
