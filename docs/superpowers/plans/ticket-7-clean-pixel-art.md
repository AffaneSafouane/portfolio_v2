# Ticket 7 - Clean Pixel Art Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Appliquer le thème Clean Pixel Art accessible à toutes les pages FR/EN, rétablir un lien CV localisé et prévoir un rendu complet avec ou sans sprites.

**Architecture:** Les sept tokens CSS, les polices et quelques primitives visuelles servent aux composants partagés. Un manifeste explicite des assets empêche les références à des PNG absents et permet d'activer chaque sprite plus tard. Les flux XML, les données métier et le contrat contact ne changent pas.

**Tech Stack:** Next.js 15, React 19, TypeScript strict, Tailwind CSS 4, `next/font/google`, Vitest.

**Spec:** `docs/superpowers/specs/ticket-7-clean-pixel-art-design.md`

## Global Constraints

- Sept tokens de base : `--bg-console: #0F0F1B`, `--bg-surface: #18182B`, `--accent-red: #EF4255`, `--accent-gold: #F6C94C`, `--accent-cyan: #3EC8F5`, `--accent-green: #3B9F5B`, `--text-primary: #F4F4F8`.
- Rouge pour CTA et états actifs, or pour badges et repères ; texte `#0F0F1B` sur rouge et or. Texte normal au moins 4,5:1, éléments essentiels au moins 3:1. Vérifier les états et les opacités sur leur fond réel.
- Inter pour prose et pages légales, Press Start 2P pour titres courts H1/H2, Silkscreen pour UI, VT323 pour métadonnées. Composition 80 % lisible et 20 % arcade.
- Rendu valide sans `logo-pixel.png` ni `avatar-pixel.png`, qui peuvent arriver après le ticket. Les anciens visuels temporaires ne doivent plus être affichés.
- Un seul lien CV en fin de section À propos, avec PDF selon la locale, nouvel onglet et `rel="noopener noreferrer"`. Pas de bouton de téléchargement séparé.
- Respecter les routes, les dictionnaires, les slugs, les données, l'API contact et les flux des Tickets 1 à 6. Server Components par défaut. Ne pas modifier les fichiers `.env*`.
- Utiliser seulement le tiret simple `-` dans les textes nouveaux et dans les deux documents du ticket.
- Exécuter les contrôles navigateur mobile et desktop ainsi que `npm run test`, `npm run lint` et `npm run build` avant de conclure. Aucun push, merge ou déploiement.

## Carte des fichiers

| Unité | Fichiers principaux | Responsabilité |
| --- | --- | --- |
| Thème | `src/app/globals.css`, `src/lib/fonts.ts`, les deux layouts racine | Tokens, polices, fond sombre, couleur du navigateur |
| Assets | `src/lib/visual-assets.ts`, `public/static/img/brand-monogram.svg`, `src/components/Header.tsx`, `src/components/pages/HomePage.tsx` | Placeholder, tailles, activation future et favicon |
| Primitives | `src/components/ui/PixelHeading.tsx`, `SurfaceCard.tsx`, `ActionLink.tsx`, `ActionButton.tsx` | Typographie, surface et actions cohérentes |
| Pages | `src/components/pages/*`, `src/components/projects/*`, `src/components/experiences/*`, `src/components/monitoring/MonitoringPage.tsx`, contact, footer, sélecteur | Habillage des gabarits FR/EN existants |
| Légal | `src/lib/legal/content.fr.ts`, `content.en.ts`, `src/components/legal/LegalDocumentPage.tsx` | Texte de propriété intellectuelle et lisibilité des deux pages |

### Task 1: Socle de palette, polices et navigation globale

**Files:** Modify `src/app/globals.css`, `src/app/(fr)/layout.tsx`, `src/app/(en)/layout.tsx`, `src/components/SiteShell.tsx`; create `src/lib/fonts.ts`.

**Interfaces:** `fonts.ts` exporte les quatre objets de `next/font/google`. Les deux layouts appliquent les mêmes variables aux `<html>` et utilisent `Viewport` pour la couleur de thème.

- [ ] Reprendre les sept valeurs de la spec et calculer la matrice des couleurs réellement utilisées, y compris les variantes hover et focus. Garder `#EF4255` lisible sur les deux fonds ; ne pas placer de texte blanc sur rouge ou or.
- [ ] Définir les tokens et les alias `@theme inline`, `color-scheme: dark`, les styles de prose, le focus visible et le traitement `prefers-reduced-motion`. Supprimer les styles globaux `primary`, `background-light` et `dark` devenus contradictoires.
- [ ] Charger Inter, Press Start 2P, Silkscreen et VT323 une seule fois avec `display: 'swap'`. Appliquer les variables dans les deux layouts et donner au navigateur `themeColor: '#0F0F1B'`.
- [ ] Donner `id="main-content"` au `<main>` de `SiteShell` et placer avant le header un lien d'évitement visible au focus. Vérifier que le header sticky ne couvre ni le focus ni les ancres.
- [ ] Exécuter `npm run build` et `npm run lint`, puis contrôler le rendu des deux layouts et les titres à 375 px. Commit local ciblé après vérification.

