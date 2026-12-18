---
code: W–04
title: Waylon
summary: A household wizard that lives on a Raspberry Pi in the kitchen.
decision:
  title: Why a household AI should spend most of its time doing nothing.
  description: Waylon lives on a Raspberry Pi in our kitchen. Sometimes I’m just there for a glass of water.
context: Spellbooks
group: independent
type: Ambient computing
disciplines: [P, A]
template: brief
---

I was curious whether I could make a little computer feel like somebody who lived in our house. What I ended up with is Waylon, a dry, slightly old-fashioned wizard who lives on a small screen in the kitchen.

It’s easy to come up with things for a talking wizard to say. It’s considerably harder to come up with things I’d like to hear every time I walk into the kitchen.

At seven each morning he tells us what we have going on that day. A tap brings up the weather and the family calendar. Most of the time he just keeps watch.

When we set up a quest, he has a good reason to ask for the kids’ attention. They carry a handheld called a Stone from room to room, scanning cards to piece a spell back together.

One button on the Stone repeats the clue. The other asks for a hint. The kids get to decide when they’re stuck.

I run Waylon on a Raspberry Pi 5 with small Python services and local models for language and speech. Ordinary code tracks every quest, so a language model never decides whether a card was found.
