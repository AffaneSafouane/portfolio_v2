# Portfolio de Safouane Affane

Portfolio bilingue FR/EN de développeur full-stack web et mobile indépendant basé en Île-de-France. Le site présente des études de cas, des expériences professionnelles, une veille technologique et un formulaire de contact.

## Stack et installation

- Next.js 15 avec App Router, React 19 et TypeScript strict
- Tailwind CSS 4 et composants React dans `src/components/`
- npm et `package-lock.json`
- Hébergement prévu sur Vercel

Installer les dépendances avec `npm ci`, puis lancer `npm run dev`. Les commandes disponibles sont :

| Commande | Usage |
| --- | --- |
| `npm run dev` | Serveur de développement avec Turbopack |
| `npm run test` | Tests Vitest |
| `npm run lint` | ESLint |
| `npx tsc --noEmit --incremental false` | Vérification TypeScript indépendante |
| `npm run build` | Build de production avec Turbopack |
| `npm run verify:seo` | Contrôle des 26 HTML et des fichiers de découverte après un build |
| `npm run start` | Servir le build de production |

## Pages et contenu

Les layouts `src/app/(fr)/layout.tsx` et `src/app/(en)/layout.tsx` définissent respectivement `html lang="fr"` et `html lang="en"`. Les URL françaises restent à la racine et les URL anglaises commencent par `/en`.

| Français | English |
| --- | --- |
| `/` | `/en` |
| `/projects` | `/en/projects` |
| `/projects/[slug]` | `/en/projects/[slug]` |
| `/experiences` | `/en/experiences` |
| `/tech-monitoring` | `/en/tech-monitoring` |
| `/contact` | `/en/contact` |
| `/mentions-legales` | `/en/legal` |
| `/confidentialite` | `/en/privacy` |

Les dictionnaires de navigation et de metadata sont dans `src/lib/i18n/`. Le catalogue public et les fiches bilingues sont dans `src/lib/projects/`. La page expériences utilise `src/lib/experiences/`. La veille éditoriale et ses sources sont dans `src/lib/monitoring/`.

Les flux `/feed.xml` et `/en/feed.xml` sont générés par des Route Handlers. Les sources RSS sont agrégées côté serveur, avec revalidation horaire, déduplication et repli si une source ne répond pas. Les pages de veille offrent un lien d'abonnement visible et toutes les pages annoncent le flux de leur langue dans les métadonnées.

## SEO et origine publique

L'origine canonique de production est `https://safouane-affane.fr`. `src/lib/seo/siteUrl.ts` utilise cette origine en production lorsque `NEXT_PUBLIC_SITE_URL` est absente, invalide ou contient encore une valeur locale. Une URL HTTP localhost est utilisée uniquement hors production. Les métadonnées de chaque page définissent un canonical, les variantes `fr`, `en` et `x-default`, Open Graph et une carte Twitter `summary`. Les accueils exposent un JSON-LD `Person`; les fiches publiques exposent un JSON-LD `CreativeWork` limité aux faits présents dans le catalogue.

`/sitemap.xml` liste les 14 pages fixes et deux URL par projet public. `/robots.txt` annonce le sitemap et exclut `/api/` de l'exploration. Les flux RSS ne remplacent pas les pages HTML du sitemap.

Pour ajouter un projet, renseigner une entrée vérifiée dans `src/lib/projects/catalog.ts`, puis ses contenus dans `src/lib/projects/content/` et `src/lib/projects/content/en/`. Publier seulement après vérification des faits, des liens, des médias et des textes `alt` dans les deux langues. Le sitemap et les routes de détail suivent automatiquement le catalogue `public`.

## Contact et variables d'environnement

`.exemple.env` documente les noms de variables. Ne jamais committer de fichier `.env`, `.env.local` ou `.env.*` réel et ne jamais placer de secret dans une variable `NEXT_PUBLIC_*`.

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site; une valeur locale est admise en développement |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Clé publique du widget Cloudflare Turnstile |
| `TURNSTILE_SECRET_KEY` | Secret serveur pour vérifier le jeton et le hostname |
| `RESEND_API_KEY` | Secret serveur pour l'envoi d'email |
| `CONTACT_EMAIL` | Adresse destinataire, avec repli vers `contact@safouane-affane.fr` |
| `EMAIL_FROM` | Expéditeur sur un domaine vérifié dans Resend |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Limitation de débit et déduplication optionnelles |

Le formulaire FR/EN envoie le même contrat JSON à `/api/contact`. La route valide les données, vérifie Turnstile côté serveur, applique les protections Upstash si elles sont configurées, puis appelle Resend. Sans Redis ou en cas d'indisponibilité, elle poursuit l'envoi avec un avertissement dans les logs. Un build réussi ne prouve ni le fonctionnement du widget sur le domaine de test ni la livraison d'un email. Vérifier ces deux points dans un navigateur avec les clés et le domaine appropriés.

## Vérification avant publication

- Exécuter `npm run lint`, `npx tsc --noEmit --incremental false`, `npm run test` et `npm run build`.
- Exécuter `npm run verify:seo` sur le build obtenu.
- Contrôler les 26 URL HTML pré-rendues : titre, description, canonical, `hreflang`, `og:url`, un seul H1 et JSON-LD lorsque prévu.
- Ouvrir `/sitemap.xml`, `/robots.txt`, `/feed.xml` et `/en/feed.xml`; vérifier les réponses, les URL HTTPS et l'absence de projets non publics dans le sitemap.
- Vérifier les vues FR/EN à 375 et 1440 px, la navigation clavier, le widget Turnstile et un envoi de contact réel.
- Contrôler les faits des pages légales et les documents PDF avant la mise en production.

Le blog MDX bilingue est prévu dans une phase ultérieure. Ses futures URL, données structurées `Article` et entrées de flux devront être ajoutées aux mécanismes de découverte existants.
