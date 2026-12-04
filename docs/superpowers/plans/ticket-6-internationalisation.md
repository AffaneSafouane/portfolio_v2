# Ticket 6 - Internationalisation FR/EN Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Servir les pages, fiches projets, contact et RSS des Tickets 1 à 5 en français et en anglais avec des URL stables et un `html lang` correct.

**Architecture:** Deux layouts racine `(fr)` et `(en)`, pages adaptatrices minces et composants serveur partagés. Les données factuelles restent uniques ; la copy est typée par langue et par domaine. `/api/contact` et `/feed.xml` gardent leurs URL.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript strict, Vitest, Testing Library.

**Spec:** `docs/superpowers/specs/ticket-6-internationalisation-design.md`

## Global Constraints

- Attendre la validation de la spec et du plan avant tout changement applicatif ; respecter les modifications préexistantes.
- Conserver les sept URL françaises statiques, les six slugs publics, `/feed.xml` et `/api/contact` ; ajouter sept pages statiques EN, six fiches EN et `/en/feed.xml`.
- Deux layouts racine définissent `<html lang="fr">` et `<html lang="en">` ; pages et agrégation RSS restent côté serveur.
- Préserver les six expériences, leurs `highlights`, quatre aperçus d'accueil, dates ISO, ordre, `projectId` et ancres `#id`.
- Ne réintroduire ni PDF public, ni lien CV ou rapport de stage ; ne pas ajouter de fait légal ou technique dans la traduction.
- Employer `-` plutôt que `—` ou `–` dans les textes publiés ; préserver `target="_blank" rel="noopener noreferrer"` sur les liens concernés.
- Garder le JSON de `/api/contact`, ses limites, ses sept codes d'erreur et l'ordre de vérification Turnstile avant Resend.
- Ne modifier aucun fichier `.env`, `.env.local` ou `.env.*` hormis `.exemple.env` ; ne pas pousser ni déployer.

## Contrats et carte des fichiers

```ts
type Locale = 'fr' | 'en';
type PageId = 'home' | 'projects' | 'experiences' | 'tech-monitoring' | 'contact' | 'legal' | 'privacy';
function pathFor(locale: Locale, page: PageId): string;
function projectPath(locale: Locale, slug: string): string;
function getLocalizedPath(pathname: string, targetLocale: Locale, hash?: string): string;
function getDictionary(locale: Locale): Dictionary;
function getProjectContent(id: ProjectId, locale?: Locale): ProjectContent;
function buildFeedXml(items: readonly MonitoringItem[], siteUrl: URL, locale: Locale): string;
```

| Route FR | Route EN |
|---|---|
| `src/app/(fr)/page.tsx` | `src/app/(en)/en/page.tsx` |
| `src/app/(fr)/projects/page.tsx` | `src/app/(en)/en/projects/page.tsx` |
| `src/app/(fr)/projects/[slug]/page.tsx` | `src/app/(en)/en/projects/[slug]/page.tsx` |
| `src/app/(fr)/experiences/page.tsx` | `src/app/(en)/en/experiences/page.tsx` |
| `src/app/(fr)/tech-monitoring/page.tsx` | `src/app/(en)/en/tech-monitoring/page.tsx` |
| `src/app/(fr)/contact/page.tsx` | `src/app/(en)/en/contact/page.tsx` |
| `src/app/(fr)/mentions-legales/page.tsx` | `src/app/(en)/en/legal/page.tsx` |
| `src/app/(fr)/confidentialite/page.tsx` | `src/app/(en)/en/privacy/page.tsx` |
| `src/app/feed.xml/route.ts` | `src/app/(en)/en/feed.xml/route.ts` |

## Task 1 - Routage et dictionnaires typés

**Files:** Créer `src/lib/i18n/{types,routing,fr,en,index,routing.test,dictionaries.test}.ts`. Lire `src/lib/projects/catalog.ts` pour les slugs publics.

**Interfaces:** Produire `Locale`, `PageId`, `Dictionary`, `pathFor`, `projectPath`, `getLocalizedPath`, `getDictionary`. `getLocalizedPath` conserve le fragment d'une route reconnue ; un chemin ou slug inconnu de `getPublicProjects()` mène à l'accueil cible sans fragment.

