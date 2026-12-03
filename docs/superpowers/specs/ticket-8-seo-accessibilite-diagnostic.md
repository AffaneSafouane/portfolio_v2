# Ticket 8 - Diagnostic SEO, sémantique et accessibilité FR/EN

Date : 3 décembre 2026. Base auditée : `1ac7d32`.

Confirmations reçues après la validation du diagnostic : origine publique `https://safouane-affane.fr`, activité de développeur full-stack web et mobile indépendant en EI, disponibilité pour missions et CDI, implantation en Île-de-France avec interventions sur site dans la région et à distance. Les constats ci-dessous décrivent l'état du code avant implémentation.

## Périmètre et méthode

- Audit du code source et des HTML pré-rendus du build existant du 2 décembre 2026. Ce build est postérieur aux sources examinées. Aucune source applicative n'a été modifiée ni reconstruite.
- Seize familles de routes HTML : sept pages fixes et une fiche projet par langue. Le catalogue contient six slugs publics, soit 26 URL HTML pré-rendues au total. Les deux flux RSS ont été contrôlés dans le code, hors du décompte HTML.
- Analyse de l'ensemble des titres H1 à H4 et des landmarks dans les HTML, de toutes les métadonnées présentes, des tokens de couleur et des composants interactifs. `npm run test` : 39 fichiers et 190 tests réussis. `npm run lint` : réussi.
- Limite : aucune nouvelle session navigateur, aucun lecteur d'écran, aucun test avec clés Turnstile valides et aucune vérification sur le domaine public. Les constats de clavier et de rendu réel à 375 et 1440 px restent à confirmer après correction. Le rapport du Ticket 7 documente des contrôles navigateur antérieurs.

## 1. SEO technique : contrôle des 16 familles de routes

Le tableau donne le `title` et la `description` effectivement présents dans le HTML pré-rendu. `summary FR/EN` désigne la description spécifique de chacune des six fiches, détaillée dans le tableau suivant. Pour **chaque ligne**, le canonical et les trois `alternates.languages` (`fr`, `en`, `x-default`) sont absents. Open Graph fournit `og:title`, `og:description`, `og:locale` et `og:type=website`, mais `og:url` pointe vers la racine `http://localhost:3000` dans ce build. Twitter fournit automatiquement `summary`, un titre et une description, sans image. Aucune page ne contient de JSON-LD.

| Route | `title` rendu | `description` rendue | `html lang` | H1 |
| --- | --- | --- | --- | --- |
| `/` | `Accueil` | Portfolio de Safouane Affane, développeur full-stack. | fr | Safouane AFFANE Développeur full-stack |
| `/projects` | `Projets \| Portfolio` | Études de cas de projets web et mobiles. | fr | Mes projets |
| `/projects/[slug]` | `[titre projet] \| Safouane Affane \| Portfolio` | `summary` FR propre au projet | fr | titre du projet |
| `/experiences` | `Expériences professionnelles \| Portfolio` | Interventions clients et stages de Safouane Affane. | fr | Expériences professionnelles |
| `/tech-monitoring` | `Veille technologique \| Portfolio` | Veille sur les agents IA et le développement logiciel. | fr | Développement agentique et veille technologique |
| `/contact` | `Contact \| Portfolio` | Contacter Safouane Affane pour un projet ou une collaboration. | fr | Contact |
| `/mentions-legales` | `Mentions légales \| Portfolio` | Informations sur l'éditeur et l'hébergement du site. | fr | Mentions légales |
| `/confidentialite` | `Politique de confidentialité \| Portfolio` | Traitement des données du formulaire et droits des personnes. | fr | Politique de confidentialité |
| `/en` | `Home \| Portfolio` | Portfolio of Safouane Affane, full-stack developer. | en | Safouane AFFANE Full-stack developer |
| `/en/projects` | `Projects \| Portfolio` | Case studies of web and mobile projects. | en | Projects |
| `/en/projects/[slug]` | `[project title] \| Safouane Affane \| Portfolio` | `summary` EN propre au projet | en | project title |
| `/en/experiences` | `Professional experience \| Portfolio` | Client work and internships of Safouane Affane. | en | Professional experience |
| `/en/tech-monitoring` | `Tech monitoring \| Portfolio` | Monitoring AI agents and software development. | en | Agentic development and tech monitoring |
| `/en/contact` | `Contact \| Portfolio` | Contact Safouane Affane about a project or collaboration. | en | Contact |
| `/en/legal` | `Legal notice \| Portfolio` | Information about the site publisher and hosting. | en | Legal notice |
| `/en/privacy` | `Privacy policy \| Portfolio` | Contact form data processing and individual rights. | en | Privacy policy |

