import { ArrowRight, Droplets, Lightbulb, LockKeyhole, Paperclip, Route } from "lucide-react"
import { formPreviewNotice, issues, type Language } from "@/lib/content"

export function ResidentVoice({ lang }: { lang: Language }) {
  const t = (ta: string, en: string) => lang === "ta" ? ta : en
  const concerns = [{ icon: Route, label: t("சாலை", "Roads") }, { icon: Droplets, label: t("குடிநீர்", "Water") }, { icon: Lightbulb, label: t("தெருவிளக்கு", "Streetlights") }]
  return (
    <section className="nv-makkal-rhythm" id="voice" aria-labelledby="nv-makkal-heading">
      <div className="nv-makkal-rhythm__inner nv-shell">
        <div className="nv-makkal-rhythm__copy">
          <p className="nv-makkal-rhythm__eyebrow">{t("மக்கள் குரல்", "Makkal Kural")}</p>
          <span className="nv-makkal-rhythm__accent" aria-hidden="true" />
          <h2 id="nv-makkal-heading">{t("உங்கள் குரல்.", "Your voice.")}<br />{t("எங்கள் கவனம்.", "Our attention.")}</h2>
          <p className="nv-makkal-rhythm__intro">{t("உங்கள் பகுதியில் ஒரு பிரச்சனையா? எங்களிடம் தெரிவியுங்கள்.", "Something needs attention in your neighbourhood? Tell us about it.")}</p>
          <ul className="nv-makkal-rhythm__concerns" aria-label={t("உள்ளூர் தேவைகள்", "Local concerns")}>
            {concerns.map(({ icon: Icon, label }) => <li key={label}><Icon aria-hidden="true" /><span>{label}</span></li>)}
          </ul>
          <button type="button" className="nv-makkal-rhythm__track" data-dialog-open="service-preview">{t("புகாரின் நிலையைக் காண்க", "Track your complaint")}<ArrowRight aria-hidden="true" /></button>
        </div>
        <div className="nv-makkal-rhythm__form">
          <form className="nv-form-panel" data-step="1" aria-labelledby="complaint-form-heading" aria-describedby="complaint-preview-notice">
            <h3 id="complaint-form-heading">{t("உங்கள் குறையை இங்கே பதிவு செய்யுங்கள்", "Tell us what needs attention")}</h3>
            <p id="complaint-preview-notice" role="note" style={{ background: "#f7eddf", color: "#6f4a34", padding: "12px 14px", fontSize: 14, lineHeight: 1.8, borderRadius: 10 }}>{formPreviewNotice[lang]}</p>
            <div className="nv-complaint-progress" role="group" aria-label={t("பதிவின் படிகள்", "Request steps")}>
              <div className="nv-complaint-progress__track" aria-hidden="true"><span className="nv-complaint-progress__fill" style={{ width: "0%" }} /></div>
              <ol>
                <li aria-current="step" data-state="current"><span className="nv-complaint-progress__dot" aria-hidden="true" /><span>{t("01 பிரச்சனை", "01 Issue details")}</span></li>
                <li data-state="upcoming"><span className="nv-complaint-progress__dot" aria-hidden="true" /><span>{t("02 தொடர்பு விவரங்கள்", "02 Contact details")}</span></li>
              </ol>
              <p className="sr-only">{t("படி 1 / 2", "Step 1 of 2")}</p>
            </div>
            <div className="nv-complaint-step">
              <label htmlFor="complaint-category">{t("பிரச்சனையின் வகை", "Issue category")}<select id="complaint-category" disabled defaultValue=""><option value="">{t("தேர்வு செய்யுங்கள்", "Choose a category")}</option>{issues.map(item => <option key={item.id} value={item.id}>{item.label[lang]}</option>)}</select></label>
              <label htmlFor="complaint-location">{t("இடம்", "Location")}<input id="complaint-location" disabled autoComplete="street-address" placeholder={t("தெரு / பகுதி / அடையாளம்", "Street / locality / landmark")} /></label>
              <label htmlFor="complaint-description">{t("பிரச்சனையின் விவரம்", "Describe the issue")}<textarea id="complaint-description" disabled rows={4} placeholder={t("உங்கள் பகுதியில் என்ன பிரச்சனை?", "What is happening in your neighbourhood?")} /></label>
              <label className="nv-file-label"><Paperclip size={20} aria-hidden="true" />{t("புகைப்படம் இணைக்கவும் (விருப்பம்)", "Attach a photograph (optional)")}<input type="file" disabled accept="image/jpeg,image/png,image/webp" aria-label={t("புகைப்படம்", "Photograph")} /></label>
              <button className="nv-button nv-full" type="button" disabled>{t("அடுத்து: தொடர்பு விவரங்கள்", "Next: contact details")}<ArrowRight aria-hidden="true" /></button>
            </div>
            <p className="nv-privacy-note"><LockKeyhole size={16} aria-hidden="true" />{t("புகார் விவரங்களை அணுக தனிப்பட்ட குறியீடு தேவை.", "A private code is required to access complaint details.")}</p>
          </form>
        </div>
      </div>
    </section>
  )
}
