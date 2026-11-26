---
title: "One-direction Margins"
date: "2012-06-21"
legacyPath: "/2012/06/21/one-direction-margins"
order: 43
subject: "CSS · Front-end"
---

[An interesting take](http://csswizardry.com/2012/06/single-direction-margin-declarations/) on something I've never really considered before: limiting your CSS margin declarations to one horizontal and one vertical direction, like so:

<figure class="archive-listing">
<figcaption>Listing 1 — CSS</figcaption>
<pre><code> div {
   margin-left: 1.5em;
   margin-top: 1.5em;
 }</code></pre>
</figure>

Which is opposed to how I normally write my margins with values on all four sides. The benefits of writing margins this way allow for greater control of vertical rhythm and also remove the worry of collapsible margins, which means one less thing to worry about. Nice trick.