Les douze URL de fiches utilisent les six slugs suivants dans les deux langues. Chaque paire a un titre et un résumé distincts, repris dans `description`, `og:description` et `twitter:description`.

| Slug | Sujet du titre FR | Sujet du titre EN | Description actuelle |
| --- | --- | --- | --- |
| `le-28` | Click & Collect et commande traiteur | Click & Collect and catering orders | Projet client de restauration, commande, paiement et gestion |
| `gestimmo` | Gestion locative pour bailleurs | Property management for landlords | Biens, baux, paiements et documents |
| `dt-compagnie` | E-commerce textile et configurateur DTF | Textile e-commerce and DTF customization | WooCommerce, personnalisation et production |
| `rave` | Transformation audio sur mobile | Audio transformation on mobile | Application React Native et serveur RAVE distinct |
| `galerie-photo` | Capture et dossiers mobiles | Mobile capture and folders | Galerie React Native et dossiers imbriqués |
| `itunes-explorer` | Recherche et collection musicale | Music search and collection | Recherche iTunes, favoris et notes |

Sources : [dictionnaires FR](../../../src/lib/i18n/fr.ts), [dictionnaire EN](../../../src/lib/i18n/en.ts), [layout FR](../../../src/app/%28fr%29/layout.tsx) et [layout EN](../../../src/app/%28en%29/layout.tsx), [catalogue](../../../src/lib/projects/catalog.ts), [fiches FR](../../../src/lib/projects/content/index.ts) et [fiches EN](../../../src/lib/projects/content/en/types.ts). Les 16 adaptateurs `page.tsx` ne définissent que les métadonnées des dictionnaires ou les deux champs `title` et `description` des fiches.

### Discovery et données structurées

- `src/app/sitemap.ts` et `src/app/robots.ts` n'existent pas. Aucun fichier correspondant n'apparaît dans le build examiné. La cible actuelle est 26 URL HTML canoniques, avec alternates FR/EN réciproques. Les flux XML, l'API et les slugs invalides doivent rester hors du sitemap.
- Les deux layouts ont le bon `html lang`, une locale OG adaptée et `robots: { index: true, follow: true }`. Le build observé utilise `http://localhost:3000` car l'URL publique n'était pas fournie au build. Cela ne prouve pas la valeur de l'environnement Vercel. En revanche, la source autorise explicitement ce repli, y compris pour le flux RSS.
- Aucun `Person`, `WebSite`, `CreativeWork` ou `SoftwareApplication` JSON-LD n'est émis. `Person` est pertinent pour les accueils. `WebSite` peut décrire le site, mais n'est pas nécessaire pour indexer les pages. Une fiche projet peut être décrite par `CreativeWork` ou `SoftwareApplication` seulement avec des propriétés factuelles. Ne pas inventer prix, avis, disponibilité ou résultat enrichi.
- Les liens RSS sont visibles dans les pages de veille. L'autodécouverte par `<link rel="alternate" type="application/rss+xml">` est absente. Les deux flux sont des ressources distinctes des 26 pages HTML.

## 2. Hiérarchie HTML et landmarks

Chaque HTML audité contient exactement un H1 et un `<main>`. Le shell ajoute un `<header>`, une navigation principale, une navigation de langue, un `<footer>` et un lien d'évitement ciblant `#main-content`. Les niveaux de titres progressent sans saut dans les huit gabarits et leur traduction.

