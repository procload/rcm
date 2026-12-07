import fabricDialog from '../assets/projects/fabric-dialog.webp';
import fabricFilter from '../assets/projects/fabric-filter-pill.webp';
import fluentMessageBar from '../assets/projects/fluent-message-bar.webp';
import fluentBadge from '../assets/projects/fluent-badge-forced-colors.webp';
import learnParent from '../assets/projects/learn-parent-review.webp';
import learnStudent from '../assets/projects/learn-reading-question.webp';
import waylonStudy from '../assets/projects/waylon-study.webp';
import waylonStone from '../assets/projects/waylon-stone.webp';

const fabricStorybook =
  'https://fabricux-c6c9fchnggh3d5dn.b02.azurefd.net/?path=/story/';

export const fabricEvidence = [
  {
    image: fabricDialog,
    title: 'Dialog · edit profile',
    alt: 'An open Edit profile dialog with focus on Display name and Confirm and Cancel buttons.',
    caption:
      'In the Fabric UX Storybook, opening the form moves keyboard focus to Display name. Escape closes the dialog and returns focus to Open dialog.',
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
      'The Filter Pill exposes a checked state as a checkbox. Clicking changes it from off on the left to selected on the right.',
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
    title: 'MessageBar · save confirmation and error',
    alt: 'Two Fluent MessageBars. The first confirms a save in green. The second announces an error in red and offers a Retry button.',
    caption:
      'I wrote the spec and implemented MessageBar for Fluent UI Web Components. This local demo uses the published component to show a routine save and an error with a recovery action.',
    sources: [
      {
        href: 'https://github.com/microsoft/fluentui/pull/31669',
        label: 'MessageBar spec',
      },
      {
        href: 'https://github.com/microsoft/fluentui/pull/31708',
        label: 'MessageBar implementation',
      },
      {
        href: 'https://storybooks.fluentui.dev/web-components/?path=/story/components-messagebar--intent',
        label: 'Fluent MessageBar intent story',
      },
    ],
  },
  {
    image: fluentBadge,
    title: 'Badge · standard and forced colors',
    alt: 'Three labeled Fluent badges in the standard palette above and in the browser’s black-and-white forced-colors palette below.',
    caption:
      'I added high-contrast styles to the upstream Badge. In this local demo, the browser’s forced-colors mode replaces the theme palette, and the badge labels and boundaries remain visible.',
    sources: [
      {
        href: 'https://github.com/microsoft/fluentui/pull/31234',
        label: 'Badge high-contrast pull request',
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
      'The parent reviews the passage and answer key, gives the quest to a learner, and can open it on the same device. Captured in Spellbooks Learn with a synthetic account and activity.',
  },
  {
    image: learnStudent,
    title: 'Learner · answer a reading question',
    alt: 'The learner chooses Beside the path and sees feedback explaining where the seed was growing.',
    caption:
      'After the learner answers the first question in the same demo quest, Learn shows feedback that points back to the passage.',
  },
];

export const waylonEvidence = [
  {
    image: waylonStudy,
    title: 'Study · prepare a quest',
    alt: 'The Study opens The Borrowed Spark and lists Moon, Star, and Hearth cards to place before play.',
    caption:
      'The Study workspace showing The Borrowed Spark, an example quest. The grown-up checks the equipment and places the cards before starting.',
    sources: [
      {
        href: 'https://waylon.spellbooks.ai/#h-study',
        label: 'Waylon’s published Study capture',
      },
    ],
  },
  {
    image: waylonStone,
    title: 'Stone · find the Moon card',
    alt: 'The Stone’s handheld display shows a pixel moon, Find Moon, and the two controls Clue and Hint.',
    caption:
      'A clue screen from the handheld Stone. Its two buttons let a player read the current clue or ask for a hint.',
    sources: [
      {
        href: 'https://waylon.spellbooks.ai/images/stone-moon.png',
        label: 'Waylon’s published Stone capture',
      },
    ],
  },
];
