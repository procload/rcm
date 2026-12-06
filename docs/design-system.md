# Research Practitioner design system

The supplied A × B handoff is the visual reference. Its desktop and mobile screenshots use 1440 and 390 CSS pixels. The approved artifacts include the screenshots, tokens, and HTML mockups.

## Foundations

`src/styles/tokens.css` uses the handoff's semantic colors, the 1280px content measure, and responsive gutters. The paper background is `#F2F0E8`. Ink is `#23272A` and accent is `#2F5670`. Reserve the low-contrast rule and connector colors for boundaries and decorative lines. The global focus outline uses the accent at two pixels with a three-pixel offset.

Newsreader carries the editorial hierarchy, IBM Plex Sans carries body copy, and IBM Plex Mono carries references and labels. Font files and OFL licenses live in `public/fonts`. The normal Newsreader face retains optical sizing. A smaller regular italic cut covers occasional emphasis. The Plex Mono Medium subset retains Latin characters and punctuation used in diagrams and labels.

## Layout and figures

Use the shared content container, wrapping rail rows, and semantic section headings. On narrow screens the rail becomes a section label before its content. Marginal metadata should occur near the relevant text in the reading order. Typography, wrapping, and figure content determine breakpoints.

Use figures with captions for specimens and diagrams. Title figures by what they show rather than by number. Use numbers or codes only when the page refers to them elsewhere, such as the W– project codes, the field numbers and the strata chapter numerals. Section labels name their section without § numbering. Use simple connectors and preserve meaning in the text or an equivalent list when a graphic is redrawn for mobile. Preserve enough contrast to read every diagram without relying on color.

## Review

Compare desktop and mobile with the handoff before updating Playwright baselines. Use the pinned Chromium package and select baselines on the operating system where they were captured. Review changes in typography, reflow, rules, and figure captions alongside the rendered text at 320px. Use the Work filter and mobile menu with keyboard and pointer.

The initial baselines cover the primary templates, the paper, the article, the 404 and the open mobile menu. Practice contains the About content. The portrait space uses the original site's epigraph. The Midwest plates use a credited historical photograph and a previously published project artifact.

Chrome page zoom at 200% and 400% reflowed the eight main content templates without document-level horizontal scrolling. The mobile menu opened from the keyboard and restored focus when dismissed at 400% zoom.

Three mobile Lighthouse runs on a local production build recorded 100 performance, 100 accessibility, 0.9 s LCP, 0 CLS, and approximately 226 KiB total transfer. All seven primary templates outside the homepage also scored 100 for performance and accessibility in mobile and desktop Lighthouse runs on the hosted review build. These are lab results. Field metrics can be assessed once the production site has enough traffic.

In the November 26 review, Chrome exposed the homepage headings and the labeled Work filter through macOS accessibility with VoiceOver enabled. Activating Applied AI engineering updated the exposed result count from six to four and kept focus on the pressed filter. VoiceOver was restored to its prior off setting.