| Gabarit FR et EN | Arborescence dans `<main>` | Landmarks et détail |
| --- | --- | --- |
| Accueil | H1 identité et métier, H2 présentation/compétences/projets/expériences, H3 cartes | 7 `article` pour cartes projet et expérience |
| Catalogue projets | H1 projets, H2 pour chacun des six projets | 6 `article` et un `header` local |
| Fiche projet | H1 projet, H2 sommaire et sections, H3 sous-parties techniques | 1 `article`, `header` local, fil d'Ariane et sommaire en `nav` |
| Expériences | H1, H2 interventions/stages, H3 organisations, H4 contexte/méthode/résultat/points clés | 6 `article`, `header` local |
| Veille | H1, H2 sommaire/sections/actualités/sources/bibliographie, H3 actualités RSS | `nav` de sommaire, sections nommées par `aria-labelledby` |
| Contact | H1 contact | Formulaire nommé, labels associés aux quatre champs |
| Mentions légales | H1, H2 sommaire et six sections | `article`, `nav` de sommaire, sections nommées |
| Confidentialité | H1, H2 sommaire et neuf sections | `article`, `nav` de sommaire, sections nommées |

Les H2 du footer suivent le contenu principal. Ils sont situés dans le landmark `footer` et ne constituent pas un saut de niveau dans les sections du contenu. Les ancres de sections ont un `scroll-margin-top` adapté à l'en-tête fixe. Sources : [shell](../../../src/components/SiteShell.tsx), [accueil](../../../src/components/pages/HomePage.tsx), [projets](../../../src/components/pages/ProjectsPage.tsx), [fiche](../../../src/components/projects/ProjectCaseStudy.tsx), [expériences](../../../src/components/pages/ExperiencesPage.tsx), [veille](../../../src/components/monitoring/MonitoringPage.tsx), [contact](../../../src/components/ContactFormComponent.tsx) et [pages légales](../../../src/components/legal/LegalDocumentPage.tsx).

## 3. Mots-clés et contenu éditorial

| Intention de recherche | Couverture actuelle | Ajustement proposé |
| --- | --- | --- |
| Développeur full-stack web et mobile / full-stack web and mobile developer | H1 de l'accueil : full-stack. Le web figure dans l'introduction et le mobile dans la formation et les projets. | Mettre web et mobile dans le `title` et la description de l'accueil, avec un texte fidèle au parcours. Ne pas présenter les projets mobiles de formation comme des missions clients. |
| Freelance / independent developer | Le texte FR dit « je souhaite devenir développeur d'applications indépendant ». L'EN dit que c'est un objectif. Deux interventions clients sont décrites. | Confirmer le statut et les services effectivement proposés avant d'utiliser « freelance » dans les titres, descriptions, JSON-LD ou Contact. Sinon garder une formulation de collaboration sans promesse commerciale. |
| TypeScript, Next.js | Présents dans les badges de compétences et les architectures des fiches Le 28 et GestImmo. Peu visibles dans les titres et résumés des pages d'entrée. | Décrire une ou deux réalisations concrètes en première phrase des résumés ou introductions, par exemple application Next.js et TypeScript pour la commande ou la gestion locative. |
| React Native | Présent dans les résumés des trois projets mobiles FR/EN, mais pas dans leurs titres. | Ajouter React Native dans la description du catalogue et, si cela reste lisible, dans le `title` de la page projets. Les fiches le conservent dans leur description. |
| Node.js | Badge de compétence et stage SARL JAMES, sans projet public associé. | Lier l'intention à la page expériences et à cette API REST autonome. Éviter de suggérer une offre Node.js appuyée par des études de cas qui n'existent pas. |
| WordPress, WooCommerce | Présents dans la fiche DT Compagnie et dans le badge de compétences. | Faire apparaître WordPress et WooCommerce dans le titre SEO ou le résumé de cette fiche, de façon naturelle. |
| Paris, Île-de-France / Paris area | Villejuif est mentionné dans Le 28 et l'expérience correspondante. Aucune zone de service Paris ou Île-de-France n'est déclarée. | Confirmer la zone d'activité réelle avant de l'ajouter à l'accueil et au Contact. Ne pas déduire une implantation à Paris d'un client situé à Villejuif. |

Exemples de direction éditoriale à valider avant exécution : `Safouane Affane | Développeur full-stack web et mobile`, `Safouane Affane | Full-stack web and mobile developer`, `Projets web et mobile | Safouane Affane`, `Web and mobile projects | Safouane Affane`. Pour les fiches, garder un nom de projet et une fonction concrète, puis mentionner la technologie la plus pertinente dans le résumé. Les pages légales doivent rester descriptives, sans mots-clés commerciaux artificiels.

