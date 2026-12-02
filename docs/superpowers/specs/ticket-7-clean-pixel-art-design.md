# Ticket 7 - Direction artistique Clean Pixel Art et polish final - Spécification

## Contexte et périmètre

Les Tickets 1 à 6 ont livré les routes FR et EN, les fiches projets, le contact, la veille et les pages légales. Le Ticket 7 habille toutes les routes HTML avec une interface sombre, lisible à environ 80 % et marquée arcade à environ 20 %. Les flux `/feed.xml` et `/en/feed.xml` restent des documents XML sans habillage HTML. Les contrats du formulaire, les slugs, les données métier et la traduction existante restent stables.

Les composants actuels partagent les pages entre les deux locales. Le Hero utilise encore `homepage.jpg`, le header `logo.png`, et `src/app/favicon.ico` est présent. Les PDF `/static/ressources/CV_AFFANE_Safouane.pdf` et `/static/ressources/Resume_AFFANE_Safouane.pdf` existent, mais aucun lien CV n'est affiché. La section de propriété intellectuelle des deux mentions légales décrit encore l'illustration et le logo temporaires.

Premiers constats de la checklist UI sur le code actuel, à corriger pendant l'implémentation :

- `src/components/SiteShell.tsx:11` - le contenu principal n'a ni cible ni lien d'évitement.
- `src/components/LanguageSwitcher.tsx:19` - les liens compacts ont un padding de 2 × 1, insuffisant pour une cible de 44 × 44 px.
- `src/components/monitoring/MonitoringPage.tsx:54` - l'image RSS native ne déclare pas de dimensions.
- `src/components/Header.tsx:45` - le header utilise encore le logo temporaire.

## Palette et hiérarchie visuelle

Conserver exactement sept tokens de base dans `src/app/globals.css` et relier les alias Tailwind 4 à ces variables dans `@theme inline` :

```css
:root {
  --bg-console: #0F0F1B;
  --bg-surface: #18182B;
  --accent-red: #EF4255;
  --accent-gold: #F6C94C;
  --accent-cyan: #3EC8F5;
  --accent-green: #3B9F5B;
  --text-primary: #F4F4F8;
}
```

Le rouge porte les CTA principaux, les états actifs et les bordures d'accent. L'or porte les badges, certains repères et le focus visible. Les surfaces rouge et or utilisent du texte `#0F0F1B`. Le cyan et le vert gardent des usages secondaires. Les fonds utilisent `--bg-console` et `--bg-surface`. Les couleurs secondaires de texte, de bordure et d'état peuvent être dérivées des sept tokens, sans recréer une palette parallèle. Aucune bascule de thème n'est ajoutée.

Matrice de contraste calculée selon WCAG 2.2, avant opacité et états interactifs :

| Couple | Ratio | Usage |
| --- | ---: | --- |
| Rouge `#EF4255` sur console `#0F0F1B` | 5,05:1 | Texte et bordure active |
| Rouge `#EF4255` sur surface `#18182B` | 4,63:1 | Texte normal et bordure active |
| Texte sombre `#0F0F1B` sur rouge `#EF4255` | 5,05:1 | CTA principal |
| Or `#F6C94C` sur console `#0F0F1B` | 12,11:1 | Texte et focus |
| Or `#F6C94C` sur surface `#18182B` | 11,11:1 | Texte et focus |
| Texte sombre `#0F0F1B` sur or `#F6C94C` | 12,11:1 | Badges et surfaces or |

Le texte normal atteint au moins 4,5:1 et les contours ou états essentiels au moins 3:1 avec la couleur adjacente. Mesurer aussi les états hover, focus, disabled et les compositions avec opacité sur leur fond réel. Ne pas assombrir le rouge au hover au point de perdre le seuil de 4,5:1. L'état actif comporte aussi un indice autre que la seule couleur, par exemple poids, bordure ou `aria-current`.

## Typographie, composants et pages

Charger une seule fois `Inter`, `Press Start 2P`, `Silkscreen` et `VT323` via `next/font/google` dans `src/lib/fonts.ts`, puis appliquer leurs variables aux layouts racine FR et EN. Inter sert à la prose, aux formulaires, aux études de cas et aux pages légales. Press Start 2P sert aux titres courts H1 et H2, avec taille fluide, retour à la ligne et repli sobre pour les longs titres, notamment juridiques. Silkscreen sert à la navigation et aux actions. VT323 sert aux métadonnées. Préférer `font-display: swap` et mesurer le coût des familles avant de décider leur préchargement.

