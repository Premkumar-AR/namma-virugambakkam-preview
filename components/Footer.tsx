import { ArrowUp } from "lucide-react"
import { FooterFlag } from "@/components/FooterFlag"
import type { Language } from "@/lib/content"

export function Footer({ lang }: { lang: Language }) {
  const t = (ta: string, en: string) => lang === "ta" ? ta : en
  return (
    <footer className="nv-footer-rhythm">
      <div className="nv-shell nv-footer-rhythm__inner">
        <div className="nv-footer-rhythm__brand">
          <span className="nv-footer-rhythm__accent" aria-hidden="true" />
          <a href="#home" className="nv-footer-rhythm__wordmark">{t("நம்ம விருகம்பாக்கம்!", "Namma Virugambakkam!")}</a>
          <p className="nv-footer-rhythm__tagline">{t("உங்கள் தொகுதி. உங்கள் உரிமை. உங்கள் குரல்.", "Your constituency. Your rights. Your voice.")}</p>
          <p className="nv-footer-rhythm__identity">R. SABARINATHAN · MLA, VIRUGAMBAKKAM</p>
        </div>
        <FooterFlag lang={lang} />
        <div className="nv-footer-rhythm__navigation">
          <nav aria-labelledby="footer-quick-links-title">
            <h3 id="footer-quick-links-title">{t("விரைவு இணைப்புகள்", "Quick links")}</h3>
            <a href="#about">{t("எங்கள் MLA", "Our MLA")}</a><a href="#welfare">{t("நலத்திட்டங்கள்", "Welfare information")}</a><a href="#updates">{t("தொகுதி தகவல்கள்", "Constituency updates")}</a>
          </nav>
          <nav aria-labelledby="footer-services-title">
            <h3 id="footer-services-title">{t("மக்கள் சேவைகள்", "Resident services")}</h3>
            <a href="#voice">{t("புகார் அளிக்கவும்", "Report an issue")}</a>
            <button type="button" data-dialog-open="service-preview">{t("புகாரின் நிலையைக் காண்க", "Track a complaint")}</button>
            <a href="#contact">{t("தொடர்புக்கு", "Contact")}</a>
          </nav>
        </div>
        <div className="nv-footer-rhythm__bottom">
          <p className="nv-footer-rhythm__copyright">© {new Date().getFullYear()} Namma Virugambakkam</p>
          <div className="nv-footer-rhythm__legal"><button type="button" data-dialog-open="privacy">{t("தனியுரிமை", "Privacy Policy")}</button><span aria-hidden="true">|</span><button type="button" data-dialog-open="terms">{t("பயன்பாட்டு விதிமுறைகள்", "Terms & Conditions")}</button></div>
          <a href="#home" className="nv-footer-rhythm__top" aria-label={t("மேலே செல்லுங்கள்", "Back to top")}><ArrowUp aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  )
}
