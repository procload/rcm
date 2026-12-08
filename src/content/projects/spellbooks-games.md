---
code: W–07
title: Spellbooks Games
summary: Three phone-browser games and the small engine they share.
context: Spellbooks
group: independent
type: Games
disciplines: [P, D]
template: brief
period: '2026'
---

Spellbooks Games is a set of three games that run in a phone's browser, with nothing to install. They're new, and still changing most days. Until December 2026 they were the Cinder games. Cinder is now the name of the engine underneath them.

[Spellbooks Keep](https://keep.spellbooks.ai) is a bomb arena. You drag to move and tap to drop a bomb. Play a campaign of battles against AI rivals, or send a link or QR code to as many as five friends and fight each other.

[Spellbooks Dungeon](https://dungeon.spellbooks.ai) is a co-op dungeon crawler with the same cast. It's a rescue game: the result card counts the apprentices you brought home before it counts anything else. A friend who opens your shared result plays the same floor and sees the time to beat.

[Spellbooks Hearth](https://house.spellbooks.ai) is the quiet one. It starts with a cold cottage and a wild patch of land, and you make it home a little at a time: clear the ground, plant a row, water it, come back tomorrow.

The parts all three need live in Cinder Engine. It holds the touch controls, sprite drawing, character art, sound, and the connection to a multiplayer room. Each game pins a release and keeps its own rules. Keep and Dungeon run their rooms on Cloudflare Durable Objects, one per room.

Most of the work has gone into how it feels under a thumb: a stick that appears wherever you touch, a camera that keeps the next tile in view, and a first round that's kind to someone who has never played.

Two pieces are in progress now, and Hearth is first in line for both. Neither has shipped yet.

The first is a character creator. Instead of choosing one of six heroes, a player builds their own: face, body, headwear, clothing, and something to hold. A character is saved as a short recipe rather than a picture, and the engine draws it into the same sprite sheet the heroes use, so one character can walk through all three games.

The second is Spellbooks Play, one sign-in for the games. A child can start with a lantern key, a card with a QR code and four short words, and no email. A parent's email or a Spellbooks Learn account can be added later. Learn will send finished reading and math work back as small gifts, like a hat or a familiar, and those never change how strong anyone is in a game. Playing without signing in stays exactly as it is.
