# Ticket 6 - Internationalisation FR/EN : spécification à valider

## Point de départ et périmètre

Les Tickets 1 à 5 ont livré sept pages françaises statiques (`/`, `/projects`, `/experiences`, `/tech-monitoring`, `/contact`, `/mentions-legales`, `/confidentialite`), six fiches publiques `/projects/[slug]`, `/feed.xml` et `/api/contact`. Les cinq PDF de `public/static/ressources/` ont été retirés. Le Ticket 6 conserve toutes les URL françaises, ajoute leurs équivalents anglais et traduit le contenu effectivement publié. Il ne réintroduit ni CV ni rapport PDF. Il ne change ni les faits juridiques, ni le contrat JSON du contact, ni la direction visuelle réservée au Ticket 7. Le canonical/hreflang exhaustif, le sitemap et le JSON-LD restent au Ticket 8.

Le dépôt n'a encore ni dictionnaire ni composant de page bilingue. `src/app/layout.tsx` émet `lang="en"` sur les pages françaises. Les contenus longs sont dans les pages, `src/lib/projects/content/`, `src/lib/experiences/catalog.ts`, `src/lib/monitoring/content.ts` et les pages légales. Le plan doit partir des interfaces réelles : `ProjectContent`, `getProjectContent(id)` et `getPublicProjects()` existent ; `ProjectCopy`, `projectCopyFr`, `getPublishedProjects()` et `ProjectDetailPage` n'existent pas.

## Routes et layouts

Supprimer `src/app/layout.tsx` seulement lors du basculement des pages. Créer deux layouts racine : `src/app/(fr)/layout.tsx` avec `<html lang="fr">` et `src/app/(en)/layout.tsx` avec `<html lang="en">`. Chacun importe `src/app/globals.css`, configure Inter et rend le même shell serveur avec Header et Footer localisés. Les groupes ne figurent pas dans les URL ; le passage entre layouts recharge le document. Garder `src/app/favicon.ico`, `src/app/api/contact/route.ts` et `src/app/feed.xml/route.ts` à la racine.

| Page ou flux | Fichier FR | Fichier EN |
|---|---|---|
| Accueil | `src/app/(fr)/page.tsx` | `src/app/(en)/en/page.tsx` |
| Projets | `src/app/(fr)/projects/page.tsx` | `src/app/(en)/en/projects/page.tsx` |
| Fiche | `src/app/(fr)/projects/[slug]/page.tsx` | `src/app/(en)/en/projects/[slug]/page.tsx` |
| Expériences | `src/app/(fr)/experiences/page.tsx` | `src/app/(en)/en/experiences/page.tsx` |
| Veille | `src/app/(fr)/tech-monitoring/page.tsx` | `src/app/(en)/en/tech-monitoring/page.tsx` |
| Contact | `src/app/(fr)/contact/page.tsx` | `src/app/(en)/en/contact/page.tsx` |
| Mentions légales | `src/app/(fr)/mentions-legales/page.tsx` | `src/app/(en)/en/legal/page.tsx` |
| Confidentialité | `src/app/(fr)/confidentialite/page.tsx` | `src/app/(en)/en/privacy/page.tsx` |
| RSS | `src/app/feed.xml/route.ts` | `src/app/(en)/en/feed.xml/route.ts` |

Les chemins publics français ne bougent pas. Les nouveaux chemins ont le préfixe `/en`, avec `/en/legal` et `/en/privacy` pour les pages légales. Les six slugs publics sont identiques et pré-rendus dans les deux langues ; une fiche inconnue ou non publique répond 404. Aucune redirection automatique par langue du navigateur ou cookie n'est prévue.

## Contrat de langue et de navigation