Les `alt` des six couvertures et des captures de fiches sont descriptifs et localisés. Le logo et l'avatar sont décoratifs avec `alt=""`; les images RSS ont un titre de lien adjacent et `alt=""`. Ajouter des mots-clés dans ces textes pour le seul référencement nuirait à leur fonction. Les noms de fichiers des captures sont utiles et non génériques. La balise `meta keywords` partagée existe, mais [Google ne l'utilise ni pour l'indexation ni pour le classement](https://developers.google.com/search/docs/crawling-indexing/special-tags). Les textes visibles, les titres et les liens internes ont la priorité. Google ne fixe pas de longueur maximale pour [le titre](https://developers.google.com/search/docs/appearance/title-link) ou [la description](https://developers.google.com/search/docs/appearance/snippet) : la concision et la pertinence priment sur un nombre de caractères strict.

## 4. Contrastes et accessibilité WCAG AA

Ratios calculés avec la luminance relative sRGB, sur les valeurs déclarées dans [globals.css](../../../src/app/globals.css). Seuils : texte courant 4,5:1, texte large 3:1 et repères graphiques nécessaires des composants 3:1, conformément à [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) et [WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast).

| Couple utilisé | Ratio | Usage | Verdict statique |
| --- | ---: | --- | --- |
| Primaire `#F4F4F8` sur console `#0F0F1B` | 17,33:1 | Texte principal | Conforme |
| Corps `#D7D7E3` sur surface `#18182B` | 12,22:1 | Paragraphes et labels | Conforme |
| Secondaire `#B9B9CB` sur surface | 9,02:1 | Métadonnées et légendes | Conforme |
| Rouge `#EF4255` sur console | 5,05:1 | H1, lien actif, erreurs | Conforme |
| Rouge sur surface | 4,63:1 | Rôles et erreurs | Conforme, marge faible |
| Console sur rouge | 5,05:1 | Bouton principal | Conforme |
| Console sur rouge au survol `#FF6673` | 6,70:1 | Bouton principal au survol | Conforme |
| Or `#F6C94C` sur console / surface | 12,11:1 / 11,11:1 | Focus, hover, accents | Conforme |
| Console sur or | 12,11:1 | Badges | Conforme |
| Cyan `#3EC8F5` sur surface | 8,95:1 | Liens | Conforme |
| Vert `#3B9F5B` sur surface | 5,23:1 | Confirmation | Conforme |
| Bordure `#6A6A83` sur surface | 3,32:1 | Champs, cartes, tags | Conforme au seuil non textuel |

Aucune défaillance de contraste sur ces couples opaques. Le rouge sur surface dépasse le seuil du texte courant de 0,13:1 seulement : conserver cette combinaison sous contrôle si la teinte ou le fond changent. La transparence du header, l'anticrénelage, les captures et l'iframe Turnstile nécessitent une inspection en navigateur. Ne pas confondre le contraste entre deux états de survol avec le contraste du texte par rapport au fond utilisé dans chaque état.

Points positifs vérifiés dans la source : lien d'évitement, contour global `:focus-visible` de 3 px, cibles principales de 44 px, réduction du mouvement, labels de formulaire, `aria-invalid` et `aria-describedby` associés aux erreurs, focus sur le premier champ invalide, messages `role="alert"` et `role="status"`, noms des boutons icônes du menu, icônes décoratives masquées, dimensions des images et `alt` localisés des projets.

Points à corriger ou confirmer :

- Le menu mobile est retiré du DOM lors d'`Escape` sans rendre explicitement le focus au bouton qui l'a ouvert. Si le focus était dans le menu, il risque de revenir au document. Reproduire au clavier et restaurer le focus au déclencheur à la fermeture. Source : `src/components/Header.tsx:26-34,54-65`.
- Les titres RSS insérés en anglais dans la page FR, et inversement si un flux FR arrive dans la page EN, n'ont pas d'attribut `lang` local. Ajouter `lang` au texte du titre selon `item.language`, puis vérifier la lecture par synthèse vocale. Source : `src/components/monitoring/MonitoringPage.tsx:48-62`.
- `aria-label` est placé sur un `div` générique autour du widget Turnstile. Le nom et le parcours clavier de l'iframe finale dépendent du script tiers. Tester les deux langues avec un vrai widget, clavier et lecteur d'écran avant de conclure à la conformité. Source : `src/components/TurnstileContact.tsx:42-68`.
- Les liens qui ouvrent un nouvel onglet ne l'annoncent pas toujours dans leur nom accessible. C'est une amélioration de prévisibilité, notamment pour le CV, les études de cas et les sources externes. Sources : `src/components/pages/HomePage.tsx:51`, `src/components/projects/ProjectCaseStudy.tsx:55`, `src/components/experiences/ClientInterventionCard.tsx:19-23`.

