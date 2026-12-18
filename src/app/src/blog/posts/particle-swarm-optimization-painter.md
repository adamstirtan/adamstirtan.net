---
title: "Particle swarm optimization, painted with triangles"
slug: "particle-swarm-optimization-painter"
date: "2026-12-02"
excerpt: "Particle Swarm Painter rebuilds an uploaded image from semi-transparent triangles. It is a small, visual way to see how a swarm balances memory, momentum, and the best idea in the room."
image: "/blog/particle-swarm-optimization-painter.jpg"
status: "Published"
sources:
  - label: "Particle Swarm Painter live demo"
    url: "https://adamstirtan.github.io/particle-swarm-painter/"
  - label: "GitHub repository, adamstirtan/particle-swarm-painter"
    url: "https://github.com/adamstirtan/particle-swarm-painter"
  - label: "Kennedy and Eberhart, Particle Swarm Optimization, 1995"
    url: "https://www.asc.ohio-state.edu/statistics/comp_exp/jour.club/KenEbe1995.pdf"
  - label: "ScienceDirect Topics, PSO Algorithm overview"
    url: "https://www.sciencedirect.com/topics/computer-science/pso-algorithm"
---

Particle swarm optimization sounds abstract until you make it paint.

Particle Swarm Painter is my small browser experiment for that. You upload an image, and a swarm tries to rebuild it from semi-transparent triangles. Each particle is not a dot on the screen. It is a whole candidate picture: a set of triangles with positions, colours, and opacity values.

## Try it here

Upload an image, press Start, and watch the reconstruction improve. The fitness score is pixel error, so lower is better.

[demo: Particle Swarm Painter live demo](https://adamstirtan.github.io/particle-swarm-painter/)

The controls are the interesting part. You can change the number of triangles, the swarm size, inertia, the cognitive weight, the social weight, and the maximum triangle opacity. There is also an option to add triangles when progress stagnates, which lets the picture start coarse and gain detail later.

## What the swarm is searching

PSO was introduced by James Kennedy and Russell Eberhart in 1995. In the painter, a particle position is a flattened list of triangle numbers. One triangle contributes ten numbers: `x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `r`, `g`, `b`, and `a`. At 50 triangles, one particle is already a 500-number guess.

Fitness is simple and strict. The app renders the triangles, compares the result with the source image pixel by pixel, adds up squared red, green, and blue differences, then divides by the pixel count. A prettier arrangement only wins if it is also closer to the source.

| Term | Plain meaning |
|---|---|
| Particle | One complete triangle arrangement |
| Position | All triangle numbers for that arrangement |
| Velocity | How those numbers change next step |
| Personal best | The best arrangement that particle has found |
| Global best | The best arrangement any particle has found |
| Inertia | Momentum from the previous move |
| Cognitive pull | Pull toward the particle's own best |
| Social pull | Pull toward the swarm's best |

## The update is small

Here is the core update, simplified from the painter's JavaScript. The real code applies it to every number in every triangle, then clamps coordinates and colours back into range.

```javascript title="Simplified PSO update"
for (let i = 0; i < position.length; i++) {
  const r1 = Math.random();
  const r2 = Math.random();

velocity[i] =
    inertia * velocity[i] +
    cognitive * r1 * (personalBest[i] - position[i]) +
    social * r2 * (globalBest[i] - position[i]);

position[i] += velocity[i];
}
```

That is the whole personality of the algorithm. Inertia keeps a particle moving. The cognitive term says, remember what worked for you. The social term says, pay attention to the best result in the swarm. The two random numbers keep the pulls from becoming perfectly predictable.

> PSO is memory plus momentum, repeated until the picture stops improving.

## Why triangles make it visible

Triangles are a good teaching tool because the search space becomes visible. Early particles look like confetti. As fitness improves, overlapping translucent shapes start to carry edges, shadows, and broad colour regions. It is not tracing the image. It is negotiating with pixel error.

The knobs change that negotiation. More triangles can hold more detail, but each iteration has more numbers to move. A larger swarm explores more arrangements, but it also does more rendering. Higher inertia favours exploration. Lower inertia is better for fine tuning. Raise the social weight and the swarm follows the current champion more closely. Raise the cognitive weight and particles trust their own history more.

## What I take from it

I like PSO because it is honest about tradeoffs. It does not know what a face, a roofline, or a sunset is. It only knows that one arrangement of triangles scored better than another. The picture emerges because many weak guesses share two kinds of memory: what worked for me, and what worked for us.

That is a useful pattern beyond painting. When the search space is too large to inspect by hand, a swarm gives you a practical way to keep exploring without throwing away the best ideas found so far.
