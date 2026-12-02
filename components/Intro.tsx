import { asset } from "@/lib/assets"
import type { Language } from "@/lib/content"

/** Server-rendered loader; its tiny native module starts without React hydration. */
export function Intro({ lang }: { lang: Language }) {
  const t = (ta: string, en: string) => lang === "ta" ? ta : en
  return <>
    <div id="intro-stage" suppressHydrationWarning className="intro-stage" data-phase="loading" hidden>
      <section id="curtain" suppressHydrationWarning className="intro-flag" aria-label={t("கொடி அறிமுகம்", "Flag introduction")} inert>
        <picture id="flag-fallback" suppressHydrationWarning className="intro-flag-fallback" aria-hidden="true">
          <source media="(max-width:760px)" srcSet={asset('/assets/intro/flag-mobile.opt.webp')} />
          <img src={asset('/assets/intro/flag-desktop.opt.webp')} alt="" width="1280" height="720" decoding="async" />
        </picture>
        <canvas id="flag-canvas" suppressHydrationWarning className="intro-flag-canvas" aria-hidden="true" />
        <div id="curtain-copy" suppressHydrationWarning className="intro-flag-copy">
          <p className="intro-party">{t("தமிழக வெற்றிக் கழகம்", "Tamilaga Vettri Kazhagam")}</p>
          <div className="intro-identity">
            <h2>{t("நம்ம", "Namma")}<br /> {t("விருகம்பாக்கம்", "Virugambakkam")}</h2>
            <span className="intro-rule" aria-hidden="true" />
            <p>{t("ஆர். சபரிநாதன்", "R. Sabarinathan")}</p>
          </div>
        </div>
        <button id="continue" suppressHydrationWarning className="intro-continue" type="button" disabled>{t("தொடரவும்", "Continue")}</button>
      </section>
      <section id="loader" suppressHydrationWarning className="intro-loader" aria-label={t("விசில் அறிமுகம்", "Whistle introduction")}>
        <div id="loading-content" suppressHydrationWarning className="intro-loading-content">
          <div id="whistle-frame" suppressHydrationWarning className="intro-whistle-frame">
            <span className="intro-whistle-light" suppressHydrationWarning aria-hidden="true" />
            <img id="whistle-fallback" suppressHydrationWarning src={asset('/assets/intro/whistle.opt.webp')} alt={t("விசில் சின்னம்", "Whistle emblem")} width="720" height="480" />
            <canvas id="whistle-canvas" suppressHydrationWarning aria-hidden="true" />
          </div>
        </div>
        <p id="load-status" suppressHydrationWarning role="status">{t("விசில் உருவாகிறது", "Forming the whistle")}</p>
      </section>
    </div>
    <script type="module" src={asset('/intro/start.js')} />
    <script type="module" src={asset('/site-controls.js')} />
  </>
}
