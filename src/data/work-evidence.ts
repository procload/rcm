import fabricDialog from '../assets/projects/fabric-dialog.webp';
import fabricFilter from '../assets/projects/fabric-filter-pill.webp';
import fluentMessageBar from '../assets/projects/fluent-message-bar.webp';
import fluentBadge from '../assets/projects/fluent-badge-forced-colors.webp';
import learnParent from '../assets/projects/learn-parent-review.webp';
import learnStudent from '../assets/projects/learn-reading-question.webp';
import waylonStudy from '../assets/projects/waylon-study.webp';
import waylonStone from '../assets/projects/waylon-stone.webp';
import { site } from './site';

const fabricStorybook = `${site.links.fabricUx}?path=/story/`;

export const fabricEvidence = [
  {
    image: fabricDialog,
    title: 'Dialog · edit profile',
    alt: 'An open Edit profile dialog with focus on Display name and Confirm and Cancel buttons.',
    caption:
      'Opening this form puts keyboard focus in the first field. Escape closes it and sends focus back to the button that opened it.',
    sources: [
      {
        href: `${fabricStorybook}fabricweb_dialog--with-form`,
        label: 'Fabric UX Dialog story',
      },
    ],
  },
  {
    image: fabricFilter,
    title: 'Filter Pill · off and selected',
    alt: 'The Fabric UX Filter Pill before and after selection.',
    caption:
      'A Filter Pill is a checkbox underneath, so a screen reader says whether it is checked. Off is on the left and selected is on the right.',
    sources: [
      {
        href: `${fabricStorybook}fabricweb_filter-pill--default`,
        label: 'Fabric UX Filter Pill story',
      },
    ],
  },
];

export const fluentEvidence = [
  {
    image: fluentMessageBar,
    title: 'MessageBar · a save and an error',
    alt: 'Two Fluent MessageBars. The first confirms a save in green. The second announces an error in red and offers a Retry button.',
    caption:
      'I wrote the spec for MessageBar and then built it. Here it confirms a save and reports an error with a way to retry. I made this demo locally with the published component.',
    sources: [
      {
        href: 'https://github.com/microsoft/fluentui/pull/31669',
        label: 'My MessageBar spec',
      },
      {
        href: 'https://github.com/microsoft/fluentui/pull/31708',
        label: 'My MessageBar pull request',
      },
      {
        href: 'https://storybooks.fluentui.dev/web-components/?path=/story/components-messagebar--intent',
        label: 'Fluent MessageBar story',
      },
    ],
  },
  {
    image: fluentBadge,
    title: 'Badge · standard and forced colors',
    alt: 'Three labeled Fluent badges in the standard palette above and in the browser’s black-and-white forced-colors palette below.',
    caption:
      'I added high-contrast styles to Badge. When someone turns on forced colors, the browser throws out the theme palette. The labels and borders still show. This is a local demo.',
    sources: [
      {
        href: 'https://github.com/microsoft/fluentui/pull/31234',
        label: 'My Badge pull request',
      },
    ],
  },
];

export const learnEvidence = [
  {
    image: learnParent,
    title: 'Parent · review and assign',
    alt: 'A parent reviews a reading passage and questions for The garden discovery and sees that the activity has been given to the demo learner.',
    caption:
      'The parent reads the passage and the answer key, then gives the quest to a learner. They can open it on the same device. The account and the activity here are made up.',
  },
  {
    image: learnStudent,
    title: 'Learner · answer a reading question',
    alt: 'The learner chooses Beside the path and sees feedback explaining where the seed was growing.',
    caption:
      'The learner answers the first question of the same quest. The feedback points back to the passage.',
  },
];

export const waylonEvidence = [
  {
    image: waylonStudy,
    title: 'Study · prepare a quest',
    alt: 'The Study opens The Borrowed Spark and lists Moon, Star, and Hearth cards to place before play.',
    caption:
      'The Study is where a grown-up gets a quest ready. This one is The Borrowed Spark, an example. They check the equipment and place the cards before play starts.',
    sources: [
      {
        href: 'https://waylon.spellbooks.ai/#h-study',
        label: 'The Study on the Waylon site',
      },
    ],
  },
  {
    image: waylonStone,
    title: 'Stone · find the Moon card',
    alt: 'The Stone’s handheld display shows a pixel moon, Find Moon, and the two controls Clue and Hint.',
    caption:
      'A clue screen on the Stone. One button reads the current clue and the other asks for a hint.',
    sources: [
      {
        href: 'https://waylon.spellbooks.ai/images/stone-moon.png',
        label: 'The Stone on the Waylon site',
      },
    ],
  },
];
