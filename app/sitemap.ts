import type { MetadataRoute } from 'next'
import { canonical } from '@/lib/site'

export const dynamic = 'force-static'
export default function sitemap(): MetadataRoute.Sitemap {
  return (['ta', 'en'] as const).map(lang => ({ url: canonical(lang), changeFrequency: 'weekly', priority: lang === 'ta' ? 1 : .8, alternates: { languages: { 'ta-IN': canonical('ta'), 'en-IN': canonical('en') } } }))
}
