import { posts } from './posts'

export const ARCHIVE_PAGE_SIZE = 6
export const archivePageCount = Math.max(1, Math.ceil((posts.length - 1) / ARCHIVE_PAGE_SIZE))

export function archivePath(page: number): string {
  return page <= 1 ? '/blog' : `/blog/page/${page}`
}

export function parseArchivePage(raw: unknown, maxPage = archivePageCount): number {
  const n = Number(Array.isArray(raw) ? raw[0] : raw)
  if (!Number.isFinite(n)) return 1
  return Math.min(Math.max(1, Math.trunc(n)), maxPage)
}
