import { capabilities } from './capabilities';
import { site } from './site';

type CapabilityId = (typeof capabilities)[number]['id'];
type Evidence =
  | { project: string; connection: string }
  | { title: string; href: string; connection: string };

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
    headline: 'A design system a coding agent can follow.',
    intro:
      'Ask an agent for a new screen and it will often invent a button you already have. I look at why, and at what your system would need to say for the agent to reach for the real one.',
    fit: [
      'You have a component library, and generated screens still show up with their own buttons, colors, and spacing.',
      'You’d like to know how far better documentation and examples will get you before anyone proposes a rebuild.',
    ],
    engagement: 'Agent-readiness assessment',
    scope:
      'We pick one flow your product builds over and over, and the handful of components it uses. I ask an agent to build it the way your team would. Then I look at what it found, what it got wrong about states, and where it ignored patterns already in your code.',
    deliverables: [
      'A short report on what got reused, what got reinvented, how the result works from a keyboard, and what to fix first.',
      'One component or pattern documented as a worked example for the rest.',
      'The task itself, so your team can run it again after making changes.',
    ],
    evidence: [
      {
        project: 'eldritch-ui',
        connection:
          'The Spellbooks design system. Its foundations, components, and guidance are written so a coding agent can follow them as easily as a person can.',
      },
      {
        project: 'microsoft-fabric-design-systems',
        connection:
          'I led the team that built the Fabric UX component system. Most of my opinions about reuse come from there.',
      },
    ],
  },
  f02: {
    slug: 'ai-research-evaluations',
    headline: 'Write down what good looks like.',
    intro:
      'A demo shows what a model did once. An evaluation shows whether it does the job most of the time, where it falls short, and which failures are worth fixing.',
    fit: [
      'You’re comparing models, prompts, or coding agents on work your team actually does.',
      'Some of what you care about won’t show up in a passing test, like whether an interface is clear and usable.',
    ],
    engagement: 'Small evaluation pilot',
    scope:
      'We choose one kind of task and name the decision the evaluation has to inform. I work from examples you’re cleared to share, or from synthetic ones.',
    deliverables: [
      'A small set of representative tasks, each with scoring criteria someone else could apply.',
      'One scored pass, showing where the failures cluster and where reviewers disagree.',
      'A recommendation on what to automate, what to keep in front of a person, and what to test next.',
    ],
    evidence: [
      {
        project: 'enterprise-ai-platform',
        connection:
          'A conceptual paper on enterprise AI platforms. One of its threads is seeing what models do in use and where their behavior changes.',
      },
      {
        project: 'spellbooks-learn',
        connection:
          'It turns a parent’s description into a short reading passage with questions. Whether the passage suits that child is the kind of quality a passing test won’t tell you.',
      },
    ],
  },
  f03: {
    slug: 'ai-engineering-architecture',
    headline: 'A second opinion on your AI architecture.',
    intro:
      'I help a team think through one technical decision before it commits to a build. Or I look at a system that’s already running and say what I’d change.',
    fit: [
      'A feature works as a prototype, and you’re working out what it takes to run it in production.',
      'You’re choosing between a single model call, a fixed workflow, and an agent, and want to know what each one costs you.',
    ],
    engagement: 'Architecture review',
    scope:
      'We start with one system or one pending decision. I read the design, then walk a representative request through it with your team. We cover the bad days too: a slow provider, a wrong answer, a request that should have been refused.',
    deliverables: [
      'An annotated system diagram and a short decision memo.',
      'The tradeoffs as I see them in routing, reliability, cost, and seeing failures, wherever they apply.',
      'The next experiments or pieces of work I’d take on, in order.',
    ],
    evidence: [
      {
        project: 'enterprise-ai-platform',
        connection:
          'A conceptual paper on model access, reliability, and governance in a large company. I wrote it in a personal capacity, and it doesn’t describe any one company’s systems.',
      },
      {
        project: 'waylon',
        connection:
          'Local models handle language and speech on a Raspberry Pi. Ordinary code keeps track of every quest, so a model never decides whether a card was found.',
      },
    ],
  },
  f04: {
    slug: 'engineering-practice-workshops',
    headline: 'Coding agents, in the codebase you already have.',
    intro:
      'I sit down with a small engineering team and a real task from its backlog. We work until there’s a change the team can understand, verify, and review.',
    fit: [
      'Your team is generating more code than it can comfortably review.',
      'People know the repository well, and agents keep missing its conventions and skipping its tests.',
    ],
    engagement: 'Working session with your team',
    scope:
      'We choose one bounded change, in a sandbox or branch you’ve approved. Together we work out what the agent needs to know, what it can do alone, and where a person should step in.',
    deliverables: [
      'A walkthrough from brief to review, on a task your team recognizes.',
      'A short set of repository instructions and checks for the team to keep.',
      'A written recap of what worked, what slowed us down, and what to try next.',
    ],
    evidence: [
      {
        project: 'eldritch-ui',
        connection:
          'A design system with guidance written for coding agents as well as people. Writing instructions for a repository is much the same job.',
      },
      {
        title: 'The Grimoire',
        href: site.links.grimoire,
        connection:
          'The Spellbooks journal, where I keep notes on agentic coding and keeping skills sharp.',
      },
    ],
  },
  f05: {
    slug: 'product-exploration-prototyping',
    headline: 'Build just enough to find out.',
    intro:
      'A rough working version answers questions that a document can’t. I design and build small prototypes around the part of an idea you most need to understand.',
    fit: [
      'You have an interaction in mind and can’t tell from mockups whether it’s any good.',
      'You want to test the riskiest technical assumption before paying for a full build.',
    ],
    engagement: 'One-flow prototype',
    scope:
      'We agree on one question, one audience, and one path through the experience. I build what it takes to put that path in someone’s hands, and nothing else.',
    deliverables: [
      'A working prototype of the agreed flow, with source and a brief handoff.',
      'Notes on what’s real, what’s faked, and what still needs testing.',
      'My recommendation on whether to stop, change direction, or keep building.',
    ],
    evidence: [
      {
        project: 'spellbooks-learn',
        connection:
          'A reading and math app for families, built around what a child already loves. I designed and built it myself.',
      },
      {
        project: 'waylon',
        connection:
          'A household wizard on a small screen in our kitchen, with a handheld the kids carry on quests. I did the design, the code, and the hardware.',
      },
    ],
  },
} as const satisfies Record<CapabilityId, Offer>;

export function serviceUrl(id: CapabilityId) {
  return `/collaborate/${serviceOffers[id].slug}/`;
}
