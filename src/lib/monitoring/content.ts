export const lastReviewedAt = '2026-11-23';

export const monitoringSections = [
  {
    id: 'veille-technologique',
    title: 'La veille technologique en développement logiciel et web',
    lead: 'La veille',
    paragraphs: [
      'La veille technologique consiste à suivre les évolutions des outils et des pratiques pour comprendre ce qui peut améliorer un logiciel. Dans le web, les langages, les plateformes et les méthodes changent : une annonce seule ne suffit pas pour décider de les adopter.',
      'Ma méthode consiste à découvrir des sujets dans des flux, newsletters et vidéos, puis à retenir ceux qui concernent le génie logiciel ou le web. Je recoupe les affirmations utiles avec les documentations et publications primaires. J’écarte les annonces sans preuve suffisante et les sujets trop éloignés du développement.',
    ],
  },
  {
    id: 'developpement-agentique',
    title: 'Le développement agentique et ses principes',
    lead: 'Le développement',
    paragraphs: [
      'Un agent de code est un système qui reçoit un objectif et du contexte, utilise des outils pour lire ou modifier des artefacts, puis exploite les retours de ces outils pour choisir la suite. Cette boucle demande un cadre clair et des permissions adaptées à chaque action.',
      'Le Spec-Driven Development part du besoin et de critères d’acceptation vérifiables, puis les décline en plan et en tâches. Des skills, instructions spécialisées, et des sous-agents aux responsabilités bornées peuvent guider des étapes distinctes. Les tests, le typage et les contrôles automatisés apportent une validation déterministe ; la revue humaine vérifie le comportement attendu et la qualité du code.',
      'Pour ajouter une fonctionnalité web, on peut rédiger une spécification, découper le travail en tâches, produire le code, exécuter tests et contrôles, puis faire relire le résultat par une personne. Cette démarche ne dépend pas d’un fournisseur particulier.',
    ],
  },
  {
    id: 'interet-et-enjeux',
    title: 'Intérêt et enjeux pour le logiciel et le web',
    lead: 'Intérêt',
    paragraphs: [
      'Le développement agentique peut accélérer le prototypage, générer le code structurel d’une fonctionnalité, proposer des tests et aider à explorer une base de code existante. En réduisant le temps consacré à ces premières étapes, il laisse davantage de place à la conception et aux choix techniques.',
      'La vitesse de génération devient un piège sans garde-fous : des changements mal compris peuvent multiplier les duplications, dégrader la maintenabilité ou introduire des erreurs subtiles. Une sortie plausible et un build réussi ne prouvent pas que le comportement est correct.',
      'Ces gains de productivité reposent sur un cadrage en amont - spécifications précises, tâches bornées et permissions adaptées - puis sur une vérification systématique en aval : tests déterministes, typage strict, linter et relecture humaine du code et du comportement. La confidentialité et le coût des outils restent également à prendre en compte.',
    ],
  },
] as const;

export const monitoringReferences = [
  { name: 'Google Codelabs - Spec-Driven Development', url: 'https://codelabs.developers.google.com/sdd-agy-cli?hl=fr', kind: 'Référence primaire' },
  { name: 'Catalogue Google Codelabs', url: 'https://codelabs.developers.google.com/', kind: 'Ressource complémentaire' },
  { name: 'GitHub Spec Kit', url: 'https://github.github.com/spec-kit/', kind: 'Référence primaire' },
  { name: 'Anthropic - Agent Skills', url: 'https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills', kind: 'Référence primaire' },
  { name: 'Martin Fowler - Agentic Engineering', url: 'https://www.martinfowler.com/bliki/AgenticEngineering.html', kind: 'Référence primaire' },
  { name: 'Martin Fowler - Maintainability sensors for coding agents', url: 'https://martinfowler.com/articles/sensors-for-coding-agents.html', kind: 'Référence primaire' },
  { name: 'Kimi AI Resources', url: 'https://www.kimi.ai/fr/resources/', kind: 'Ressource complémentaire' },
  { name: 'Superhuman AI Archive', url: 'https://www.superhuman.ai/archive', kind: 'Ressource complémentaire' },
  { name: 'Archives Sloth Bytes', url: 'https://www.slothbytes.dev/archive', kind: 'Ressource complémentaire' },
] as const;

export type MonitoringLocale = 'fr' | 'en';

const monitoringSectionsEn: readonly { id: (typeof monitoringSections)[number]['id']; title: string; lead: string; paragraphs: readonly string[] }[] = [
  {
    id: 'veille-technologique',
    title: 'Technology monitoring in software and web development',
    lead: 'Technology',
    paragraphs: [
      'Technology monitoring means following changes in tools and practices to understand what could improve a product. Web languages, platforms and methods keep evolving, but an announcement alone is not enough reason to adopt them.',
      'I find topics through feeds, newsletters and videos, then focus on those relevant to software engineering or the web. I check useful claims against primary documentation and publications, and set aside announcements without sufficient evidence or topics too far removed from development.',
    ],
  },
  {
    id: 'developpement-agentique',
    title: 'Agentic development and its principles',
    lead: 'Agentic',
    paragraphs: [
      'A coding agent receives a goal and context, uses tools to read or change artifacts, then uses the results to decide what to do next. This loop needs a clear scope and permissions suited to each action.',
      'Spec-driven development starts with a need and verifiable acceptance criteria, then turns them into a plan and tasks. Skills, specialized instructions, and agents with bounded responsibilities can guide separate stages. Tests, types and automated checks provide deterministic validation; human review checks expected behavior and code quality.',
      'For a web feature, a team can write a specification, split the work into tasks, implement it, run tests and checks, then have a person review the result. This workflow does not depend on a particular vendor.',
    ],
  },
  {
    id: 'interet-et-enjeux',
    title: 'Benefits and risks for software and the web',
    lead: 'Benefits',
    paragraphs: [
      'Agentic development can speed up prototyping, generate a feature\'s structural code, suggest tests and help explore an existing codebase. Spending less time on those initial steps can leave more room for design and technical decisions.',
      'Generation speed becomes a trap without safeguards: poorly understood changes can create duplication, weaken maintainability or introduce subtle errors. Plausible output and a successful build do not prove that the behavior is correct.',
      'The productivity gains depend on clear preparation - precise specifications, bounded tasks and suitable permissions - followed by systematic checks: deterministic tests, strict typing, linting and human review of code and behavior. Privacy and tool costs also matter.',
    ],
  },
];

const monitoringReferencesEn: readonly { name: string; url: (typeof monitoringReferences)[number]['url']; kind: 'Primary reference' | 'Additional resource' }[] = monitoringReferences.map((reference) => ({
  name: reference.name === 'Catalogue Google Codelabs' ? 'Google Codelabs catalog' : reference.name === 'Archives Sloth Bytes' ? 'Sloth Bytes archive' : reference.name,
  url: reference.url,
  kind: reference.kind === 'Référence primaire' ? 'Primary reference' : 'Additional resource',
}));

export function getMonitoringContent(locale: MonitoringLocale) {
  return {
    lastReviewedAt,
    sections: locale === 'en' ? monitoringSectionsEn : monitoringSections,
    references: locale === 'en' ? monitoringReferencesEn : monitoringReferences,
  };
}
