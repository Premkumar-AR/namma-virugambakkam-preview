import type { Language } from "@/lib/content"
import { asset } from "@/lib/assets"

/** Keep the intro's animation anchors on the editable, server-rendered hero. */
export function Hero({ lang }: { lang: Language }) {
  const t = (ta: string, en: string) => lang === "ta" ? ta : en
  return (
    <section id="home" className="nv-motion-hero-track nv-ed-hero" aria-labelledby="motion-heading">
      <div className="nv-motion-hero-sticky nv-ed-hero-stage nv-shell">
        <div id="hero-disc" suppressHydrationWarning className="nv-motion-hero-sun nv-ed-hero-field" aria-hidden="true" />
        <div id="hero-copy" suppressHydrationWarning className="nv-motion-hero-copy nv-ed-hero-copy">
          <p className="nv-motion-hero-kicker" suppressHydrationWarning>{t("ஆர். சபரிநாதன்", "R. Sabarinathan")}</p>
          <h1 id="motion-heading" suppressHydrationWarning>
            <span className="nv-motion-hero-title-line"><span>{t("நம்ம ஊர்.", "Our place.")}</span></span>
            <span className="nv-motion-hero-title-line"><span>{t("நம்ம உறவு.", "Our people.")}</span></span>
          </h1>
          <span className="nv-ed-hero-rule" suppressHydrationWarning aria-hidden="true" />
          <p className="nv-motion-hero-intro" suppressHydrationWarning>
            <span className="nv-ed-hero-desktop-intro">{t("உங்கள் தொகுதி. உங்கள் உரிமை. ", "Your constituency. Your rights. ")}</span>
            {t("என்றும் உங்களுடன்.", "Always by your side.")}
          </p>
          <a className="nv-motion-hero-enter" suppressHydrationWarning href="#about">{t("எங்கள் MLA", "Meet your MLA")}</a>
        </div>
        <div id="portrait-motion" suppressHydrationWarning className="nv-motion-hero-portrait-wrap nv-ed-hero-portrait">
          <picture style={{ display: "contents" }}>
            <source media="(max-width:800px)" srcSet={asset("/assets/images/sabarinathan-vijay-cutout.mobile.opt.webp")} />
            <img id="leaders" suppressHydrationWarning className="nv-motion-hero-portraits" src={asset("/assets/images/sabarinathan-vijay-cutout.opt.webp")} width={1152} height={864} decoding="async" fetchPriority="high" alt={t("சபரிநாதன் முன்புறமும் விஜய் பின்புறமும் நிற்கும் உருவப்படத் தொகுப்பு", "Sabarinathan in front with Vijay — portrait composition")} />
          </picture>
        </div>
        <div id="intro-street" suppressHydrationWarning className="nv-ed-intro-anchor" aria-hidden="true" />
      </div>
    </section>
  )
}