- [ ] Écrire les tests de routage en échec : sept paires statiques, `/projects/gestimmo` ↔ `/en/projects/gestimmo`, pages légales, repli des chemins/slugs inconnus et conservation de `#sci-dine-stage`. Vérifier que le repli supprime le fragment.
- [ ] Exécuter `npm run test -- src/lib/i18n/routing.test.ts` pour constater l'échec, puis implémenter la table de routes et la recherche des slugs publics.
- [ ] Définir les clés typées `nav`, `footer`, `home`, `projects`, `projectDetail`, `experiences`, `monitoring`, `contact`, `legal`, `privacy`, `feed`, `metadata`. Tester la parité des deux dictionnaires et des sept codes de réponse du contact.
- [ ] Rejouer les tests ciblés et `npx tsc --noEmit --incremental false` ; committer le contrat s'ils passent.

## Task 2 - Traduction des catalogues et des contenus longs

**Files:** Modifier `src/lib/projects/content/index.ts`, `src/lib/projects/types.ts`, `src/lib/projects/catalog.ts`, `src/lib/experiences/{catalog,types}.ts`, `src/lib/monitoring/content.ts`, et `src/lib/legal/config.ts` seulement si nécessaire pour les types. Créer les contenus projets EN sous `src/lib/projects/content/en/`, les textes des couvertures par langue sous `src/lib/projects/` et les copies FR/EN dans `src/lib/experiences/`, `src/lib/monitoring/` et `src/lib/legal/`. Adapter les tests existants et ajouter des tests de parité par domaine.

**Interfaces:** Produire `getProjectContent(id, locale = 'fr'): ProjectContent`, `getClientInterventions(locale = 'fr')`, `getInternships(locale = 'fr')`, `getHomeExperiences(locale = 'fr')`, `getCaseStudyPath(projectId, locale = 'fr')` et des getters typés pour la veille et le légal. Les valeurs FR par défaut maintiennent les appels existants jusqu'au déplacement des pages. Garder une source unique pour les faits.

- [ ] Écrire des tests en échec pour les six `ProjectContent` EN complets : mêmes IDs de sections, chemins/dimensions de médias que FR, `alt`/`placement`/`caption` traduits et aucun lien PDF. Les six fichiers FR existants restent la source française ; `ProjectCopy` n'est pas un type existant.
- [ ] Tester les six IDs d'expérience, dates ISO, ordre et `projectId` inchangés, les récits et `highlights` non vides, puis les quatre résumés d'accueil traduits. Confirmer que SARL JAMES ne lie pas GestImmo et que seules les trois études de cas existantes sont liées.
- [ ] Tester la parité des IDs/URL de la veille, des sections et ancres légales, et des faits de `legalConfig`. Conserver les valeurs et la date `2026-11-27`.
- [ ] Extraire les textes FR sans changer leur sens, traduire la copy EN et exposer les getters typés. Garder `src/lib/monitoring/rss.ts` et `sources.ts` comme source serveur unique. Rejouer tests et TypeScript ; committer si tout passe.

## Task 3 - Navigation et contact bilingues

**Files:** Modifier `src/components/{Header,Footer,ContactEmailReveal,ContactFormComponent,TurnstileContact}.tsx` et `src/lib/validation.ts` ; créer `src/components/LanguageSwitcher.tsx`. Adapter leurs tests.

**Interfaces:** Header/Footer reçoivent `locale` et les seuls textes nécessaires ; LanguageSwitcher utilise `getLocalizedPath`. Une fabrique de schéma localisée partage les règles de champs avec `contactRequestSchema` ; l'API renvoie toujours les sept mêmes codes. `src/app/api/contact/route.ts` reste à `/api/contact`.

- [ ] Tester en échec les liens de langue desktop/mobile, la langue active, la conservation des `#id`, le repli, les libellés ARIA et le menu traduits.
- [ ] Tester en échec la validation FR/EN, les sept codes d'erreur API, les états Turnstile, l'envoi, le succès, l'échec réseau, le lien confidentialité et la révélation d'email. Conserver les limites 2-70, 5-254, 3-150 et 10-500.
- [ ] Implémenter les props et messages localisés ; transmettre seulement de petits objets de copy aux composants clients. Préserver la vérification Turnstile serveur et les champs JSON. Rejouer les tests composants/API et TypeScript ; committer si tout passe.

## Task 4 - Pages serveur et deux layouts racine

