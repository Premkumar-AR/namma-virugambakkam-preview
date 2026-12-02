import type { Language } from "@/lib/content"
import { asset } from "@/lib/assets"

/** Static hero content stays outside the client map bundle. */
export function Hero({ lang }: { lang: Language }) {
  const t = (ta: string, en: string) => lang === "ta" ? ta : en
  return (
      <section
        id="home"
        className="nv-motion-hero-track"
        aria-labelledby="motion-heading"
      >
        <div className="nv-motion-hero-sticky">
          <div className="nv-motion-hero-echo" aria-hidden="true">
            {t("விருகம்பாக்கம்", "VIRUGAMBAKKAM")}
          </div>
          <div id="hero-disc" suppressHydrationWarning className="nv-motion-hero-sun" aria-hidden="true" />
          <div id="hero-copy" suppressHydrationWarning className="nv-motion-hero-copy">
            <p className="nv-motion-hero-kicker" suppressHydrationWarning>
              R. SABARINATHAN <span>—</span> VIRUGAMBAKKAM
            </p>
            <h1 id="motion-heading" suppressHydrationWarning>
              <span className="nv-motion-hero-title-line">
                <span>{t("நம்ம ஊர்.", "Our place.")}</span>
              </span>
              <span className="nv-motion-hero-title-line">
                <span>{t("நம்ம உறவு.", "Our people.")}</span>
              </span>
            </h1>
            <p className="nv-motion-hero-intro" suppressHydrationWarning>
              {t("உங்கள் தொகுதி. உங்கள் உரிமை.", "Your constituency. Your rights.")}
              <br />
              {t("என்றும் உங்களுடன்.", "Always by your side.")}
            </p>
            <a className="nv-motion-hero-enter" suppressHydrationWarning href="#about">
              <span>
                {t("எங்கள் MLA பற்றி அறியுங்கள்", "Meet your MLA")}
              </span>
            </a>
          </div>
          <div id="portrait-motion" suppressHydrationWarning className="nv-motion-hero-portrait-wrap">
            <picture style={{ display: "contents" }}>
              <source media="(max-width:800px)" srcSet={asset("/assets/images/sabarinathan-vijay-cutout.mobile.opt.webp")} />
            <img
              id="leaders" suppressHydrationWarning
              className="nv-motion-hero-portraits"
              src={asset("/assets/images/sabarinathan-vijay-cutout.opt.webp")}
              width={1152}
              height={864}
              decoding="async"
              fetchPriority="high"
              alt={t(
                "சபரிநாதன் முன்புறமும் விஜய் பின்புறமும் நிற்கும் உருவப்படத் தொகுப்பு",
                "Sabarinathan in front with Vijay — portrait composition",
              )}
            />
            </picture>
          </div>
          <div id="intro-street" suppressHydrationWarning className="nv-motion-hero-street">
            <img
              src={asset("/assets/images/virugambakkam-streetscape-v2.opt.webp")}
              width={1400}
              height={470}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              alt={t(
                "தொகுதியின் தெருவாழ்வை விளக்கும் வடிவமைப்புக் காட்சி",
                "Illustrative neighbourhood streetscape",
              )}
            />
          </div>
          <div className="nv-motion-hero-street-title" aria-hidden="true">
            <span>{t("ஒவ்வொரு தெருவும்.", "Every street.")}</span>
            <strong>{t("நம்ம உறவு.", "A shared connection.")}</strong>
          </div>
        </div>
      </section>
  )
}
