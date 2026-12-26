import type { Technology } from '../components/techLogos'

export interface ProjectScreenshot {
  src: string
  title: string
  width: number
  height: number
}

export const norgardScreenshots = [
  { src: '/assets/dashboard.jpg', title: 'Dashboard', width: 1920, height: 1080 },
  { src: '/assets/job-details.jpg', title: 'Job details', width: 1920, height: 1080 },
  { src: '/assets/jobs.jpg', title: 'Jobs', width: 1920, height: 1080 },
] as const satisfies readonly ProjectScreenshot[]

type ProjectMedia =
  | { kind: 'image'; src: string; alt: string; width: number; height: number; caption: string }
  | { kind: 'video'; src: string; captions: string; caption: string }
  | { kind: 'mockup'; title: string; rows: { label: string; status: string }[] }
  | { kind: 'screenshots'; images: readonly ProjectScreenshot[]; layout?: 'portrait' }

interface Project {
  name: string
  anchor?: string
  initiallyOpen?: true
  category: string
  concept?: true
  logo: string | { src: string }
  tone: 'indigo' | 'teal' | 'amber' | 'violet'
  synopsis: string
  description: string
  technologies?: readonly Technology[]
  media: ProjectMedia
  url?: string
}

export const portfolioProjects: readonly Project[] = [
  {
    name: 'Norgard Restoration',
    anchor: 'stories',
    initiallyOpen: true,
    category: 'Restoration services',
    logo: { src: '/assets/norgard-logo-mark.png' },
    tone: 'indigo',
    synopsis: 'An approval workflow that connects job intake, signatures, and crew notifications.',
    description: 'Job details from the CRM fill in a work authorization and send it for signature. When the signed form comes back, the job record updates and the crew is notified that work can start. The team no longer needs to check for signatures by hand.',
    technologies: ['Vue', 'Azure', 'C# / .NET', 'Airtable'],
    media: {
      kind: 'screenshots',
      images: norgardScreenshots,
    },
  },
  {
    name: 'ClassZoo',
    anchor: 'classzoo',
    category: 'Preschool operations',
    logo: { src: '/assets/classzoo-icon.png' },
    tone: 'indigo',
    synopsis: 'One place for preschools to handle attendance, family messages, student profiles, and invoicing.',
    description: 'ClassZoo gives teachers and administrators a shared place to manage the school day. Teachers can take attendance and message families, while administrators keep student records and invoicing in the same app. It also includes private AI.',
    technologies: ['Flutter', 'Azure'],
    media: {
      kind: 'screenshots',
      layout: 'portrait',
      images: [
        { src: '/assets/classzoo-student-profiles.png', title: 'Student profiles', width: 768, height: 1668 },
        { src: '/assets/classzoo-parent-messaging.png', title: 'Parent messaging', width: 768, height: 1668 },
        { src: '/assets/classzoo-programs.png', title: 'Program details', width: 768, height: 1668 },
      ],
    },
  },
  {
    name: 'NES Championship',
    anchor: 'nes-championship',
    category: 'Side project / Multiplayer game',
    logo: { src: '/assets/nes-championship-icon.png' },
    tone: 'amber',
    synopsis: 'An over-the-top 90s multiplayer score championship across three NES games, played on phones.',
    description: 'Two to four players join a lobby by code or Find match, then play synchronized timed rounds of Donkey Kong, Dr. Mario, and a Super Mario Bros. 3 finale. Scores are read straight from emulator memory, normalized so every game counts, and tracked on a live scoreboard with a Hall of Fame. It runs in Docker on my home server behind Caddy, with a custom Node and WebSocket backend keeping every phone in sync.',
    technologies: ['Vue', 'JavaScript'],
    media: {
      kind: 'screenshots',
      layout: 'portrait',
      images: [
        { src: '/assets/nes-championship-home.png', title: 'NES Championship home', width: 430, height: 1430 },
      ],
    },
  },
  {
    name: 'Stirtan Christmas 2026',
    category: 'Side project / Party app',
    logo: { src: '/assets/icons/christmas-party.webp' },
    tone: 'amber',
    synopsis: 'A Christmas party games app with a live leaderboard, guestbook, movie voting, and an AI photo booth.',
    description: 'Guests joined with just a name and played nine phone games for party points, from a mouth-controlled cookie crunch to a Super Mario Bros. 3 score race. A guestbook took signatures and framed photos, candy canes voted on the best Christmas movie, and a TV screensaver showed the leaderboard, highlights, and a join QR code. An AI photo booth turned guest photos into Christmas scenes, and the results scrolled through the games page. The party is over and the app is archived, with the final leaderboard, guestbook, and photos preserved in the repo.',
    technologies: ['Vue', 'Azure', 'C# / .NET', 'Airtable'],
    media: { kind: 'screenshots', images: [{ src: '/assets/christmas-party.jpg', title: 'Christmas party games, leaderboard, and photo booth', width: 1600, height: 533 }] },
    url: 'https://github.com/adamstirtan/christmas-party-2026',
  },
  {
    name: 'Photomosaic NES',
    category: 'Side project / Creative coding',
    logo: { src: '/assets/photomosaic-power-glove.webp' },
    tone: 'teal',
    synopsis: 'A retro image experiment that rebuilds photos and live webcam video out of NES box art.',
    description: 'I built a C# command-line tool that divides an image into a grid and picks a tile for each square based on its average colour. A slight tint helps the big picture read without losing the detail in each tile. The gallery shows what the tool can do with 695 NES covers, from box art to gameplay screenshots. The live WebGL2 demo uses the same covers to rebuild your webcam feed in real time without uploading video.',
    technologies: ['C# / .NET'],
    media: {
      kind: 'screenshots',
      images: [
        { src: '/assets/photomosaic-breath-of-the-wild-mosaic.png', title: 'Breath of the Wild key art', width: 1920, height: 1080 },
        { src: '/assets/photomosaic-mario3-mosaic.png', title: 'Super Mario Bros. 3 box art', width: 994, height: 1360 },
        { src: '/assets/photomosaic-mario3-snap-mosaic.png', title: 'Super Mario Bros. 3 gameplay', width: 2048, height: 1792 },
      ],
    },
    url: 'https://adamstirtan.github.io/photomosaic-nes/',
  },
  {
    name: 'DojoBeats',
    anchor: 'dojobeats',
    category: 'Side project / Taekwondo',
    logo: { src: '/assets/icons/dojobeats.webp' },
    tone: 'amber',
    synopsis: 'A simple always-on music player for quick on/off control during taekwondo drills.',
    description: 'I built DojoBeats for a taekwondo gym. It is meant to live on a dedicated iPad, with simple controls so music can be started or stopped quickly between drills without hunting through a general-purpose music app.',
    technologies: ['Vue', 'Azure'],
    media: {
      kind: 'screenshots',
      images: [
        { src: '/assets/dojobeats-player.jpg', title: 'DojoBeats player', width: 1601, height: 1011 },
      ],
    },
    url: 'https://dojobeats.adamstirtan.net',
  },
  {
    name: 'Shader Loop Evolver',
    anchor: 'shader-loop-evolver',
    category: 'Side project / Creative coding',
    logo: { src: '/assets/icons/shader-loop-evolver.webp' },
    tone: 'violet',
    synopsis: 'Breed seamless abstract shader loops by picking the ones you like.',
    description: 'A population of 12 animated WebGL loops evolves by human taste. Each loop is an 18-gene genome across six pattern families and five coordinate systems, with crossover, mutation, and diversity guards so the population does not collapse into clones. Palette presets include Synthwave, and finished loops can be exported as PNGs or short videos for pairing with music.',
    technologies: ['WebGL', 'JavaScript'],
    media: { kind: 'screenshots', images: [{ src: '/assets/shader-loop-evolver.jpg', title: 'Generation 2 population', width: 1600, height: 1000 }] },
    url: 'https://adamstirtan.github.io/shader-loop-evolver/',
  },
  {
    name: 'Genetic Creatures 3D',
    anchor: 'genetic-creatures-3d',
    category: 'Side project / Simulation',
    logo: { src: '/assets/icons/genetic-creatures-3d.webp' },
    tone: 'teal',
    synopsis: 'Open-ended 3D creatures evolve bodies and gaits to travel farther.',
    description: 'Each creature is a genome of body nodes, links, and sine-wave muscle timing, simulated as connected point masses. Fitness is simply distance travelled, so selection, crossover, and structural mutation produce crawlers, floppers, and rollers that discover their own ways to move. Obstacles can be added to make the track harder.',
    technologies: ['Three.js', 'WebGL', 'JavaScript'],
    media: { kind: 'screenshots', images: [{ src: '/assets/genetic-creatures-3d.jpg', title: 'Creatures racing', width: 1600, height: 1000 }] },
    url: 'https://adamstirtan.github.io/genetic-creatures-3d/',
  },
  {
    name: 'Ray Tracer',
    category: 'Side project / Graphics',
    logo: { src: '/assets/icons/raytracer.webp' },
    tone: 'violet',
    synopsis: 'A C# CPU renderer that grew from a university assignment into full scenes.',
    description: 'A from-scratch ray tracer with textured materials, reflections, and scene building, rendering everything from billiards tables to a synthwave valley with a neon grid and a giant pink sun. It runs on the CPU in .NET, with a test suite covering the core math and rendering.',
    technologies: ['C# / .NET'],
    media: { kind: 'screenshots', images: [{ src: '/assets/raytracer-synthwave.jpg', title: 'Synthwave scene render', width: 1600, height: 925 }] },
    url: 'https://github.com/adamstirtan/raytracer',
  },
  {
    name: 'Genetic Painter',
    category: 'Side project / Creative coding',
    logo: { src: '/assets/icons/genetic-painter.webp' },
    tone: 'indigo',
    synopsis: 'Evolve a painting from a photo, scored on the actual brush strokes.',
    description: 'A genetic algorithm breeds brush strokes with genes for colour, position, curve, width, and pressure. Fitness is measured on the real p5.brush output, pixel error plus an edge term, so what you see is literally what was scored. The screenshot shows The Starry Night mid-evolution at generation 476.',
    technologies: ['p5.js', 'JavaScript'],
    media: { kind: 'screenshots', images: [{ src: '/assets/genetic-painter-starry.jpg', title: 'Starry Night mid-evolution', width: 1365, height: 1024 }] },
    url: 'https://adamstirtan.github.io/p5-genetic-painter/',
  },
  {
    name: 'Drive Tone',
    category: 'Side project / Tesla',
    logo: { src: '/assets/icons/drive-tone.webp' },
    tone: 'amber',
    synopsis: 'A GPS-powered engine soundtrack for a Tesla Model 3.',
    description: 'Drive Tone turns GPS speed and acceleration into an engine soundtrack with three sound profiles, exhaust pops, and a redline limiter. A parked pedal playground offers hold-to-press pedals, simulated shifts, and a free-rev neutral mode. It is plain HTML, CSS, and JavaScript with no build step.',
    technologies: ['JavaScript', 'Web Audio'],
    media: { kind: 'screenshots', images: [{ src: '/assets/drive-tone.jpg', title: 'Pedal playground at full throttle', width: 1600, height: 1000 }] },
    url: 'https://adamstirtan.github.io/tesla-engine-noise/',
  },
  {
    name: 'UpsideDownternet',
    category: 'Side project / Prank',
    logo: { src: '/assets/icons/upsidedownternet.webp' },
    tone: 'teal',
    synopsis: 'The classic network prank: a proxy that flips every image upside down.',
    description: 'A recreation of the mythical UpsideDownternet. Point a browser at this proxy and all web traffic passes through normally, except JPEG images, which are flipped vertically with ImageSharp before they reach the page. Built because it can be.',
    technologies: ['C# / .NET'],
    media: { kind: 'screenshots', images: [{ src: '/assets/upsidedownternet.jpg', title: 'Original vs flipped image', width: 1580, height: 529 }] },
    url: 'https://github.com/adamstirtan/UpsideDownternet',
  },
  {
    name: 'Symbolic Regression',
    category: 'Side project / Genetic programming',
    logo: { src: '/assets/icons/symbolic-regression.webp' },
    tone: 'teal',
    synopsis: 'Evolve mathematical expressions that fit a target function.',
    description: 'Tree-based genetic programming evolves expression trees built from x, constants, and operators like sin, sqrt, and division. Tournament selection, subtree crossover, and mutation search for a formula matching the chosen target, with the best program tree, function fit, and fitness history shown live. The screenshot shows a completed run fitting sin(x).',
    technologies: ['JavaScript', 'Canvas'],
    media: { kind: 'screenshots', images: [{ src: '/assets/symbolic-regression.jpg', title: 'Completed run fitting sin(x)', width: 1600, height: 1000 }] },
    url: 'https://adamstirtan.github.io/genetic-programming-symbolic-regression/',
  },
  {
    name: 'Particle Swarm Painter',
    category: 'Side project / Creative coding',
    logo: { src: '/assets/icons/particle-swarm-painter.webp' },
    tone: 'violet',
    synopsis: 'Particle swarm optimization rebuilds an image from translucent triangles.',
    description: 'Upload an image and a swarm of particles, each holding an arrangement of semi-transparent triangles, optimizes toward a reconstruction of it. Inertia, cognitive, and social weights steer the swarm, and extra triangles are added when progress stagnates. The screenshot shows iteration 158 working on a synthwave scene.',
    technologies: ['JavaScript', 'Canvas'],
    media: { kind: 'screenshots', images: [{ src: '/assets/particle-swarm-painter.jpg', title: 'PSO reconstruction in progress', width: 1600, height: 1000 }] },
    url: 'https://adamstirtan.github.io/particle-swarm-painter/',
  },
  {
    name: 'Evolutionary Ants',
    category: 'Side project / Simulation',
    logo: { src: '/assets/icons/evolutionary-ants.webp' },
    tone: 'amber',
    synopsis: 'Three ant colonies race to learn: genetic algorithm vs PSO vs backpropagation.',
    description: 'Each ant is steered by a tiny neural network that senses nearby food. The red colony evolves its weights with a genetic algorithm, the cyan colony uses particle swarm optimization, and the yellow colony learns by gradient descent. Fitness is food collected, so the colonies compete head to head in one shared environment.',
    technologies: ['p5.js', 'JavaScript'],
    media: { kind: 'screenshots', images: [{ src: '/assets/evolutionary-ants.jpg', title: 'Three colonies foraging', width: 1600, height: 1000 }] },
    url: 'https://adamstirtan.github.io/evolutionary-neural-network-ants/',
  },
  {
    name: 'Mario PSO Agent',
    category: 'Side project / Game AI',
    logo: { src: '/assets/icons/mario-pso-agent.webp' },
    tone: 'amber',
    synopsis: 'A particle swarm agent that plays Super Mario Bros on its own.',
    description: 'The agent encodes the game state into a feature vector and uses particle swarm optimization to choose actions like running and jumping. Its fitness rewards progress while avoiding enemies and obstacles, and penalizes dying. It runs in the Mario-AI-Framework simulation of Super Mario Bros.',
    technologies: ['Java'],
    media: { kind: 'screenshots', images: [{ src: '/assets/mario-pso-agent.jpg', title: 'Mario-AI-Framework in action', width: 1248, height: 936 }] },
    url: 'https://github.com/adamstirtan/mario-pso-agent',
  },
]

const featuredAnchors = ['classzoo', 'nes-championship', 'shader-loop-evolver']

export const featuredProjects = portfolioProjects.flatMap((project) => {
  const { anchor, media } = project
  if (!anchor || !featuredAnchors.includes(anchor) || media.kind !== 'screenshots') return []
  const screenshot = media.images[0]
  return screenshot ? [{ ...project, anchor, screenshot }] : []
})
