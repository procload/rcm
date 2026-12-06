export const disciplines = {
  D: 'Design systems & interface engineering',
  A: 'Applied AI engineering',
  P: 'Independent product development',
} as const;

export type Discipline = keyof typeof disciplines;

interface Capability {
  id: `f${string}`;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  disciplines: readonly Discipline[];
  engagements: readonly string[];
}

export const capabilities = [
  {
    id: 'f01',
    number: '01',
    title: 'AI-Native Design Systems',
    shortTitle: 'AI-native design systems',
    description:
      'Getting a design system ready for coding agents as well as people, so what they build still looks and works like your product.',
    disciplines: ['D', 'A'],
    engagements: [
      'Component library assessments',
      'Agent-consumable documentation',
      'Design tokens & interface architecture',
      'Coherence across AI-generated experiences',
    ],
  },
  {
    id: 'f02',
    number: '02',
    title: 'AI Research & Evaluations',
    shortTitle: 'Research & evaluations',
    description:
      'Judging AI output as a working designer and engineer, and turning that judgment into criteria others can apply.',
    disciplines: ['D', 'A', 'P'],
    engagements: [
      'Benchmark development',
      'Coding agent evaluations',
      'Interface quality assessments',
      'Human-centered evaluation criteria',
    ],
  },
  {
    id: 'f03',
    number: '03',
    title: 'AI Engineering & Architecture',
    shortTitle: 'Engineering & architecture',
    description:
      'A second opinion on how an AI system is put together, before or after you build it.',
    disciplines: ['A'],
    engagements: [
      'Architecture reviews',
      'Model selection & agent design',
      'AI infrastructure & observability',
      'Evaluation strategy & governance',
    ],
  },
  {
    id: 'f04',
    number: '04',
    title: 'Engineering Practice & Workshops',
    shortTitle: 'Practice & workshops',
    description:
      'Helping a software team use coding agents well, in its own repository.',
    disciplines: ['A', 'P'],
    engagements: [
      'AI-assisted engineering workflows',
      'Repository architecture',
      'Coding agent configuration',
      'Quality strategy & focused workshops',
    ],
  },
  {
    id: 'f05',
    number: '05',
    title: 'Product Exploration & Prototyping',
    shortTitle: 'Exploration & prototyping',
    description:
      'Building a small working version of an idea so you can decide whether to keep going.',
    disciplines: ['D', 'P'],
    engagements: [
      'Product assessments',
      'Technical feasibility studies',
      'Interface explorations',
      'Tightly scoped proofs of concept',
    ],
  },
] as const satisfies readonly Capability[];
