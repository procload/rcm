import { capabilities } from './capabilities';

type CapabilityId = (typeof capabilities)[number]['id'];
type Evidence = {
  project: string;
  connection: string;
};

interface Offer {
  slug: string;
  headline: string;
  intro: string;
  fit: readonly string[];
  engagement: string;
  scope: string;
  deliverables: readonly string[];
  evidence: readonly Evidence[];
}

export const serviceOffers = {
  f01: {
    slug: 'ai-native-design-systems',
    headline: 'Make your design system usable by coding agents.',
    intro:
      'When an agent builds a screen, does it use your components or make up its own? I help teams make the right path easier to find, for people and for the tools they work with.',
    fit: [
      'Your team already has a component library, but generated screens keep inventing buttons, colors, or interaction patterns.',
      'You want to see what better documentation and examples can fix before rebuilding the system.',
    ],
    engagement: 'Agent-readiness assessment',
    scope:
      'We pick one recurring product flow and a handful of components it uses. I look at how an agent finds those components, handles their states, and follows the patterns already in your code.',
    deliverables: [
      'A short report on component and token reuse, keyboard behavior, and what to fix first.',
      'A worked documentation example for one component or pattern.',
      'A reusable task your team can run again after making changes.',
    ],
    evidence: [
      {
        project: 'eldritch-ui',
        connection:
          'An independent design system made for people and coding agents, with explicit component states and a shared vocabulary.',
      },
      {
        project: 'microsoft-fabric-design-systems',
        connection:
          'The component-system work that shaped how I think about reuse across products and teams.',
      },
    ],
  },
  f02: {
    slug: 'ai-research-evaluations',
    headline: 'Write down what good looks like.',
    intro:
      'A demo tells you what a model can do once. An evaluation helps you see whether it can do the job repeatedly, where it falls short, and which failures are worth fixing.',
    fit: [
      'You’re comparing coding agents, prompts, or models against real work.',
      'You need to judge qualities that aren’t captured by a passing test alone, such as whether an interface is clear and operable.',
    ],
    engagement: 'Small evaluation pilot',
    scope:
      'We choose one task family and agree on the decision the evaluation needs to support. I work from representative examples you’re authorized to share or from synthetic examples.',
    deliverables: [
      'A small set of representative tasks with clear scoring criteria.',
      'A worked scoring pass that shows disagreements and failure patterns.',
      'A recommendation on what to test, automate, or keep under human review next.',
    ],
    evidence: [
      {
        project: 'enterprise-ai-platform',
        connection:
          'A conceptual paper on why evaluation and observability belong in a shared AI platform.',
      },
      {
        project: 'spellbooks-learn',
        connection:
          'A product example where the quality of generated material depends on reading level, learning goals, and what a child is asked to do.',
      },
    ],
  },
  f03: {
    slug: 'ai-engineering-architecture',
    headline: 'Get a second opinion on your AI architecture.',
    intro:
      'I help teams work through one important technical decision before they commit to a build, or see what needs to change in an AI system they already run.',
    fit: [
      'A feature works in a prototype and you’re deciding what it takes to support it in production.',
      'You need to choose between models, a simple workflow, or an agent, and understand what each choice costs you.',
    ],
    engagement: 'Architecture review',
    scope:
      'We start with one system or pending decision. I review the design and walk through a representative request with your team, including what happens when a provider is slow, a model gives a bad answer, or a request shouldn’t go through.',
    deliverables: [
      'An annotated system diagram and a short decision memo.',
      'Tradeoffs and priorities for routing, reliability, cost, or visibility into failures, where relevant.',
      'The next experiment or implementation slices I’d tackle, in order.',
    ],
    evidence: [
      {
        project: 'enterprise-ai-platform',
        connection:
          'Public, conceptual work on access, routing, fallback, evaluation, and governance.',
      },
      {
        project: 'waylon',
        connection:
          'An independent example of making practical choices about what runs locally and how an AI system fits into everyday use.',
      },
    ],
  },
  f04: {
    slug: 'engineering-practice-workshops',
    headline: 'Use coding agents in the codebase you already have.',
    intro:
      'I work with a small engineering team on a real task from its backlog. The point isn’t to write a clever prompt. It’s to get a change you can understand, verify, and review.',
    fit: [
      'Your team is generating more code but spending too much time reviewing it.',
      'You have a repository people know well, but agents routinely miss its conventions or tests.',
    ],
    engagement: 'Working session with your team',
    scope:
      'We choose one bounded change in an approved sandbox or branch. Together we decide what context an agent needs, what it can do on its own, and where a human should step in.',
    deliverables: [
      'A practical walkthrough from brief to review, using a task your team recognizes.',
      'A short set of repository instructions and verification checks the team can keep.',
      'A written recap of what worked, what slowed us down, and what to try next.',
    ],
    evidence: [
      {
        project: 'eldritch-ui',
        connection:
          'An example of giving coding agents concrete rules and examples rather than asking them to infer the design.',
      },
      {
        project: 'cinder',
        connection:
          'Two browser games and a shared engine, an example of separating reusable behavior from project-specific work.',
      },
    ],
  },
  f05: {
    slug: 'product-exploration-prototyping',
    headline: 'Build just enough to find out.',
    intro:
      'Some questions are easier to answer with a working thing than with another meeting. I design and build small prototypes around the part of an idea you most need to understand.',
    fit: [
      'You have a new interaction in mind and need to see whether it actually feels useful.',
      'You want to test the riskiest technical assumption before funding a full build.',
    ],
    engagement: 'One-flow prototype',
    scope:
      'We agree on one question, one audience, and one path through the experience. I build only what’s needed to put that path in someone’s hands.',
    deliverables: [
      'A working prototype of the agreed flow, with source and a brief handoff.',
      'Notes on what’s real, what’s simulated, and what still needs testing.',
      'A recommendation on whether to stop, try a different approach, or build further.',
    ],
    evidence: [
      {
        project: 'spellbooks-learn',
        connection:
          'A reading and math product that started from a concrete problem: making practice feel worth doing.',
      },
      {
        project: 'waylon',
        connection:
          'A prototype that explores what changes when an AI interface lives in a room instead of a browser tab.',
      },
    ],
  },
} as const satisfies Record<CapabilityId, Offer>;

export function serviceUrl(id: CapabilityId) {
  return `/collaborate/${serviceOffers[id].slug}/`;
}
