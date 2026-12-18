---
title: "We all wanted to pay down the tech debt. We never did."
slug: "tech-debt-margin-call"
date: "2026-12-18"
excerpt: "At Paper, everyone agreed the tech debt mattered and nobody could find the time for it. A new Krebs on Security piece explains why that old scheduling problem just became a security problem."
image: "/blog/tech-debt-margin-call.jpg"
status: "Published"
sources:
  - label: "Krebs on Security: AI Attack Tools are Making Margin Calls on Tech Debt (December 15, 2026)"
    url: "https://krebsonsecurity.com/2026/12/ai-attack-tools-are-making-margin-calls-on-tech-debt/"
  - label: "Paper"
    url: "https://paper.co"
---

When I worked at Paper, we struggled to allocate time for tech debt. That is the honest version, and it was not because anyone thought the debt was fine. Everyone wanted to pay it down. We just never quite did.

The debt ticket always lost to the feature with a customer waiting, the deadline with a date attached, and the bug somebody could see. Tech debt loses those fights because its payoff is invisible. Fix it and nothing happens. That is the point, and it is a terrible pitch in a planning meeting.

This week I read a Krebs on Security piece with a title that has been stuck in my head: "AI Attack Tools are Making Margin Calls on Tech Debt." Brian Krebs is describing a wave of AI-driven attack platforms that are breaching organizations not with novel zero-day flaws, but by rapidly finding the old stuff: misconfigurations, exposed credentials, unpatched peripheral systems, and the other skeletons companies buried and meant to get back to.

## The numbers behind the metaphor

A margin call is when the lender stops being patient and demands payment now, on their schedule. Krebs reports a few figures that show why the patience ran out:

| What was measured | The number |
|---|---|
| U.S. government servers given working backdoors by an actor using ARTEX, exploiting a flaw Microsoft had patched about a day earlier | 81 servers in under 13 hours |
| Internet-facing Microsoft servers Censys found vulnerable to that same flaw | Nearly 1.5 million |
| Share of ARTEX targets Hunt Intelligence estimates are getting breached | 5 to 10 percent |
| Unique internet addresses Hunt tracked for active ARTEX platforms in 30 days | Nearly 12,000 |
| Commands one agent ran in a Huntress incident | More than 270 in under an hour |

None of those numbers is about brilliant new exploits. They are about speed and volume applied to ordinary, known weaknesses.

Patrick Gray of the Risky Business podcast put the underlying assumption plainly, in a quote Krebs picked up:

> I think for too long people really have relied on the fact that there aren't enough man hours in the underground to go and exploit everything, and AI changes that.

That was the quiet deal behind a lot of deferred debt, including ours at Paper. The old service was probably fine because nobody would bother. The forgotten portal was probably fine because finding it took effort. Obscurity was doing unpaid security work, and the bill for that work just came due.

## Not all debt carries the same interest

Here is the part I think matters for anyone allocating time now. "Tech debt" lumps together things with very different risk:

- Ugly code behind a well-guarded main application mostly costs you developer speed.
- An internet-facing side service nobody owns costs you exposure, every day, whether or not anyone is looking at it.
- An over-scoped API key or a secret sitting in old public commits turns one small gap into a chain an automated tool can climb.
- Infrastructure absorbed in an acquisition, which Krebs notes keeps showing up in the more impactful breaches, is debt you may not even know you hold.

If the debt list is one undifferentiated backlog, the loudest item wins and the dangerous quiet ones wait. Sorting by exposure instead of annoyance changes what gets fixed first.

## How I would allocate the time now

If I were back in those planning meetings, I would argue for three boring changes.

First, ring-fence the time. Debt work scheduled from leftover capacity gets exactly the leftover, which is zero. A small fixed slice of every sprint, treated like rent, beats the heroic cleanup quarter that never arrives.

Second, keep a register with expiry dates, not just tickets:

```text title="A tech debt register that earns its keep"
Item       What it is, in one line
Owner      A named person, not a team
Exposure   Internet-facing, internal, or offline
Risk       What it connects to if it is abused
Expiry     The date we revisit it, no silent renewals
```

Third, prefer deletion over maintenance. Krebs notes a December 11 White House directive telling agencies to inventory and remove internet exposure that is not operationally necessary. That advice scales down fine. Turning a forgotten thing off is the one debt payment that never needs a second payment.

## The part I keep coming back to

We were not lazy at Paper, and I doubt most teams carrying this debt are. The system rewarded visible work and charged the invisible work to a future that kept not arriving. What changed is not our discipline. It is that the future arrived anyway, in the form of tools that check every old door at machine speed.

You do not get to choose whether the debt gets paid. You only get to choose whether you pay it in scheduled hours, or all at once when somebody else calls it in.