`src/lib/i18n/types.ts` définit `Locale = 'fr' | 'en'`, `PageId = 'home' | 'projects' | 'experiences' | 'tech-monitoring' | 'contact' | 'legal' | 'privacy'` et `Dictionary`. `src/lib/i18n/routing.ts` fournit `pathFor(locale, page)`, `projectPath(locale, slug)` et `getLocalizedPath(pathname, targetLocale, hash?)`. `pathFor` contient les correspondances explicites, dont les deux paires légales. `getLocalizedPath` reconnaît d'abord les fiches à partir de `getPublicProjects()`, puis les pages statiques. Un chemin inconnu ou un slug non public renvoie l'accueil cible. `projectPath` construit l'URL d'un slug issu du catalogue public ; la validation des slugs appartient au sélecteur et aux pages dynamiques.

Le sélecteur FR/EN figure dans le Header desktop et mobile, avec nom accessible, `aria-current` pour la langue active et cible navigable sans JavaScript. Il conserve la famille de page et le slug. Les ancres communes restent identiques dans les deux langues : six `ExperienceId`, sections des fiches, de la veille et des pages légales. Lors d'un clic, le sélecteur ajoute le fragment courant pour une route reconnue ; l'URL rendue côté serveur pointe déjà vers la page équivalente. Un chemin inconnu renvoie à l'accueil cible sans fragment. Il ne transpose pas de paramètres de formulaire ou de suivi. Les quatre aperçus de l'accueil lient `/experiences#<id>` ou `/en/experiences#<id>`.

## Dictionnaires et sources de contenu

`src/lib/i18n/fr.ts` et `en.ts` satisfont un même `Dictionary` ; `getDictionary(locale)` expose la copy des pages courtes et tous les libellés UI, boutons, ARIA, états de contact, RSS et metadata de base. Clés principales : `nav`, `footer`, `home`, `projects`, `projectDetail`, `experiences`, `monitoring`, `contact`, `legal`, `privacy`, `feed`, `metadata`. Les contenus longs sont dans des modules de domaine typés, lus par les composants serveur, pour éviter un dictionnaire monolithique :

- `src/lib/projects/catalog.ts` reste la liste unique des IDs, slugs, liens, technologies et chemins/dimensions de médias. Les six fichiers `src/lib/projects/content/*.ts` restent la version FR de `ProjectContent`. Ajouter une version EN complète par `ProjectId` et faire évoluer `getProjectContent(id, locale)`. Traduire aussi `alt`, `placement` et `caption` des médias de fiche et des couvertures, sans changer les fichiers image. Tester la parité des sections, médias, liens et faits.
- `src/lib/experiences/catalog.ts` conserve une seule liste de deux interventions et quatre stages, leurs IDs, dates ISO, ordre, `projectId` et les quatre IDs d'accueil. Extraire les champs textuels (`role`, `periodLabel`, `context`, `responsibilityAndMethod`, `outcome`, `highlights`, `homeSummary`, `projectLinkLabel`) en copies FR/EN complètes indexées par `ExperienceId`. Les cartes et la timeline continuent à utiliser `<time dateTime>` ; `getCaseStudyPath` reçoit la langue pour générer les liens de fiche. SARL JAMES reste une première brique backend indépendante de GestImmo.
- `src/lib/monitoring/sources.ts` et `rss.ts` restent uniques et côté serveur avec `revalidate: 3600`. Garder les IDs/URL des sections et références ; traduire titres, paragraphes, catégories de référence, état vide, dates et labels. Les titres des entrées RSS tierces restent originaux.
- `src/lib/legal/config.ts` reste la source unique d'identification et de prestataires. Les pages légales partagent structure sémantique, sections, ancres, date factuelle `2026-11-27`, liens de sources et conditions, avec copies FR/EN complètes. Aucune identification, durée, région, garantie de transfert ou configuration ne doit être déduite de la traduction.

Tout texte visible dans les composants partagés, les `aria-label`, les `alt` et les placeholders de développement est localisé. Employer le tiret simple `-` au lieu de `—` ou `–` dans les textes FR/EN publiés ; garder noms propres et marques. Les liens externes des fiches, de la veille, du Footer et des pages légales, ainsi que les liens vers les études de cas depuis les expériences et les liens croisés des pages légales qui s'ouvrent déjà dans un nouvel onglet, conservent `target="_blank" rel="noopener noreferrer"`. Les ancres et les aperçus d'expérience restent dans l'onglet courant.

