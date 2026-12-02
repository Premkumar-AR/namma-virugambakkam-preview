import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { Journey } from "@/components/Journey"
import { About } from "@/components/About"
import { ResidentVoice } from "@/components/ResidentVoice"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"
import { WelfareMotionGallery } from "@/components/welfare/WelfareMotionGallery"
import { UpdatesSection } from "@/components/updates/UpdatesSection"
import { InformationDialogs } from "@/components/InformationDialogs"
import { Intro } from "@/components/Intro"
import { canonical, siteName, siteUrl } from "@/lib/site"
import type { Language } from "@/lib/content"

type RouteParams = { locale?: string[] }
export const dynamicParams = false
export function generateStaticParams() { return [{ locale: [] }, { locale: ['en'] }] }
function language(params: RouteParams): Language {
  if (params.locale?.length && (params.locale.length !== 1 || params.locale[0] !== 'en')) notFound()
  return params.locale?.[0] === 'en' ? 'en' : 'ta'
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const lang = language(await params)
  const title = lang === 'ta' ? 'நம்ம விருகம்பாக்கம் | ஆர். சபரிநாதன்' : 'Namma Virugambakkam | R. Sabarinathan'
  const description = lang === 'ta' ? 'ஆர். சபரிநாதனுடன் இணையுங்கள். விருகம்பாக்கம் தொகுதி தகவல்கள், மக்கள் சந்திப்புகள், நலத்திட்ட வழிகாட்டுதல் மற்றும் மக்கள் குரல்.' : 'Connect with R. Sabarinathan. Explore Virugambakkam, local updates, public meetings, welfare guidance and resident services.'
  const image = new URL('og-image.jpg', siteUrl.href.endsWith('/') ? siteUrl : `${siteUrl}/`).href
  return {
    title: { absolute: title }, description,
    alternates: { canonical: canonical(lang), languages: { 'ta-IN': canonical('ta'), 'en-IN': canonical('en'), 'x-default': canonical('ta') } },
    openGraph: { type: 'website', title, description, url: canonical(lang), siteName, locale: lang === 'ta' ? 'ta_IN' : 'en_IN', alternateLocale: [lang === 'ta' ? 'en_IN' : 'ta_IN'], images: [{ url: image, width: 1200, height: 630, alt: 'Namma Virugambakkam — R. Sabarinathan and Vijay' }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export default async function Page({ params }: { params: Promise<RouteParams> }) {
  const lang = language(await params)
  const schema = { '@context': 'https://schema.org', '@type': 'WebSite', name: siteName, url: canonical('ta'), inLanguage: ['ta-IN', 'en-IN'] }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <div id="site-content" className="constituency-site" suppressHydrationWarning>
      <Header lang={lang} />
      <main id="main-content">
        <Journey lang={lang}><Hero lang={lang} /></Journey>
        <About lang={lang} />
        <WelfareMotionGallery lang={lang} />
        <ResidentVoice lang={lang} />
        <UpdatesSection lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
      <InformationDialogs lang={lang} />
    </div>
    <Intro lang={lang} />
  </>
}