Adapter les composants partagés existants, avec de petites primitives de présentation pour titres, cartes et actions si elles évitent une répétition réelle. Garder les Server Components par défaut. Les cartes, boutons et champs ont des coins légèrement arrondis. Réserver les liserés pixel aux actions, titres et états actifs. Ne pas introduire de bibliothèque UI ni d'animation lourde. Conserver les liens internes comme liens, les actions comme boutons, les sommaires et ancres existants, ainsi que l'ordre H1/H2/H3. Les pages légales doivent rester confortables à lire en Inter.

## Sprites, placeholders et favicon

Les visuels visés sont `public/static/img/logo-pixel.png` pour le header et le favicon, et `public/static/img/avatar-pixel.png` pour le Hero. Le premier représente un buste ou visage carré ; le second, le personnage entier sur fond jaune chaud uni. Les deux utilisent `image-rendering: pixelated`. Le header affiche le logo à environ 40 × 40 CSS px dans un lien d'au moins 44 × 44 CSS px. Le Hero place le texte à gauche et le personnage à droite sur desktop, puis les empile sur mobile. L'avatar reste entier avec `object-fit: contain`, sans découpe, dans une zone limitée à environ 320 à 400 CSS px de large sur desktop et à la largeur disponible sur mobile. Déclarer les dimensions intrinsèques réelles des PNG une fois fournis pour éviter les décalages de page. Garder une taille de rendu qui préserve l'effet pixel sans flou et contrôler le résultat sur écran à forte densité.

Les PNG peuvent être livrés après la clôture du Ticket 7. Le rendu initial doit donc être complet sans eux : monogramme CSS dans le header, favicon monogramme, et cadre illustré neutre dans le Hero. Un état explicite des assets permet d'activer chaque PNG lorsqu'il existe ; aucune référence à un fichier absent ni image cassée ne doit sortir dans le HTML. Retirer l'ancien favicon temporaire de la chaîne de rendu pour qu'il ne reste pas visible. Le basculement futur vers le PNG de logo inclut le favicon. Un chemin d'intégration court et vérifiable est documenté pour les deux sprites.

## CV bilingue et propriété intellectuelle

Ajouter un seul lien en fin de section À propos, après les paragraphes. En FR, le libellé est « Consulter le CV » et l'URL est `/static/ressources/CV_AFFANE_Safouane.pdf`. En EN, le libellé est « View Resume » et l'URL est `/static/ressources/Resume_AFFANE_Safouane.pdf`. Chaque lien ouvre le PDF dans un nouvel onglet avec `target="_blank" rel="noopener noreferrer"`. Aucun bouton de téléchargement séparé ni attribut `download` n'est ajouté. La zone cliquable mesure au moins 44 × 44 CSS px.

Mettre à jour uniquement la description des visuels dans la section de propriété intellectuelle de `/mentions-legales` et `/en/legal`. Les sprites sont créés ou retouchés par l'éditeur avec une assistance numérique éventuelle, selon les faits confirmés. Ne pas revendiquer des droits exclusifs non vérifiés sur les apports de tiers ; conserver les réserves existantes sur contrats, licences et marques des clients. Si les placeholders sont encore affichés, le texte doit rester factuel pour l'état publié. Actualiser la date des deux mentions lors de la modification ; la politique de confidentialité ne change pas pour une simple évolution visuelle.

## Accessibilité et vérification

Appliquer dès le cadrage la [checklist Web Interface Guidelines récupérée le 2 décembre 2026](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md), puis la récupérer à nouveau lors de l'audit final. Prévoir un lien d'évitement vers `<main>`, des noms accessibles pour les liens et icônes, `alt` approprié pour chaque sprite, focus visible et non recouvert par le header fixe, ordre clavier logique et gestion de `Escape` dans le menu mobile. Les images ont des dimensions déclarées ; celles sous la ligne de flottaison chargent paresseusement, le Hero prioritaire peut être chargé tôt. Les transitions énumèrent leurs propriétés et respectent `prefers-reduced-motion`. Le thème sombre déclare `color-scheme: dark` et une couleur de thème cohérente.

Vérifier au moins à 375 et 1440 CSS px dans les deux langues, au zoom 200 %, sans défilement horizontal. Contrôler la lisibilité des titres anglais, le Hero entier, le header, les fiches projets, le formulaire, la veille, les expériences et les deux pages légales. Contrôler le lien CV FR et EN, la présence réelle des PDF, les états placeholders, les cibles tactiles et les couples de contraste sur fond réel. Consigner les défauts de l'audit UI au format `file:line`, les corriger et revérifier. Exécuter `npm run test`, `npm run lint`, `npm run build` et, si utile, `npx tsc --noEmit --incremental false`. Les contrôles navigateur du contact et des flux RSS complètent le build selon les intégrations disponibles.

La rédaction de ce ticket utilise uniquement le tiret simple `-` et aucun tiret cadratin.
