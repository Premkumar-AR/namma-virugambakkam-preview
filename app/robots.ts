import type { MetadataRoute } from 'next'
import { canonical, indexable } from '@/lib/site'

export const dynamic = 'force-static'
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', ...(indexable ? { allow: '/' } : { disallow: '/' }) }, ...(indexable ? { sitemap: new URL('sitemap.xml', canonical('ta')).href } : {}) }
}