## Traduction juridique et fidélité des faits

Rendre `Entrepreneur Individuel (EI)` par une expression descriptive telle que `individual entrepreneur (French legal status: Entrepreneur Individuel, EI)` ; ne pas l'assimiler à une société ou une LLC. Distinguer ce statut du régime de `micro-entreprise`. Rendre `franchise en base de TVA` par `French small-business VAT exemption (franchise en base de TVA)` et conserver l'article 293 B du Code général des impôts. Conserver `RNE`, `RCS`, `SIREN`, `SIRET`, `RGPD/GDPR`, `CNIL`, les références d'articles et numéros exacts, avec explication anglaise au premier emploi utile. Garder les noms Le 28, DT Compagnie, SCI DINE, SARL JAMES, SPIE ICS, Sorbonne Université, Ministère des Affaires étrangères et les lieux français ; une glose peut expliquer l'institution sans renommer l'employeur. Expliquer `Licence professionnelle`, `BTS SIO`, `SCI`, `SARL`, `SAS` ou `LMNP` si nécessaire, sans supposer une équivalence juridique étrangère. Les pages EN reproduisent les réserves existantes sur Vercel, Cloudflare, Upstash, Resend, Proton Mail, transferts, durées, Turnstile et réglages non vérifiés. La traduction n'est pas une nouvelle validation juridique.

Références de terminologie consultées : [service-public.fr sur l'EI](https://entreprendre.service-public.fr/vosdroits/F23571), [impots.gouv.fr sur la franchise en base de TVA](https://www.impots.gouv.fr/professionnel/questions/en-tant-que-micro-entrepreneur-puis-je-etre-redevable-de-la-tva) et [glossaire anglais-français de la CNIL](https://www.cnil.fr/en/english-french-glossary-data-protection). Ces sources éclairent les termes ; elles ne confirment pas les données d'identification de l'éditeur ni les réglages réels des prestataires.

## Contact, RSS et frontière serveur/client

`/api/contact` garde `fullName`, `email`, `subject`, `message`, `captchaToken`, les mêmes limites et les sept codes d'erreur : `invalid_request`, `captcha_invalid`, `captcha_unavailable`, `delivery_failed`, `server_unconfigured`, `rate_limited`, `duplicate_message`. Le client choisit les messages selon la langue. Le schéma Zod conserve une seule définition des règles avec messages de validation localisés pour le formulaire ; l'API ne dépend pas de phrases françaises comme contrat. La notice de confidentialité, la révélation d'email et les états Turnstile sont traduits. Les secrets et l'ordre Turnstile puis Resend ne changent pas.

`buildFeedXml(items, siteUrl)` reçoit aussi `locale` en conservant l'URL de base nécessaire aux liens absolus. Le flux EN émet `language=en`, canal et entrée éditoriale traduits, liens vers `/en/tech-monitoring`. Les mêmes entrées tierces, attributions, URL et titres originaux sont conservés. Les deux handlers utilisent le même agrégateur serveur. Le Header et le contact restent des îlots clients recevant seulement les chaînes nécessaires ; pages, contenus et layouts restent des Server Components par défaut.

## Acceptation

Vérifier l'accès direct aux 14 pages statiques, aux six fiches dans chaque langue, aux deux flux et aux 404. Contrôler `html lang`, metadata de base, navigation, fragments `#id`, liens externes, médias et absence de PDF publics. Vérifier FR/EN à 375 px et 1440 px, clavier et menu mobile. Tester flux valide et flux indisponible, XML des deux feeds, contact dans les deux langues avec les variables Turnstile/Resend appropriées ; un build ne démontre pas la livraison réelle. Exécuter `npm run test`, `npm run lint`, `npm run build` et, si utile, `npx tsc --noEmit --incremental false`. Aucune écriture applicative ne commence avant validation de ce cadrage.