## 5. Constats priorisés et corrections

Les priorités suivantes sont des priorités de travail pour le lancement, et non une affirmation que Google refusera l'indexation. Effort S : quelques heures, M : environ une journée, L : plusieurs jours. Risque : risque de régression de la correction. Confiance haute sauf mention contraire.

### Critique

- **C1 - URL publiques non garanties.** `src/app/(fr)/layout.tsx:12,17`, `src/app/(en)/layout.tsx:12,17`, `src/lib/monitoring/siteUrl.ts:1-8`. Le build audité émet `http://localhost:3000` comme `og:url` sur les 26 pages; le flux peut y retomber également. Correction : une fonction d'origine commune qui refuse toute URL absente, invalide ou non HTTPS en production, avec localhost limité au développement; tests de configuration et contrôle du HTML sur le domaine cible. Impact : partage et flux pointant vers une fausse origine si la configuration Vercel est absente. Effort M, risque moyen.
- **C2 - Aucun canonical et aucun hreflang.** `src/lib/i18n/routing.ts:4-20`, les 14 adaptateurs statiques `page.tsx` et les deux `projects/[slug]/page.tsx:15-20`. Aucun des 26 HTML n'émet `rel="canonical"` ou `hreflang`. Correction : construire pour chaque page un canonical autoréférencé et les trois alternates `fr`, `en`, `x-default` avec repli FR, y compris les six slugs; tester la réciprocité et la cohérence avec les URL du sitemap. Impact : les variantes bilingues ne sont pas explicitement reliées aux moteurs. Effort M, risque moyen.

### Important

- **I1 - Discovery absente.** `src/app/sitemap.ts` et `src/app/robots.ts` absents; `src/lib/projects/catalog.ts:45-54` fournit la liste publique. Correction : sitemap de 26 URL HTML avec alternates réciproques, sans dates fictives; robots avec URL HTTPS du sitemap et traitement explicite de l'API. Vérifier les réponses HTTP et les slugs. Effort M, risque faible.
- **I2 - Titres et descriptions de pages d'entrée trop génériques.** `src/lib/i18n/fr.ts:31`, `src/lib/i18n/en.ts:27`, `src/app/(fr)/page.tsx:5`, `src/app/(en)/en/page.tsx:5`. Le titre FR d'accueil rendu est simplement `Accueil`, le titre EN est `Home | Portfolio`; plusieurs descriptions ne disent ni le service ni les réalisations. Correction : titres et descriptions propres, descriptifs, bilingues, basés sur les faits et sans bourrage; supprimer le double suffixe `Safouane Affane | Portfolio` des fiches. Effort M, risque faible.
- **I3 - URL Open Graph identique sur toutes les pages.** `src/app/(fr)/layout.tsx:17`, `src/app/(en)/layout.tsx:17`. Les titres et descriptions OG/Twitter sont bien spécifiques grâce au rendu Next.js; l'URL OG vient du layout et ne change pas par route. Correction : `og:url` de la page canonique, `og:locale` adapté, URL et résumé de chaque fiche; vérifier les 26 sorties HTML. Effort S ou M avec C2, risque faible.
- **I4 - Identité structurée absente.** `src/components/pages/HomePage.tsx:34-56`, `src/components/Footer.tsx:29-50`. Correction : JSON-LD `Person` sur les deux accueils, avec nom, URL canonique et les profils sociaux existants; sérialisation sûre et tests. `WebSite` et données projets restent optionnels et fondés sur des faits vérifiables. Effort S, risque faible.
- **I5 - Langue des actualités RSS non déclarée localement.** `src/components/monitoring/MonitoringPage.tsx:48-62`. Correction : `lang` sur le titre du lien selon `item.language`; test avec articles FR et EN. Impact : prononciation potentiellement incorrecte par les lecteurs d'écran. Effort S, risque faible.
- **I6 - Focus à sécuriser dans le menu mobile.** `src/components/Header.tsx:26-34,54-65`. Correction : garder une référence au bouton, y rendre le focus à la fermeture par `Escape`, puis vérifier Tab, Shift+Tab et ouverture/fermeture sur mobile. Impact : perte possible du repère clavier. Effort S, risque faible, confiance moyenne avant essai navigateur.

