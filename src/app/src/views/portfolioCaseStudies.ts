import { portfolioProjects } from './portfolioProjects'

const studies = [
  {
    slug: 'nes-championship',
    title: 'Making a three-game score race work on four phones',
    article: 'nes-championship-multiplayer-score-race',
    problem: 'The Christmas party app had one retro game and three scripted rivals. I wanted friends to play against each other on their own phones, with the same clock and a single scoreboard across three games that score very differently.',
    role: 'I directed the build with Muse and playtested it, from the lobby and touch controls to the round rules. Muse wrote much of the code, including the headless score checks. I host the app in Docker on my Mac mini.',
    caption: 'The lobby screen puts matchmaking and join-by-code next to the championship lineup.',
    lesson: 'Let the phones be the consoles and the server be the referee. Each phone runs JSNES locally while the server keeps time and tracks the standings. Raw scores stay within their own game; everyone earns points relative to the round winner, and the finale is worth double. Headless tests against known in-game scores made the scoreboard something I could trust.',
  },
  {
    slug: 'genetic-creatures-3d',
    title: 'Building a sandbox where creatures invent their own gaits',
    article: 'genetic-creatures-3d',
    problem: 'I wanted to make evolution something you could watch and interrupt, not just a number going up. Could a simple physics sandbox produce different ways of moving without starting from a fixed body plan?',
    role: 'I built a browser simulation that encodes each creature as body nodes, links, and muscle timing. The browser handles selection, mutation, and physics as well as the Three.js view. I added controls to change the mutation rate, run without visuals, and put obstacles on the track.',
    caption: 'Creatures with different bodies race on the same track. Distance travelled is the only score.',
    lesson: 'What wins depends on what you measure and where you measure it. A creature that rolls far on flat ground may struggle against a wall. Allowing mutations to change the body itself keeps the experiment from settling too early on one way to move.',
  },
] as const

export const portfolioCaseStudies = studies.map(study => {
  const project = portfolioProjects.find(project => project.anchor === study.slug)
  const screenshot = project?.media.kind === 'screenshots' ? project.media.images[0] : undefined
  if (!project || !screenshot) throw new Error(`Missing project or screenshot for ${study.slug}`)
  return { ...study, project, screenshot }
})

export type PortfolioCaseStudy = (typeof portfolioCaseStudies)[number]

export function caseStudyLocation(slug: PortfolioCaseStudy['slug']) {
  return { name: `portfolio-${slug}` }
}
