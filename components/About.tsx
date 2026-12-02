import { asset } from "@/lib/assets"
import type { Language } from "@/lib/content"

export function About({ lang }: { lang: Language }) {
  const t = (ta: string, en: string) => lang === "ta" ? ta : en
  return (
    <section className="nv-ed-about nv-shell" id="about" aria-labelledby="about-heading">
      <div className="nv-ed-about-heading">
        <p className="nv-ed-eyebrow">{t("எங்கள் MLA", "OUR MLA")}</p>
        <h2 id="about-heading">{t("மக்களுக்காக.", "For the people.")}<span>{t("மக்களுடன்.", "With the people.")}</span></h2>
        <span className="nv-ed-section-rule" aria-hidden="true" />
      </div>
      <figure className="nv-ed-about-figure">
        <img className="nv-ed-about-photo" src={asset("/assets/images/about-portrait.opt.webp")} width={692} height={599} loading="lazy" decoding="async" alt={t("சபரிநாதன் மற்றும் விஜய் — விளக்கப் புகைப்படம்", "Sabarinathan and Vijay — illustrative photograph")} />
        <figcaption>{t("விளக்கப் புகைப்படம்", "Illustrative photograph")}</figcaption>
      </figure>
      <div className="nv-ed-about-copy">
        <h3>{t("திரு. ஆர். சபரிநாதன்", "R. Sabarinathan")}</h3>
        <p className="nv-ed-about-role">{t("விருகம்பாக்கம் சட்டமன்ற உறுப்பினர்", "MLA, Virugambakkam")}<br />{t("தமிழக வெற்றிக் கழகம்", "Tamilaga Vettri Kazhagam")}</p>
        <p className="nv-ed-about-intro">{t(
          "விருகம்பாக்கம் மக்களின் தேவைகளைக் கேட்கவும், அவர்களின் குரலாகச் செயல்படவும், நம் தொகுதியின் வளர்ச்சிக்காக இணைந்து பணியாற்றவும் இந்தத் தளம் ஒரு பாலம்.",
          "A bridge between Virugambakkam and its representative. A place to share concerns, stay informed and participate in our constituency’s development.",
        )}</p>
        <button className="nv-ed-about-link" type="button" data-dialog-open="about-mla">{t("மேலும் அறிக", "More about our MLA")}</button>
      </div>
    </section>
  )
}