### Amélioration

- **A1 - Carte de partage limitée.** `src/app/(fr)/layout.tsx:17`, `src/app/(en)/layout.tsx:17`. Les cartes Twitter `summary` sont présentes automatiquement, sans image, tout comme OG. Créer une image de partage réellement adaptée si le site en dispose, avec version FR/EN si le visuel comporte du texte; ne pas réutiliser le favicon pixel 114 px comme grande image. Effort M, risque faible.
- **A2 - Données structurées de site et de projet à étudier.** `src/components/projects/ProjectCaseStudy.tsx:36-85`, `src/lib/projects/catalog.ts:3-43`. Un `WebSite` cohérent ou des fiches `CreativeWork` peuvent aider à décrire l'entité. Ne pas promettre un résultat enrichi ni ajouter `SoftwareApplication` avec des propriétés inventées. Effort M, risque moyen lié à la vérité des données.
- **A3 - Autodécouverte RSS.** `src/components/monitoring/MonitoringPage.tsx:41-45`, layouts FR/EN. Ajouter `alternates.types` par locale pour annoncer le bon flux, en conservant les liens visibles. Effort S, risque faible.
- **A4 - Zone géographique et statut freelance non établis.** `src/lib/i18n/fr.ts:7-13`, `src/lib/i18n/en.ts:7-11`, `src/lib/projects/content/le-28.ts:6`. Confirmer la zone de service et le statut avant toute optimisation locale ou commerciale. Effort éditorial S après confirmation, risque moyen si mal formulé.
- **A5 - Documentation et garde-fous de métadonnées.** `README.md:1-31`, `src/app/layouts.test.tsx:11-24`, `src/app/english-pages.test.tsx:43-48`. Le README décrit encore le template et les tests ne vérifient ni canonical, ni alternates, ni sitemap, ni JSON-LD. Réécrire le README et ajouter des tests d'intégration des métadonnées pour les 26 URL. Effort M, risque faible.

## 6. Ordre d'exécution et critères d'acceptation après validation

- Confirmer l'origine HTTPS publique, la zone d'activité si elle doit figurer dans le contenu et le statut freelance avant rédaction. Ne pas inventer ces faits.
- Implémenter C1 et C2 dans un module URL et metadata commun, puis I3. Les variantes FR et EN doivent conserver un canonical dans leur propre langue; les alternates doivent être identiques et réciproques sur les deux versions de chaque page.
- Ajouter I1, I4, I2, I5 et I6. Étudier A1 à A4 après les corrections prioritaires. Mettre à jour le README selon le Ticket 8.
- Vérifier automatiquement les 26 URL et les deux flux : `title`, `description`, canonical, `fr`, `en`, `x-default`, OG, Twitter, `html lang`, un seul H1, sitemap sans 404 et robots pointant vers le sitemap. Valider JSON-LD avec un validateur Schema.org. Les flux ne remplacent pas les pages HTML du sitemap.
- Vérifier réellement à 375 et 1440 px les huit gabarits FR/EN, les six fiches par langue, le parcours clavier du menu et du formulaire, le widget Turnstile, le contraste calculé des états actifs et focus et la prononciation des titres RSS multilingues. Contrôler le formulaire avec une configuration Turnstile/Resend valide sans inférer sa livraison d'un build.
- Exécuter `npm run test`, `npm run lint`, `npm run build` et, si utile, `npx tsc --noEmit --incremental false` avant de conclure à l'implémentation.

Références : [Google, versions localisées](https://developers.google.com/search/docs/specialty/international/localized-versions), [Google, canonical et langues](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [Next.js 15, metadata](https://nextjs.org/docs/15/app/api-reference/functions/generate-metadata), [W3C, focus non masqué](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum), [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md).
