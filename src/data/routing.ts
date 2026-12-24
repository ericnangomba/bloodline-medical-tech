import type { NavItemId } from './content.ts'

type PageId = Exclude<NavItemId, 'request-demo'>
const PAGE_IDS = ['home', 'solutions', 'innovation', 'mobile-healthcare', 'our-story'] as const
function isPage(value: string | null): value is PageId {
  return !!value && (PAGE_IDS as readonly string[]).includes(value)
}
/** Query navigation always loads the same static document, including on hosts
 * which redirect .html pages or do not serve arbitrary nested paths. Legacy
 * .html and extensionless routes remain valid for direct incoming links. */
export function resolvePage(pathname: string, search = ''): PageId {
  const query = new URLSearchParams(search).get('page')
  if (isPage(query)) return query
  const path = pathname.replace(/\/+$/, '').split('/').pop()?.replace(/\.html$/i, '') ?? ''
  return isPage(path) ? path : 'home'
}
