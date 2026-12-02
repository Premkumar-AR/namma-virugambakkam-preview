import { issues, type Language } from "@/lib/content"

export function ResidentVoice({ lang }: { lang: Language }) {
  const t = (ta: string, en: string) => lang === "ta" ? ta : en
  return (
    <section className="ed-voice" id="voice" aria-labelledby="nv-makkal-heading">
      <div className="ed-voice-inner nv-shell">
        <div className="ed-voice-copy">
          <p className="ed-voice-eyebrow">{t("மக்கள் குரல்", "MAKKAL KURAL")}</p>
          <h2 id="nv-makkal-heading">{t("உங்கள் குரல்.", "Your voice.")}<br />{t("எங்கள் கவனம்.", "Our attention.")}</h2>
          <span className="ed-service-rule" aria-hidden="true" />
          <p>{t("உங்கள் பகுதியில் கவனம் தேவைப்படும் விஷயங்களை எங்களிடம் பகிருங்கள்.", "Tell us what needs attention in your neighbourhood.")}</p>
          <button type="button" className="ed-voice-track" data-dialog-open="service-preview">{t("புகாரின் நிலையைக் காண்க", "Track a complaint")}</button>
        </div>
        <form className="ed-voice-form" aria-labelledby="complaint-form-heading" aria-describedby="complaint-preview-notice">
          <h3 id="complaint-form-heading">{t("உங்கள் குறையைத் தெரிவியுங்கள்", "Tell us your concern")}</h3>
          <label className="ed-voice-field" htmlFor="complaint-category"><span>{t("குறை வகை", "Issue category")}</span><select id="complaint-category" disabled defaultValue=""><option value="">{t("தேர்வு செய்யவும்", "Choose a category")}</option>{issues.map(item => <option key={item.id} value={item.id}>{item.label[lang]}</option>)}</select></label>
          <label className="ed-voice-field" htmlFor="complaint-location"><span>{t("பகுதி / இடம்", "Area / location")}</span><input id="complaint-location" disabled placeholder={t("உங்கள் பகுதி அல்லது இடம்", "Your area or location")} /></label>
          <label className="ed-voice-field" htmlFor="complaint-description"><span>{t("உங்கள் கோரிக்கை", "Your concern")}</span><textarea id="complaint-description" disabled rows={3} placeholder={t("விவரமாக எழுதுங்கள்…", "Describe what needs attention…")} /></label>
          <button className="ed-service-button ed-voice-next" type="button" disabled>{t("அடுத்த படி", "Next step")}</button>
          <p id="complaint-preview-notice" className="ed-voice-notice" role="note">{t("வடிவமைப்பு முன்னோட்டம் · இந்தப் படிவம் செயல்படாது. தனிப்பட்ட தகவல்களை உள்ளிட வேண்டாம்.", "Design preview · This form is not connected. Please do not enter personal information.")}</p>
        </form>
      </div>
    </section>
  )
}
