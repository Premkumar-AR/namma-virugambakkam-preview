import { asset } from "@/lib/assets"
import { Menu } from "lucide-react"
import { type Language, text } from "@/lib/content"

const nav = [
  { id: "explore", label: text("நம்ம பகுதி", "Explore") },
  { id: "about", label: text("எங்கள் MLA", "Our MLA") },
  { id: "welfare", label: text("நலத்திட்டங்கள்", "Welfare") },
  { id: "voice", label: text("மக்கள் குரல்", "Makkal Kural") },
  { id: "updates", label: text("தொகுதி வளர்ச்சி", "Local updates") },
  { id: "contact", label: text("தொடர்புக்கு", "Contact") },
]

export function Header({ lang }: { lang: Language }) {
  const t = (ta: string, en: string) => lang === "ta" ? ta : en
  return (
    <>
      <a href="#main-content" className="nv-skip">{t("உள்ளடக்கத்திற்குச் செல்லுங்கள்", "Skip to content")}</a>
      <header id="hero-header" suppressHydrationWarning className="nv-header nv-ed-header">
        <div className="nv-shell nv-header-inner">
          <a className="nv-wordmark" href="#home" aria-label={t("நம்ம விருகம்பாக்கம் முகப்பு", "Namma Virugambakkam home")}>
            {t("நம்ம விருகம்பாக்கம்", "Namma Virugambakkam")}<span />
          </a>
          <nav aria-label={t("முதன்மை வழிசெலுத்தல்", "Main navigation")} className="nv-nav">
            {nav.filter(item => ["explore", "welfare", "contact"].includes(item.id)).map(item => <a key={item.id} href={`#${item.id}`}>{item.label[lang]}</a>)}
          </nav>
          <div className="nv-header-controls">
            <a className="nv-language" href={asset(lang === "ta" ? "/en/#main-content" : "/#main-content")} hrefLang={lang === "ta" ? "en" : "ta"} aria-label={t("Switch to English", "தமிழுக்கு மாற்றவும்")}>
              <span className={lang === "ta" ? "active" : undefined}>தமிழ்</span><span className={lang === "en" ? "active" : undefined}>EN</span>
            </a>
            <details className="nv-native-menu">
              <summary className="nv-menu" aria-label={t("வழிசெலுத்தல் பட்டி", "Navigation menu")}><Menu aria-hidden="true" /></summary>
              <nav className="nv-mobile-nav" aria-label={t("கைபேசி வழிசெலுத்தல்", "Mobile navigation")}>
                {nav.map(item => <a key={item.id} href={`#${item.id}`}>{item.label[lang]}</a>)}
              </nav>
            </details>
          </div>
        </div>
      </header>
    </>
  )
}
