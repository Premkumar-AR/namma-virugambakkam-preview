import { ArrowRight } from "lucide-react"
import { asset } from "@/lib/assets"
import type { Language } from "@/lib/content"

export function About({ lang }: { lang: Language }) {
  const t = (ta: string, en: string) => lang === "ta" ? ta : en
  return (
    <section className="nv-about nv-section nv-shell" id="about">
      <div>
        <p className="nv-section-marker">01 / {t("எங்கள் MLA", "OUR MLA")}</p>
        <div className="nv-about-photo">
          <div className="nv-photo nv-photo-about" role="img" aria-label={t("சபரிநாதன் மற்றும் விஜய் — வடிவமைப்புப் புகைப்படம்", "Sabarinathan and Vijay — concept photograph")} style={{ backgroundImage: `url("${asset("/assets/images/about-approved.opt.webp")}")` }} />
        </div>
        <p className="nv-photo-caption">{t("மக்களுக்காக… மக்களுடன்…", "For the people. With the people.")}</p>
      </div>
      <div className="nv-about-copy">
        <h2>{t("மக்களுக்காக…", "For the people.")}<br /><span>{t("மக்களுடன்…", "With the people.")}</span></h2>
        <span className="nv-yellow-rule" />
        <h3>{t("திரு. ஆர். சபரிநாதன்", "R. Sabarinathan")}</h3>
        <p className="nv-mla-role">{t("விருகம்பாக்கம் சட்டமன்ற உறுப்பினர்", "MLA, Virugambakkam")}<br />{t("தமிழக வெற்றிக் கழகம்", "Tamilaga Vettri Kazhagam")}</p>
        <p className="nv-body">{t(
          "விருகம்பாக்கம் மக்களின் தேவைகளைக் கேட்கவும், அவர்களின் குரலாகச் செயல்படவும், தொகுதியின் வளர்ச்சி மற்றும் நலனுக்காக இணைந்து பணியாற்றவும் இந்தத் தளம் ஒரு பாலமாக அமைகிறது.",
          "A bridge between the people of Virugambakkam and their elected representative. A place to share concerns, stay informed, and participate in the development and welfare of our constituency.",
        )}</p>
        <button className="nv-button" type="button" data-dialog-open="about-mla">{t("எங்கள் MLA பற்றி மேலும் அறிக", "More about our MLA")}<ArrowRight aria-hidden="true" /></button>
      </div>
      <div className="nv-section-signoff"><strong>{t("உங்கள் பிரதிநிதியுடன் இணைந்திருங்கள்.", "Stay connected with your representative.")}</strong><span>R. SABARINATHAN · VIRUGAMBAKKAM</span></div>
    </section>
  )
}
