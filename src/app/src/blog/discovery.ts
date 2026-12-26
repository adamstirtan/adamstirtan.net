import { getPost } from './posts'

export const blogTopics = [
  {
    id: 'hands-on-ai', label: 'Hands-on AI',
    slugs: ['christmas-photo-booth-local-ai', 'dex-weekly-art-session', 'team-ai-context-in-the-repo'],
  },
  {
    id: 'halton-tech', label: 'Halton tech',
    slugs: [
      'burlington-data-centre-proposal', 'hamilton-halton-smart-mobility-funding',
      'oakville-data-centre-pause-buzz-ai-campus', 'oakville-ev-charging-timer-peak',
    ],
  },
  {
    id: 'creative-coding', label: 'Creative coding',
    slugs: [
      'genetic-creatures-3d', 'particle-swarm-optimization-painter',
      'nes-championship-multiplayer-score-race', 'recreating-video-armageddon-christmas-party',
    ],
  },
]

export function getBlogTopic(id: unknown) {
  return blogTopics.find(topic => topic.id === id)
}

const relatedGroups = [
  ['burlington-data-centre-proposal', 'oakville-data-centre-pause-buzz-ai-campus'],
  ['hamilton-halton-smart-mobility-funding', 'oakville-ev-charging-timer-peak'],
  ['genetic-creatures-3d', 'particle-swarm-optimization-painter'],
  ['nes-championship-multiplayer-score-race', 'recreating-video-armageddon-christmas-party', 'christmas-photo-booth-local-ai'],
  ['christmas-photo-booth-local-ai', 'dex-weekly-art-session'],
  ['artex-small-gaps-tested-at-machine-speed', 'ai-vulnerability-window-days-not-weeks', 'old-and-online-is-a-target-now'],
  ['old-and-online-is-a-target-now', 'chrome-229-fixes-relaunch', 'tech-debt-margin-call'],
  ['bell-breach-fake-call-sound-real', 'spear-phishing-small-business-canada', 'email-compromised-what-to-do-next'],
  ['steeltech-rhysida-ransomware-lesson', 'old-and-online-is-a-target-now'],
]

export function getRelatedPosts(slug: string) {
  const matches = new Set(relatedGroups.filter(group => group.includes(slug)).flat())
  matches.delete(slug)
  return [...matches].flatMap(match => getPost(match) ?? []).slice(0, 2)
}
