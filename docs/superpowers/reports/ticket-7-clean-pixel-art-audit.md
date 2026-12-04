# Ticket 7 - Audit Clean Pixel Art

Date : 2 décembre 2026

Checklist : [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md), récupérée à nouveau le 2 décembre 2026 après l'implémentation.

## Constats corrigés

- `src/components/SiteShell.tsx:10` - lien d'évitement et cible `<main>` ajoutés.
- `src/components/Header.tsx:46` - ancien logo temporaire remplacé initialement par un monogramme CSS, puis par le sprite définitif de 114 x 114 px.
- `src/components/LanguageSwitcher.tsx:19` - cibles FR et EN portées à 44 x 44 px.
- `src/components/monitoring/MonitoringPage.tsx:55` - dimensions 640 x 360 déclarées pour les images RSS.
- `src/components/monitoring/MonitoringPage.tsx:61` - liens de titres RSS portés à 44 px de haut, y compris les titres courts sur desktop.
- `src/components/ContactFormComponent.tsx:116` - erreurs de validation proches du champ, associées par `aria-describedby`, avec focus sur le premier champ invalide.
- `src/components/ContactFormComponent.tsx:34` - avertissement avant fermeture d'un formulaire contenant un brouillon.
- `src/components/legal/LegalDocumentPage.tsx:7` - liens des pages de lecture avec une cible de 44 px au minimum.
- `src/app/globals.css:69` - bordures des cartes portées à 3,32:1 sur la surface.
- `src/app/globals.css:76` - transition limitée à `transform`, avec réduction du mouvement selon la préférence système.

Après correction, aucun défaut restant dans les gabarits contrôlés selon la checklist.

## Contrastes

| Couple réel | Ratio | Usage |
| --- | ---: | --- |
| Rouge `#EF4255` sur console `#0F0F1B` | 5,05:1 | Lien actif, erreur |
| Rouge `#EF4255` sur surface `#18182B` | 4,63:1 | Rôle et repère actif |
| Console sur rouge | 5,05:1 | Action principale |
| Console sur rouge au survol `#FF6673` | 6,70:1 | Action au survol |
| Or `#F6C94C` sur console | 12,11:1 | Focus, repère |
| Or `#F6C94C` sur surface | 11,11:1 | Texte et bordure de carte au survol |
| Console sur or | 12,11:1 | Badge |
| Cyan `#3EC8F5` sur surface | 8,95:1 | Lien secondaire |
| Vert `#3B9F5B` sur surface | 5,23:1 | Confirmation |
| Texte secondaire `#B9B9CB` sur surface | 9,02:1 | Métadonnées |
| Bordure `#6A6A83` sur surface | 3,32:1 | Champ et carte |
| Console sur bouton désactivé `#B9B9CB` | 9,84:1 | Envoi en cours |

## Vérification navigateur

- Chromium headless : 16 routes HTML FR/EN à 375 et 1440 px, puis 16 routes à 320 px CSS avec DPR 2 pour le reflow à 200 %. Aucun débordement horizontal, saut de niveau de titre, élément interactif sans nom, cible inférieure à 44 x 44 px ou image sans dimensions.
- Captures Firefox headless : les 16 routes à 375 et 1440 px, avec inspection visuelle des gabarits accueil, projets, fiche, expériences, veille, contact et pages légales.
- Clavier : premier Tab sur le lien d'évitement, Entrée vers `main`, fermeture du menu mobile par `Escape`. L'ancre de propriété intellectuelle arrive 192 px sous le haut de la fenêtre, hors du header sticky.
- Arbre d'accessibilité Chromium : formulaire anglais avec titre H1, labels des quatre champs, bouton nommé et lien de confidentialité nommé. Aucun lecteur d'écran vocal n'était disponible dans l'environnement.
- Mouvement réduit : transition calculée à `0,00001 s`.
- CV : un seul lien par locale, nouvel onglet et `rel="noopener noreferrer"`. Les deux PDF répondent 200 avec `application/pdf`.
- Projets : fiche `gestimmo` et médias sur les routes FR/EN, slug inconnu en 404.
- Flux : `/feed.xml` et `/en/feed.xml` répondent 200 et se parsèrent en RSS XML. Le test `src/lib/monitoring/rss.test.ts` couvre le repli lorsqu'une source est indisponible.
- Contact réel : soumission navigateur FR et EN tentée avec les variables locales. Les deux appels `/api/contact` répondent `403 captcha_invalid`. La livraison Resend n'a donc pas été atteinte et reste à vérifier avec une configuration Turnstile valide pour le domaine de test.

## Polices

Inter, Press Start 2P, Silkscreen et VT323 sont chargées avec `font-display: swap`. La page d'accueil anglaise a chargé 5 fichiers WOFF2 pour 67 064 octets compressés, dont un seul préchargé. Le build contient 261 512 octets de fichiers WOFF2 pour toutes les variantes et sous-ensembles générés.

## Vérifications de code

La suite Vitest couvre aussi le rendu bilingue du CV, les sprites définitifs, le favicon, les mentions actualisées et les états du formulaire. Les quatre commandes finales sont `npm run lint`, `npm run build`, `npx tsc --noEmit --incremental false` et `npm run test`.

## Passe finale avec les sprites définitifs

- Les PNG fournis par l'éditeur ont leurs dimensions intrinsèques attendues : logo 114 x 114 px et avatar 256 x 256 px. Le Header et le Hero déclarent ces dimensions, appliquent `image-rendering: pixelated` et chargent les images sans erreur. Les deux layouts FR/EN déclarent `/static/img/logo-pixel.png` comme favicon. L'ancien fichier `brand-monogram.svg` inutilisé a été retiré.
- Sur les 6 routes concernées (`/`, `/projects`, `/experiences` et leurs équivalents `/en`) à 375 et 1440 px, Chromium retourne 200, conserve la bonne langue HTML et ne présente aucun débordement horizontal. Les survols des cartes projet, des aperçus d'expérience sur l'accueil et des liens d'études de cas sur `/experiences` montrent bordure et ombre or. Les liens d'études de cas gardent un contour de focus visible.
- L'élévation mesurée au survol est de 2 px avec mouvement autorisé. Elle est absente sous `prefers-reduced-motion: reduce` et la durée de transition calculée est de 0,00001 s. Le contraste de l'or `#F6C94C` avec la surface sombre dépasse WCAG AA.
- Aucun badge ni icône SVG pixel art n'a été ajouté aux projets, conformément à la décision finale.
