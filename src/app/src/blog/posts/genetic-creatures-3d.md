---
title: "Genetic Creatures 3D: evolution you can poke"
slug: "genetic-creatures-3d"
date: "2026-12-01"
excerpt: "Genetic Creatures 3D is a browser simulation where open-ended creatures evolve body plans and sine-wave muscles to travel farther. The live demo is embedded in the article."
image: "/blog/genetic-creatures-3d.jpg"
status: "Published"
sources:
  - label: "Genetic Creatures 3D live demo"
    url: "https://adamstirtan.github.io/genetic-creatures-3d/"
  - label: "GitHub repository, adamstirtan/genetic-creatures-3d"
    url: "https://github.com/adamstirtan/genetic-creatures-3d"
---

Genetic Creatures 3D is one of my favourite kinds of project: a simple rule, a physics sandbox, and enough time for weirdness to win.

The rule is distance. A population of open-ended 3D creatures tries to travel as far as it can. The ones that go farther get to pass on their body plans. The ones that flop in place mostly do not.

## Try it here

Press Run and give it a few generations. The early creatures are usually terrible, which is part of the fun.

[demo: Genetic Creatures 3D live demo](https://adamstirtan.github.io/genetic-creatures-3d/)

## What a creature is

Each creature is not drawn by hand. It is encoded in a genome:

| Genome part | What it controls |
|---|---|
| Body nodes | The points that make up the creature |
| Links | Which nodes are connected |
| Muscle timing | Which links pulse, and when |

The simulation treats the creature as connected point masses with distance constraints. Muscle links change length with sine waves. That pulsing is what makes the creatures crawl, flop, roll, and occasionally discover a gait that looks almost intentional.

> Nobody designs the gait. The gait is what survives.

## Fitness is just distance

Fitness is distance travelled during one generation. That is the whole score.

I like that constraint because it keeps the experiment honest. There is no bonus for looking elegant, no penalty for moving strangely, and no hand-written idea of what a leg should be. If a tangled knot of nodes rolls farther than a tidy walker, the knot wins.

Selection uses elitism plus tournament selection. Children are made with crossover and mutation. The mutations are deliberately structural:

- Add or remove body nodes
- Rewire links between nodes
- Move nodes into new positions
- Occasionally introduce fresh body plans to keep the population varied

That last part matters. Without enough structural change, the population can settle into one decent trick too early. With too much, every generation starts over. The interesting behaviour lives in between.

## Ways to poke it

The demo gives you a few knobs:

```text title="Things to try"
Run              Watch the population race in real time
Visuals off      Run generations as fast as possible
Population       Change how many creatures compete
Mutation rate    Trade stability for stranger body plans
Obstacles        Add walls and boulders to the track
```

My favourite way to use it is to let a population settle on flat ground first, then make the environment harder. A creature that was excellent at rolling may be useless against a wall. A slower crawler may suddenly look brilliant.

Completion can be based on target distance, maximum generations, or stagnant generations, depending on whether you want a race, a fixed experiment, or a sign that evolution has stopped finding better answers.

## Built small on purpose

The project is a static browser app using Three.js for the 3D view, hosted on GitHub Pages. There is no server doing the evolution for you. Your browser runs the population, the physics, and the rendering.

That constraint is part of the charm. Genetic algorithms can sound abstract until you watch a population of nonsense creatures slowly argue with physics and come out the other side with something that moves.

## What I take from it

The creatures are not smart. They do not understand the track, plan a route, or know what a leg is. They just vary, get measured, and keep what works.

That is why I keep coming back to projects like this. A tiny fitness function, applied patiently, can produce behaviour nobody explicitly programmed. Sometimes it is elegant. Sometimes it is a vibrating lump that wins by rolling downhill. Either way, evolution gets the last word.