### Task 2: Assets de marque, Hero et CV bilingue

**Files:** Create `src/lib/visual-assets.ts` et `public/static/img/brand-monogram.svg`; modify `src/components/Header.tsx`, `src/components/pages/HomePage.tsx`, `src/app/(fr)/layout.tsx`, `src/app/(en)/layout.tsx`, `src/lib/i18n/types.ts`, `src/lib/i18n/fr.ts`, `src/lib/i18n/en.ts`; delete `src/app/favicon.ico`. Update `src/components/pages/LocalizedPages.test.tsx`, `src/components/Header.test.tsx` et `src/app/layouts.test.tsx`.

**Interfaces:** `brandAssets` expose `logo: Sprite | null`, `avatar: Sprite | null` et `favicon: string`, où `Sprite` possède `src`, `width` et `height`. Initialement les deux sprites valent `null` et le favicon pointe vers le monogramme SVG. Les dictionnaires ajoutent `home.viewCv` avec « Consulter le CV » et « View Resume ».

- [ ] Ajouter des assertions de rendu utiles : chaque locale expose uniquement son PDF et son libellé, avec `target="_blank"` et `rel="noopener noreferrer"` ; le Hero et le header n'émettent aucune URL de PNG absent ; le favicon provisoire n'utilise plus l'ancien logo. Exécuter les tests ciblés pour constater l'échec attendu.
- [ ] Créer le manifeste avec un contrat typé explicite. Pour activer un sprite plus tard, déposer le PNG, renseigner son chemin et ses dimensions réelles, puis basculer le favicon sur le logo. Aucune détection fragile côté navigateur ni requête vers une image absente.

```ts
type Sprite = { src: string; width: number; height: number };
export const brandAssets: {
  logo: Sprite | null;
  avatar: Sprite | null;
  favicon: string;
} = {
  logo: null,
  avatar: null,
  favicon: '/static/img/brand-monogram.svg',
};
```
- [ ] Remplacer dans le header l'ancien logo par un monogramme CSS accessible, dans un lien d'au moins 44 × 44 CSS px. Lorsque `brandAssets.logo` existe, rendre le PNG avec dimensions déclarées, `alt=""` car le lien possède déjà un nom accessible, et `image-rendering: pixelated`. Le favicon provisoire utilise le SVG ; le favicon final réutilise `logo-pixel.png`.
- [ ] Recomposer le Hero : texte à gauche, cadre neutre ou avatar entier à droite sur desktop, pile verticale sur mobile. Garder la hauteur du cadre stable, `object-fit: contain`, les dimensions intrinsèques si l'image existe, et `image-rendering: pixelated`. Donner à l'avatar un `alt` bref si son personnage apporte une information, sinon `alt=""`.
- [ ] Ajouter en fin de section À propos un seul lien sémantique vers le PDF localisé. Il mesure au moins 44 × 44 CSS px et n'emploie pas `download`. La primitive `ActionLink` de la Task 3 pourra ensuite reprendre ce lien sans changer sa destination.
- [ ] Relancer les tests ciblés, ouvrir les deux PDF en navigateur, contrôler Hero/header à 375 et 1440 px, puis committer localement.

### Task 3: Primitives et migration des gabarits partagés

**Files:** Create `src/components/ui/PixelHeading.tsx`, `SurfaceCard.tsx`, `ActionLink.tsx`, `ActionButton.tsx`; modify `src/components/Footer.tsx`, `LanguageSwitcher.tsx`, `ContactFormComponent.tsx`, `TurnstileContact.tsx`, `ContactEmailReveal.tsx`, `src/components/pages/ProjectsPage.tsx`, `ExperiencesPage.tsx`, `src/components/projects/ProjectCard.tsx`, `ProjectCaseStudy.tsx`, `ProjectFigure.tsx`, `ProjectImage.tsx`, `src/components/experiences/ClientInterventionCard.tsx`, `ExperienceDetails.tsx`, `HomeExperiencePreview.tsx`, `InternshipTimeline.tsx`, `src/components/monitoring/MonitoringPage.tsx`.

**Interfaces:** `ActionLink` rend toujours un vrai lien, `ActionButton` un vrai bouton. Les primitives sont des modules de présentation sans `use client` propre. Les props `locale`, `Dictionary`, `ProjectContent` et le JSON de `/api/contact` ne changent pas.

