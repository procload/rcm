---
code: W–07
title: Cinder
summary: Two phone-browser games and the small engine they share.
context: Spellbooks
group: independent
type: Games
disciplines: [P, D]
template: brief
period: '2026'
---

Cinder is a pair of games that run in a phone's browser, with nothing to install. They're new, and still changing most days.

[Spellbooks Keep](https://keep.spellbooks.ai) is a bomb arena. You drag to move and tap to drop a bomb. Play a run of battles against AI rivals, or send a link or QR code to as many as five friends and fight each other.

[Spellbooks Dungeon](https://dungeon.spellbooks.ai) is a co-op dungeon crawler with the same cast. It's a rescue game: the result card counts the apprentices you brought home before it counts anything else. A friend who opens your shared result plays the same floor and sees the time to beat.

The parts both games need live in Cinder Engine. It holds the touch controls, sprite drawing, character art, sound, and the connection to a multiplayer room. Each game pins a release and keeps its own rules. Rooms run on Cloudflare Durable Objects, one per room.

Most of the work has gone into how it feels under a thumb: a stick that appears wherever you touch, a camera that keeps the next tile in view, and a first round that's kind to someone who has never played.
