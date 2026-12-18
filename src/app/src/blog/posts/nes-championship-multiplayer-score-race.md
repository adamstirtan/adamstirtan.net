---
title: "NES Championship: three games, four phones, one score race"
slug: "nes-championship-multiplayer-score-race"
date: "2026-12-11"
excerpt: "What started as a Christmas party game grew into its own multiplayer app: two to four players race Donkey Kong, Dr. Mario, and Super Mario Bros. 3 at the same time, with every score read from the emulated console's memory."
image: "/blog/nes-championship-multiplayer-score-race.jpg"
status: "Published"
sources:
  - label: "JSNES, a JavaScript NES emulator"
    url: "https://github.com/bfirsh/jsnes"
---

The Wizard Challenge in our Christmas party app was supposed to be the end of it. One game, one guest, three scripted rivals, done. Then I kept thinking about the obvious next step: what if the rivals were real people, on their own phones, playing at the same time?

That became NES Championship, a separate little app I built with Muse and self-host at home. Two to four players join a lobby, and everyone races the same game at the same time across three rounds.

![The NES Championship home screen, with Find match, private lobby, join by code, the three rounds, and 90s style visit and games counters](/blog/nes-championship-multiplayer-score-race-home.png)

## The championship

| Round | Game | Clock | Points |
|---|---|---:|---:|
| 1 | Donkey Kong | 2:00 | 1,000 max |
| 2 | Dr. Mario | 2:00 | 1,000 max |
| Finale | Super Mario Bros. 3 | 2:30 | 2,000 max |

Raw scores cannot be compared across games, so each round is normalized. The round winner gets the full points, and everyone else gets their percentage of the winner's score. Finish at half the winner's Donkey Kong score and you bank 500 points. The Super Mario Bros. 3 finale counts double, so a comeback is always possible and nobody can coast through it.

Losing ends your round. Run out of lives, fill the Dr. Mario bottle, or die for the last time in the finale, and your score locks in while you watch the others finish. No restarts, no second chances. That rule does more for the tension than any of the 90s styling.

![Animated gameplay capture from the Super Mario Bros. 3 finale, mid jump over a pipe in World 1-1 with a score of 200 on the board](/blog/nes-championship-multiplayer-score-race-gameplay.gif)

## How it works

Each phone runs the emulator locally. The emulator is JSNES, a JavaScript NES emulator, and I use its lower level `NES` class so the app controls the canvas, audio, and input itself. The server never sees video. It owns the lobby, the round clock, the standings, and the results, and talks to the phones over WebSockets.

Every phone reads its own score out of the emulated console's memory and sends it to the server twice a second. Each game stores that score differently, which was the fiddliest part of the whole build:

```ts title="Three games, three score formats"
const mem = nes.cpu.mem

// Donkey Kong: six digit BCD at $0025-$0027
// Dr. Mario: six digit bytes at $0728-$072D, least significant first
// Super Mario Bros. 3: three bytes at $0715-$0717, times 10
const smb3Score = ((mem[0x0715] << 16) | (mem[0x0716] << 8) | mem[0x0717]) * 10
```

I verified each address headlessly before trusting it: scripted runs in Node, poking known situations into memory and checking the score that came back. A four virus clear in Dr. Mario had to read 3,000, and it did. The same memory watching detects game over in all three games, including the neat trick in Super Mario Bros. 3 where dying on your last life underflows the lives counter to 255.

Nobody touches a menu, either. During the countdown, each emulator runs a scripted setup behind a break time modal: timed Start presses for Donkey Kong and Dr. Mario, and Super Mario Bros. 3 walks itself right, up, and into level 1-1. Then everything freezes until the shared clock starts, so nobody loses a second, or a life, to navigation.

> The server is the referee, the phones are the consoles, and the scoreboard is just memory, read twice a second.

## The stack

- **Frontend:** Vue 3, TypeScript, and Vite, with a floating swipe joystick and a combined B and A touch surface for running jumps. Keyboard input works too: arrows or WASD, `Z` and `X` for B and A.
- **Server:** a small Node process using the `ws` WebSocket library. Lobbies, the synchronized clock, standings, a spectator view, and a Hall of Fame all live there.
- **Hosting:** one Docker container on my Mac mini at home, behind Caddy for HTTPS. Stats persist in a JSON file on a mounted volume. No cloud bill, no database, nothing to wake up.
- **Built with Muse:** I directed, playtested, and argued about the details. It wrote a lot of the code, including the headless score verification.

The home page leans into the bit: 90s hit counters for visits and games played, a Hall of Fame with the top five scores per game, and a rematch button on the podium so a championship can immediately run back.

I am keeping the link to friends and family rather than posting it here, since it is built around games I do not own. But as a build, it is one of my favourites this year: a real multiplayer system, synchronized clocks, memory archaeology in three old games, and a scoreboard that makes a two minute Donkey Kong run feel like a final.
