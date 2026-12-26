import type { RouteRecordRaw } from 'vue-router'
import { caseStudyLocation, portfolioCaseStudies } from '../views/portfolioCaseStudies'

export const portfolioCaseStudyRoutes: RouteRecordRaw[] = portfolioCaseStudies.map(study => ({
  ...caseStudyLocation(study.slug),
  path: `/portfolio/${study.slug}`,
  component: () => import('../views/PortfolioCaseStudyView.vue'),
  props: { study },
  meta: { seo: { title: `${study.project.name} Case Study | Adam Stirtan`, description: study.project.synopsis } },
}))
