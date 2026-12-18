---
title: "Oakville's EV problem is a scheduling problem"
slug: "oakville-ev-charging-timer-peak"
date: "2026-12-16"
excerpt: "Oakville Hydro is part of a project that coordinates EV charging so cars do not all start at once. The interesting part is not the AI label. It is the timer peak it is trying to flatten."
image: "/blog/oakville-ev-charging-timer-peak.jpg"
status: "Published"
sources:
  - label: "BluWave-ai: Federal Government of Canada joins BluWave-ai and Ontario utilities for $14M EV and distribution grid load management AI project (December 15, 2026)"
    url: "https://www.bluwave-ai.com/blog/federal-government-of-canada-joins-bluwave-ai-and-ontario-utilities-for-14m-ev-and-distribution-grid-load-management-ai-project"
  - label: "Charge News Canada: Federal $2M boost takes BluWave-ai's EV grid-smoothing project to $14M"
    url: "https://chargenews.ca/blog/bluwave-ai-nrcan-ev-grid-load-canada-2026/"
  - label: "Government of Canada via Education News Canada: Canada invests in smart grid technology for more reliable and affordable electricity (December 15, 2026)"
    url: "https://educationnewscanada.com/social/qgl1/article/education/level/university/1/1234549/Canada-invests-in-smart-grid-technology-for-more-reliable-and-affordable-electricity.htm"
---

Every EV driver who charges at home knows the move. You plug in, set the car to start when electricity gets cheap overnight, and go to bed.

Now picture a whole street doing exactly that, at exactly the same minute. That is the problem Oakville Hydro signed up to help solve, and on December 15 it got federal money behind it.

Natural Resources Canada announced over $2 million through its Energy Innovation Program for Ottawa company BluWave-ai to demonstrate software that uses AI to optimize charging and reduce peak demand from thousands of EVs across Ontario. BluWave-ai says the wider project now totals $14 million, with four Ontario utilities taking part: Oshawa Power, Oakville Hydro, Enova Power, and Essex Powerlines. The utility partnership itself was first announced in July, so this week is new funding for an existing rollout, not a brand new idea.

## The timer peak

The phrase I keep coming back to in the announcement is "timer peak."

Cheap overnight rates are supposed to spread charging out. But if everyone's timer fires at the start of the cheap window, you have not spread anything. You have built a new peak, on purpose, with software. It is the electrical version of every app on a server starting its backup job at midnight.

BluWave-ai says its EV Everywhere platform coordinates connected cars so charging is staggered against local limits, including substation and transformer loads, while also supporting the wider provincial grid run by the Independent Electricity System Operator (IESO). The driver side matters just as much: the company says the target charge by your chosen departure time comes first, and drivers can opt out.

> The grid does not need every car to charge slower. It needs cars to stop all starting at the same second.

## What the numbers claim

These figures come from BluWave-ai's own announcement, so treat them as company-reported results from its work so far, not independent measurements:

| Claim | Figure |
|---|---|
| Ontario EVs now, and projected by 2029 | Over 300,000, toward 500,000 |
| Evening load at 500,000 EVs | 1 to 2 GW, per the company |
| Peak demand cut in timer-peak management | Up to 32% |
| Average peak EV charging load reduction | 21.7%, up to 35% |
| Driver opt-out rate | About 4% on average |
| Possible deferred infrastructure value | $2.3M to $7.9M per 1,000 EVs |

That last row is the one utilities care about. The expensive answer to EV growth is bigger transformers and substation upgrades on streets that were never built for every driveway drawing like a small workshop. If software can push some of that work years into the future by using the flexibility already parked in driveways, that is real money saved, and it is saved by scheduling, not by generating a single extra watt.

Oakville Hydro's Jeff Mocha put the local version plainly in the announcement: Oakville is a high-growth community with rising EV adoption and rising distribution demand, and coordinated charging can reduce the risk of localized grid constraints. That is a Halton problem I recognize. The constraint is rarely "Ontario does not have enough electricity tonight." It is "this feeder, this transformer, this street, at 11 p.m."

## What I would ask before enrolling a car

I like this idea, and I still have a software person's checklist for it:

```text title="Questions for any managed charging program"
Override    Can I force a full charge right now, in one tap?
Deadline    Is my departure charge guaranteed, or best effort?
Data        What telemetry leaves the car, and who keeps it?
Exit        Can I leave the program without penalty?
Failure     If the platform is down, does the car just charge?
```

That last one is the design question that decides whether this feels like infrastructure or a gadget. A managed charging system that fails safe, meaning the car charges normally when the coordinator disappears, is easy to trust. One that leaves you with a half-charged car because a cloud service had a bad night will lose people fast, and the reported 4% opt-out rate suggests drivers so far have not felt trapped.

There is also a fairness question hiding in the scheduling. Somebody's car charges later than somebody else's. Done well, that rotation is invisible, because everyone still leaves with the charge they asked for. Done badly, the same houses always get pushed. That is an algorithm design choice, and it deserves to be visible.

## Why this one is worth watching

Most grid stories are about building things: generation, transmission lines, data centres arguing about power. This one is about coordinating things that already exist. The cars are bought, the chargers are installed, the overnight hours are empty. The missing piece is a scheduler that knows about the transformer at the end of the street.

If it works at scale in places like Oakville, the cheapest battery on the grid turns out to be the one already parked in your driveway, as long as it does not all wake up at once.