- [ ] Créer les primitives minimales avec variantes principale et secondaire, focus visible, hover mesuré, zones d'action d'au moins 44 px et coins légèrement arrondis. Aucun élément interactif imbriqué.
- [ ] Appliquer les états actifs rouges et les badges or au header, au sélecteur de langue, au footer et aux cartes. Garder une distinction d'état autre que la couleur ; corriger les petits liens ou contrôles dont la cible est trop courte.
- [ ] Adapter accueil hors Hero, expériences, listing et fiches projets. Préserver les médias, les ancres et les fils d'Ariane ; garder l'Inter pour les textes longs et contenir les titres anglais.
- [ ] Adapter veille et formulaire sans changer l'agrégation RSS ni le flux de validation. Contrôler les labels, annonces d'erreur, `autocomplete`, focus et Turnstile. Ajouter dimensions explicites à toute image HTML qui en manque, notamment les images RSS.
- [ ] Exécuter les tests existants des gabarits concernés, `npm run lint` et `npx tsc --noEmit --incremental false`. Examiner FR/EN à 375 et 1440 px, clavier et zoom 200 %, puis committer localement.

### Task 4: Mentions légales et pages de lecture

**Files:** Modify `src/lib/legal/content.fr.ts`, `content.en.ts`, `src/components/legal/LegalDocumentPage.tsx`; update `src/lib/legal/content.test.ts` et `src/components/legal/LegalDocumentPage.test.tsx`.

**Interfaces:** Les `id` des sections, le sommaire, les liens vers la confidentialité et les faits de `legalConfig` restent stables. Seule la description factuelle des visuels dans la propriété intellectuelle change.

- [ ] Tester que les deux mentions ne citent plus l'ancien logo ni l'ancienne illustration d'accueil et qu'elles conservent les réserves sur les marques et droits de tiers. Constater l'échec des tests ciblés avant modification.
- [ ] Remplacer la description des visuels par une formulation compatible avec le monogramme/cadre actuels et les futurs sprites créés ou retouchés par l'éditeur avec assistance numérique éventuelle. Ne pas affirmer de propriété exclusive sur des apports non vérifiés. Mettre `updatedAt` à la date effective de cette modification pour les deux mentions, sans changer les dates de la politique de confidentialité.
- [ ] Habiller `LegalDocumentPage` sur fond sombre avec prose Inter, largeur de lecture contrôlée, sommaire utilisable au clavier, titres longs sans débordement et ancres dégagées sous le header. Garder la structure HTML existante.
- [ ] Relancer les tests légaux ; inspecter `/mentions-legales`, `/en/legal`, `/confidentialite` et `/en/privacy` à 375 et 1440 px, puis committer localement.

### Task 5: Audit UI et vérification finale

**Files:** Tous les fichiers UI touchés ci-dessus ; noter les résultats dans le compte-rendu du ticket. Ne pas modifier `/api/contact` ou les deux routes de feed pour une question de style.

**Interfaces:** Aucun contrat applicatif nouveau.

- [ ] Récupérer à nouveau la [checklist Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md). Auditer les gabarits modifiés et consigner chaque défaut au format `file:line`.
- [ ] Mesurer les combinaisons de texte/fond réelles, boutons hover/focus, badges, bordures et focus. Contrôler cibles d'au moins 44 × 44 px, lien d'évitement, images, clavier, lecteur d'écran, ordre des titres, mouvement réduit et absence de débordement au zoom 200 %.
- [ ] Vérifier toutes les familles de routes dans les deux langues à 375 et 1440 px : accueil, projets, fiche projet, expériences, veille, contact, mentions et confidentialité. Tester un slug projet valide et invalide, les liens et médias imbriqués. Revérifier les défauts corrigés.
- [ ] Ouvrir les deux PDF et vérifier le nouvel onglet. Contrôler `/feed.xml` et `/en/feed.xml` comme XML valides, avec un flux disponible et un flux indisponible. Tester le contact réel dans les deux langues lorsque les variables et services nécessaires sont disponibles ; distinguer explicitement ce contrôle du build.
- [ ] Mesurer le poids des quatre polices, exécuter `npm run test`, `npm run lint`, `npm run build` et `npx tsc --noEmit --incremental false`. Rapporter les sorties et les limites des contrôles externes. Commit local des seules corrections validées.

## Intégration ultérieure des sprites

Après livraison de chaque PNG, vérifier sa provenance et ses dimensions, le déposer sous son nom prévu, compléter `brandAssets` avec son chemin et ses dimensions réelles, puis refaire le contrôle visuel mobile/desktop et le contrôle de contraste. Lorsque le logo est prêt, remplacer le favicon monogramme par le même PNG dans la configuration des deux layouts. Garder les mentions FR/EN exactes pour l'état réellement publié. Cette étape peut se faire après la clôture du Ticket 7 et ne bloque pas la validation du rendu placeholder.
