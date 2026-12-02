import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { asset } from "@/lib/assets"
import { introBootCss, introBootScript } from "@/lib/intro-startup"
import { fontFaces, styleAssets } from "@/lib/style-assets"
import { siteName, siteUrl, indexable } from "@/lib/site"
import "../globals.css"

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: `${siteName} | R. Sabarinathan`, template: `%s | ${siteName}` },
  applicationName: siteName,
  robots: { index: indexable, follow: indexable },
  icons: { icon: asset('/assets/images/favicon.svg'), apple: asset('/apple-icon.png') },
  formatDetection: { telephone: false },
}
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#a40720" }

export default async function RootLayout({ children, params }: { children: ReactNode; params: Promise<{ locale?: string[] }> }) {
  const { locale } = await params
  return <html lang={locale?.[0] === 'en' ? 'en' : 'ta'} suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
      <style dangerouslySetInnerHTML={{ __html: introBootCss + fontFaces + styleAssets }} />
      <link rel="preload" as="image" href={asset('/assets/intro/whistle.opt.webp')} fetchPriority="high" />
      <link rel="preload" as="image" href={asset('/assets/intro/midnight-burgundy.opt.webp')} fetchPriority="high" />
      <link rel="preload" as="script" href={asset('/intro/vendor/gsap.min.js')} />
    </head>
    <body>{children}</body>
  </html>
}
