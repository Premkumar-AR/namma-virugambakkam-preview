import { ArrowRight, Mail, MapPin, Phone, Share2 } from "lucide-react"
import { formPreviewNotice, type Language } from "@/lib/content"

export function Contact({ lang }: { lang: Language }) {
  const t = (ta: string, en: string) => lang === "ta" ? ta : en
  return (
    <section className="nv-contact-rhythm nv-shell" id="contact" aria-labelledby="contact-heading">
      <div className="nv-contact-rhythm__heading">
        <p className="nv-contact-rhythm__eyebrow">{t("தொடர்புக்கு", "Contact")}</p>
        <h2 id="contact-heading">{t("எங்களுடன் இணையுங்கள்.", "Let’s stay connected.")}</h2>
        <p className="nv-contact-rhythm__intro">{t("நம் விருகம்பாக்கத்தை மேம்படுத்த உங்கள் கருத்துகளையும் ஆலோசனைகளையும் பகிருங்கள்.", "Share your ideas and suggestions for a better Virugambakkam.")}</p>
        <span className="nv-contact-rhythm__accent" aria-hidden="true" />
      </div>
      <form className="nv-contact-rhythm__panel" aria-labelledby="contact-form-title" aria-describedby="contact-preview-notice">
        <h3 id="contact-form-title">{t("உங்கள் கருத்தைப் பகிருங்கள்", "Share your ideas")}</h3>
        <p id="contact-preview-notice" role="note" style={{ background: "#f7eddf", color: "#6f4a34", padding: "12px 14px", fontSize: 14, lineHeight: 1.8, borderRadius: 10 }}>{formPreviewNotice[lang]}</p>
        <div className="nv-contact-rhythm__fields">
          <label htmlFor="contact-name">{t("உங்கள் பெயர்", "Your name")}<input id="contact-name" name="name" disabled autoComplete="name" /></label>
          <label htmlFor="contact-address">{t("மின்னஞ்சல் / தொலைபேசி", "Email / mobile number")}<input id="contact-address" name="contact" disabled autoComplete="email" /></label>
        </div>
        <label htmlFor="contact-message">{t("உங்கள் கருத்து", "Your feedback")}<textarea id="contact-message" name="message" disabled rows={4} placeholder={t("உங்கள் ஆலோசனையை இங்கே எழுதுங்கள்…", "Share your suggestion here…")} /></label>
        <label className="nv-contact-rhythm__consent" htmlFor="contact-consent"><input id="contact-consent" name="consent" type="checkbox" disabled /><span>{t("என் கருத்தைப் பகிரவும், தொடர்பு விவரங்களை அலுவலகம் பயன்படுத்தவும் ஒப்புக்கொள்கிறேன்.", "I consent to sharing my feedback and contact details with the office.")}</span></label>
        <div className="nv-contact-rhythm__actions">
          <a className="nv-contact-rhythm__issue-link" href="#voice">{t("புகார் பதிவு செய்ய மக்கள் குரல்", "Report an issue with Makkal Kural")}<ArrowRight aria-hidden="true" /></a>
          <button className="nv-contact-rhythm__submit" type="button" disabled>{t("கருத்தை அனுப்பவும்", "Send feedback")}<ArrowRight aria-hidden="true" /></button>
        </div>
      </form>
      <div className="nv-contact-rhythm__office" role="group" aria-label={t("அலுவலகத் தொடர்புத் தகவல்கள்", "Office contact information")}>
        <div>
          <MapPin className="nv-contact-rhythm__office-icon" aria-hidden="true" />
          <h3>{t("தொகுதி அலுவலகம்", "Constituency office")}</h3>
          <p className="nv-contact-rhythm__office-label">{t("அலுவலக முகவரி", "Office address")}</p>
          <p>{t("உறுதிசெய்யப்பட்ட விவரங்கள் விரைவில்", "Confirmed details coming soon")}</p>
        </div>
        <div>
          <div className="nv-contact-rhythm__office-icons" aria-hidden="true"><Phone /><Mail /></div>
          <h3>{t("தொடர்பு விவரங்கள்", "Contact details")}</h3>
          <p className="nv-contact-rhythm__office-label">{t("தொலைபேசி & மின்னஞ்சல்", "Phone & email")}</p>
          <p>{t("உறுதிசெய்யப்பட்ட விவரங்கள் விரைவில்", "Confirmed details coming soon")}</p>
        </div>
        <div><Share2 className="nv-contact-rhythm__office-icon" aria-hidden="true" /><h3>{t("சமூக இணைப்புகள்", "Social connections")}</h3><p>{t("அதிகாரப்பூர்வ இணைப்புகள் உறுதிசெய்யப்பட்ட பின் சேர்க்கப்படும்.", "Official social links will be added once confirmed.")}</p></div>
      </div>
    </section>
  )
}
