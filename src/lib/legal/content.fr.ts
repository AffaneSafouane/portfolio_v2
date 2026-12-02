import { legalConfig } from './config';
import type { LegalContent, LegalPart } from './content.types';

const { editor, host, upstash } = legalConfig;
const mail = { kind: 'link', label: editor.email, href: `mailto:${editor.email}` } as const;
const strong = (text: string) => ({ kind: 'strong', text } as const);
const code = (text: string) => ({ kind: 'code', text } as const);
const link = (label: string, href: string) => ({ kind: 'link', label, href, newTab: true } as const);
const pageLink = (page: 'legal' | 'privacy', label: string) => ({ kind: 'page-link', page, label, newTab: true } as const);
const paragraph = (...parts: LegalPart[]) => ({ kind: 'paragraph', parts } as const);

export const legalContentFr: LegalContent = {
  notice: {
    title: 'Mentions légales',
    description: 'Informations légales sur l’éditeur, l’hébergement et les contenus du portfolio de Safouane Affane.',
    updatedAt: '2026-12-02',
    updatedLabel: 'Dernière mise à jour',
    tocLabel: 'Sommaire',
    tocAriaLabel: 'Sommaire des mentions légales',
    sections: [
      {
        id: 'editeur', title: '1. Éditeur et activité', blocks: [
          {
            kind: 'definitions', items: [
              { label: 'Éditeur', value: [`${editor.name} - ${editor.status} (micro-entreprise)`] },
              { label: 'Immatriculation', value: ['Activité libérale immatriculée au Registre national des entreprises (RNE), dispensée d’immatriculation au RCS.'] },
              { label: 'SIREN', value: [editor.siren] },
              { label: 'SIRET', value: [editor.siret] },
              { label: 'TVA', value: ['TVA non applicable, art. 293 B du CGI (franchise en base de TVA).'] },
              ...(editor.address ? [{ label: 'Adresse de l’éditeur', value: [editor.address] }] : []),
              ...(editor.phone ? [{ label: 'Téléphone de l’éditeur', value: [{ kind: 'link' as const, label: editor.phone, href: `tel:${editor.phone}` }] }] : []),
            ],
          },
          paragraph('Ce portfolio présente un parcours, des projets et des compétences à des recruteurs et à des clients professionnels. Les prestations informatiques sont destinées exclusivement aux professionnels (B2B). Aucun prix, vente ou paiement en ligne n’est proposé.'),
        ],
      },
      { id: 'publication', title: '2. Direction de la publication', blocks: [paragraph(`Directeur de la publication : ${editor.name}.`)] },
      { id: 'hebergement', title: '3. Hébergement', blocks: [paragraph(`Le site est hébergé par ${host.name}, ${host.address}. `, link('Contacter Vercel', host.contactUrl), '.')] },
      { id: 'contact', title: '4. Contact', blocks: [paragraph('Pour toute question concernant le site ou son contenu : ', mail, '.')] },
      {
        id: 'propriete-intellectuelle', title: '5. Propriété intellectuelle', blocks: [
          paragraph(`L’architecture, le code source, les textes et les captures d’écran des réalisations présentées appartiennent à ${editor.name}, sous réserve des contrats, licences et droits de tiers applicables. Leur reproduction ou réutilisation nécessite une autorisation préalable, sauf licence accordée ou exception prévue par la loi.`),
          paragraph('Les noms, marques, logos et contenus liés aux entreprises et clients cités, notamment Le 28, DT Compagnie, SCI DINE, SARL JAMES et SPIE ICS, demeurent la propriété de leurs titulaires respectifs.'),
          paragraph('Le monogramme et le cadre graphique actuellement affichés sur ce site ont été préparés par l’éditeur. De futurs sprites pourront être créés ou retouchés avec une assistance numérique. Les apports de tiers restent soumis à leurs contrats, licences et droits propres ; l’éditeur ne revendique pas de droit d’auteur exclusif sur ces apports.'),
        ],
      },
      { id: 'donnees-personnelles', title: '6. Données personnelles et traceurs', blocks: [paragraph('Le formulaire de contact utilise Cloudflare Turnstile pour limiter le spam. Les traitements des données, les prestataires, les durées de conservation, les droits et les informations relatives aux traceurs sont détaillés dans la ', pageLink('privacy', 'politique de confidentialité'), '.')] },
    ],
  },
  privacy: {
    title: 'Politique de confidentialité',
    description: 'Données traitées par le portfolio, prestataires, durées de conservation et droits des personnes.',
    updatedAt: '2026-11-27',
    updatedLabel: 'Dernière mise à jour',
    tocLabel: 'Sommaire',
    tocAriaLabel: 'Sommaire de la politique de confidentialité',
    intro: 'Cette page explique comment les données envoyées par le formulaire de contact et les données techniques nécessaires au fonctionnement du site sont traitées.',
    sections: [
      { id: 'responsable', title: 'Responsable du traitement', blocks: [paragraph(`${editor.name}, ${editor.status}, SIRET ${editor.siret}. Pour une question ou l’exercice de vos droits : `, mail, '. Les autres informations d’identification figurent dans les ', pageLink('legal', 'mentions légales'), '.')] },
      {
        id: 'donnees', title: 'Données collectées', blocks: [
          paragraph('Le formulaire demande votre nom, votre adresse e-mail, l’objet et le contenu du message. Ces quatre champs sont obligatoires pour transmettre et traiter votre demande ; sans eux, le formulaire ne peut pas être envoyé. Ne transmettez pas d’information sensible inutile dans le message.'),
          paragraph('Lors de la visite ou de l’envoi, des données techniques peuvent aussi être traitées : adresse IP, en-têtes de requête, type de navigateur et signaux de sécurité. Cloudflare Turnstile produit un jeton vérifié par le serveur avant l’envoi. L’IP sert à limiter les tentatives et une empreinte cryptographique de l’e-mail et du message sert à éviter les doublons dans Upstash Redis.'),
        ],
      },
      {
        id: 'finalites', title: 'Finalités et bases légales', blocks: [
          { kind: 'list', items: [
            ['Répondre aux questions et sollicitations de recrutement : intérêt légitime à échanger avec les personnes qui contactent l’éditeur (article 6, paragraphe 1, f du RGPD).'],
            ['Étudier une demande de prestation professionnelle : mesures précontractuelles prises à la demande de la personne concernée lorsqu’elles s’appliquent (article 6, paragraphe 1, b) ; sinon, intérêt légitime à répondre à l’interlocuteur d’une organisation (article 6, paragraphe 1, f).'],
            ['Protéger le formulaire et le site contre les abus, limiter le débit et écarter les messages en double : intérêt légitime à assurer la sécurité du service (article 6, paragraphe 1, f).'],
          ] },
          paragraph('Le formulaire ne sert ni à vendre en ligne ni à inscrire automatiquement à une lettre d’information.'),
        ],
      },
      {
        id: 'prestataires', title: 'Destinataires et prestataires', blocks: [
          paragraph('L’éditeur reçoit les demandes. Les prestataires suivants interviennent seulement dans les étapes nécessaires au fonctionnement du site et du contact :'),
          { kind: 'list', items: [
            [strong(host.name), ' (États-Unis) héberge le site et exécute la fonction qui reçoit le formulaire. La région des fonctions Paris (', code('cdg1'), ') est prévue ; elle n’est pas présentée ici comme déjà active.'],
            [strong('Cloudflare, Inc.'), ' (États-Unis) fournit Turnstile pour le contrôle anti-spam et Cloudflare Email Routing pour le transfert des messages adressés à l’alias professionnel. Ces deux services ont des rôles distincts.'],
            [strong(upstash.name), ' (États-Unis) fournit Redis dans la région ', code(upstash.region), ` (${upstash.country}) pour la limitation de débit et la déduplication des envois.`],
            [strong('Resend'), ', exploité par Plus Five Five, Inc. (États-Unis), expédie le message du formulaire à l’adresse professionnelle de l’éditeur.'],
            [strong('Proton Mail'), ', exploité par Proton AG (Suisse), héberge la boîte de réception dans laquelle l’éditeur conserve les échanges.'],
          ] },
        ],
      },
      {
        id: 'transferts', title: 'Localisation et transferts', blocks: [
          paragraph('La région Redis déclarée est située en Irlande, mais Upstash est une société américaine et d’autres traitements techniques peuvent intervenir hors de l’Espace économique européen. Vercel, Cloudflare et Resend sont également des sociétés américaines. Leurs documents publics décrivent, selon le prestataire et le service, une adhésion au cadre UE-États-Unis de protection des données (Data Privacy Framework) et des clauses contractuelles types : ', link('Vercel', 'https://vercel.com/security'), ', ', link('Cloudflare', 'https://www.cloudflare.com/trust-hub/gdpr/'), ', ', link('Upstash', 'https://upstash.com/trust/dpa.pdf'), ' et ', link('Resend', 'https://resend.com/security/gdpr'), '. L’application de ces garanties dépend des entités et des offres concernées.'),
          paragraph('La Suisse, où se trouve Proton AG, bénéficie d’une décision d’adéquation de la Commission européenne. Vous pouvez demander des précisions sur les garanties applicables à ', mail, '.'),
        ],
      },
      {
        id: 'durees', title: 'Durées de conservation', blocks: [
          { kind: 'list', items: [
            ['Les échanges reçus dans Proton Mail sont conservés pendant ', strong('12 mois après le dernier contact'), ', puis supprimés manuellement par l’éditeur. Un dossier contractuel peut relever d’une durée légale distincte.'],
            ['Sur le plan Free de Resend, les e-mails envoyés et leurs journaux sont conservés ', strong('30 jours'), ', selon les conditions de ce service.'],
            ['Dans Upstash, la limitation de débit porte sur une fenêtre glissante de dix minutes avec expiration automatique des données temporaires ; l’empreinte SHA-256 de l’e-mail et du message expire après cinq minutes. Cette empreinte est pseudonymisée et reste une donnée personnelle.'],
            ['Les journaux et données techniques des autres prestataires suivent leurs propres politiques de conservation ; le délai de douze mois de la boîte Proton Mail ne leur est pas appliqué.'],
          ] },
        ],
      },
      {
        id: 'traceurs', title: 'Traceurs et contrôle anti-spam', blocks: [
          paragraph('Le site n’intègre pas de traceur publicitaire. Sur la page de contact, Turnstile analyse des signaux techniques nécessaires à la détection des abus et délivre un jeton temporaire. Cloudflare indique que son widget émet par défaut un jeton à usage unique ; un cookie de prévalidation ', code('cf_clearance'), ' n’est ajouté que si cette option est activée dans la configuration Cloudflare. Les paramètres effectifs du widget doivent être vérifiés dans le tableau de bord et en navigateur. Consultez les informations de Cloudflare sur ', link('Turnstile', 'https://www.cloudflare.com/turnstile-privacy-policy/'), ' et sur la ', link('prévalidation', 'https://developers.cloudflare.com/cloudflare-challenges/concepts/clearance/'), '.'),
        ],
      },
      {
        id: 'droits', title: 'Vos droits', blocks: [
          paragraph('Vous pouvez demander l’accès à vos données, leur rectification, leur effacement dans les cas prévus par le RGPD, la limitation du traitement et, lorsque les conditions sont remplies, leur portabilité. Vous pouvez vous opposer aux traitements fondés sur l’intérêt légitime. Écrivez à ', mail, '. Une réponse est apportée en principe dans un mois, sous réserve des prolongations prévues par le RGPD.'),
          paragraph('Si vous estimez que vos droits ne sont pas respectés, vous pouvez déposer une réclamation auprès de la ', link('CNIL', 'https://www.cnil.fr/fr/plaintes'), '.'),
        ],
      },
    ],
  },
};
