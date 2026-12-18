---
title: "I recreated The Wizard's Video Armageddon final for our Christmas party"
slug: "recreating-video-armageddon-christmas-party"
date: "2026-12-09"
excerpt: "Our Christmas party app now has a Wizard Challenge: a 2:30 Super Mario Bros. 3 score race in the browser against Moira, Lucas, and Jimmy Woods, with the score read straight from the emulated console's memory."
image: "/blog/recreating-video-armageddon-christmas-party.jpg"
status: "Published"
sources:
  - label: "Wikipedia, The Wizard (1989 film)"
    url: "https://en.wikipedia.org/wiki/The_Wizard_(1989_film)"
  - label: "JSNES, a JavaScript NES emulator"
    url: "https://github.com/bfirsh/jsnes"
---

If you grew up with an NES, there is a good chance *The Wizard* lives somewhere in your head. The 1989 film sent Jimmy Woods to a tournament called Video Armageddon, introduced *Super Mario Bros. 3* to North America, and gave Lucas Barton a Power Glove and a line people still quote.

So for our Christmas party app, I built the final. It is called The Wizard Challenge, and it turns a guest's phone into a small, slightly unfair score race.

## The race

You play *Super Mario Bros. 3* in the browser for 2 minutes and 30 seconds. The clock does not start on the title screen or the world map. It starts when you actually get into level 1-1, which keeps the race about playing rather than menu navigation.

Three scripted rivals climb the leaderboard beside you:

| Rival | Final score to beat |
|---|---:|
| Moira | 10,000 |
| Lucas | 17,500 |
| Jimmy Woods | 25,000 |

They are not other players and they are not an AI playing the game. Each one follows a scoring curve I tuned by hand, so Moira starts slowly, Lucas is steadier, and Jimmy jumps out early and surges again near the end. A live board sorts all four of us as the clock runs down, with bars showing how close each score is to Jimmy's pace.

> The rivals are theatre, not opponents. The real challenge is scoring fast while a leaderboard tells you, second by second, that Jimmy Woods is getting away.

## Reading the score from memory

The emulator is JSNES, a JavaScript NES emulator that runs in the browser. I use its lower level `NES` class rather than a ready made frontend, because I need my own canvas, audio, controls, and race logic around it.

The part I enjoyed most is the score. There is no score API to call. The game keeps its score in the emulated console's memory, so the app reads three bytes, combines them, and multiplies by 10, which is how the game stores the number it displays:

```ts title="Reading the score from NES memory"
const mem = nes.cpu.mem
const scoreRaw = (mem[0x0715] << 16) | (mem[0x0716] << 8) | mem[0x0717]
const score = scoreRaw * 10
```

That same memory watching tells the app when you have reached 1-1, so the race clock can start at the right moment. The app keeps your peak score during the run, and when time expires that peak is what gets saved to the party high score board.

## Controls for a phone at a party

Nobody at a Christmas party is pairing a controller before playing a two minute game, so the phone controls had to be forgiving:

- A virtual joystick appears where your thumb lands, and swiping sets the direction.
- The A and B buttons accept a slide between them, so run and jump can blur together the way they do on a real pad.
- Keyboard and gamepad input also work for anyone playing on a computer.

When the run ends, the result screen shows your score, your final place out of four, and Lucas in the Power Glove, because some moments deserve a trophy image. A finished play also earns party points and a candy cane for our Christmas movie vote, and your best score joins the Video Armageddon high score list.

## Why build this at all

Partly nostalgia, obviously. But it is also a neat little systems problem in party clothes: emulate the console, read its memory without disturbing it, invent rivals who feel alive, and wrap it in controls a guest can use with one thumb and a drink in the other hand.

Jimmy's 25,000 is beatable. Whether anyone at the party beats it while the room watches is the part I cannot code.
