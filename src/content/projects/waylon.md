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

Waylon is a dry, slightly old-fashioned household wizard. I gave him a small screen in our kitchen, a room the whole family uses for reasons that rarely have anything to do with a wizard.

Most of the time he just keeps watch. A tap brings up the weather and the family calendar. I want to be able to check when we need to leave the house without getting into a conversation about it.

When we set up a quest, he has a good reason to ask for the kids’ attention. They carry a handheld called a Stone from room to room, scanning cards to piece a spell back together.

One button on the Stone repeats the clue. The other asks for a hint. The kids get to decide when they’re stuck.

I run Waylon on a Raspberry Pi 5 with small Python services and local models for language and speech. Ordinary code tracks every quest, so a language model never decides whether a card was found.