**Files:** Déplacer les huit pages existantes `src/app/{page,projects/page,projects/[slug]/page,experiences/page,tech-monitoring/page,contact/page,mentions-legales/page,confidentialite/page}.tsx` sous `(fr)`. Créer `src/app/(fr)/layout.tsx`, `src/app/(en)/layout.tsx`, huit pages adaptatrices EN sous `src/app/(en)/en/`, `src/components/SiteShell.tsx`, les vues partagées dans `src/components/pages/` et les vues légales dans `src/components/legal/`. Modifier `src/components/projects/{ProjectCard,ProjectCaseStudy,ProjectFigure,ProjectImage}.tsx`, `src/components/experiences/{ClientInterventionCard,ExperienceDetails,HomeExperiencePreview,InternshipTimeline}.tsx` et `src/components/monitoring/MonitoringPage.tsx`. Supprimer `src/app/layout.tsx` après la mise en place des deux racines et des pages déplacées.

**Interfaces:** Les vues partagées reçoivent `locale` ; les routes passent `'fr'` ou `'en'`. Les deux pages `[slug]` utilisent `generateStaticParams()` depuis `getPublicProjects()`, `dynamicParams = false`, `getProjectBySlug()` et `generateMetadata()` localisé.

- [ ] Tester en échec le rendu des deux langues : titres/navigation, liens et médias projets, six ancres d'expérience, liens de fiches localisés, sommaires et liens légaux, `time dateTime` et absence de PDF.
- [ ] Déplacer les pages et extraire le JSX commun en Server Components. Importer `globals.css` et Inter dans les deux racines, localiser les metadata et conserver `src/app/favicon.ico`, `/api/contact` et `/feed.xml` à la racine. Éviter les `<main>` imbriqués. Préserver l'ouverture en nouvel onglet des études de cas et dans l'onglet courant des aperçus d'accueil.
- [ ] Vérifier que le build produit 14 pages statiques plus six fiches publiques par langue ; contrôler l'accès direct et les 404 avant commit. Adapter les tests qui importent les anciens chemins de pages.

## Task 5 - Deux flux RSS avec une agrégation

**Files:** Modifier `src/lib/monitoring/feedXml.ts`, `src/app/feed.xml/route.ts` et leurs tests ; créer `src/app/(en)/en/feed.xml/route.ts` et son test.

**Interfaces:** `buildFeedXml(items, siteUrl, locale)` utilise les mêmes entrées tierces normalisées et l'URL de base absolue pour les deux flux. `/en/feed.xml` pointe vers `/en/tech-monitoring` et déclare `language=en`.

- [ ] Tester en échec les deux langues de canal, l'entrée éditoriale et le canal traduits, les titres et attributions tiers inchangés, l'échappement XML et les liens absolus FR/EN. Couvrir un flux valide et un flux indisponible avec les tests de repli existants.
- [ ] Implémenter le paramètre de langue et le handler EN avec `getMonitoringItems()` et `revalidate = 3600` ; passer `'fr'` depuis le handler existant. Rejouer les tests RSS/flux ; committer s'ils passent.

## Task 6 - Contrôle final du Ticket 6

**Files:** Relire tous les fichiers source et tests modifiés ; ne modifier `AGENTS.md`, la roadmap ou les tickets suivants que si une mise à jour factuelle devient nécessaire.

- [ ] Chercher les chaînes françaises visibles en EN, traductions vides, `—`/`–`, liens internes FR absolus, nombres/dates légaux modifiés et nouvelles références PDF. Vérifier `target="_blank" rel="noopener noreferrer"` là où le site actuel ouvre un nouvel onglet.
- [ ] Exécuter `npm run test`, `npm run lint`, `npm run build` et `npx tsc --noEmit --incremental false` ; consigner la sortie réelle et résoudre les échecs.
- [ ] En navigateur réel, inspecter les familles de routes FR/EN à 375 px et 1440 px, clavier/menu/sélecteur, `html lang`, slugs/médias et fragments des expériences. Contrôler les deux RSS et les cas contact valides/invalides. Avec les variables de service appropriées et non committées, vérifier Turnstile et la livraison Resend ; signaler tout contrôle dépendant de l'environnement qui reste impossible.
- [ ] Confirmer que `git status` ne contient que les fichiers du Ticket 6 prévus et aucun `.env*`. Committer localement sur `feat/portfolio-v3` après vérification si approprié ; ne jamais pousser, fusionner ou déployer.
