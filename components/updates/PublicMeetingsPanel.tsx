"use client"

import { asset } from "@/lib/assets"
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  FileText,
  MapPin,
  Route,
} from "lucide-react"
import type { Language } from "@/lib/content"

type Props = {
  lang: Language
  onDetails: (mode: "upcoming" | "reports") => void
  onTrack: () => void
}

export function PublicMeetingsPanel({ lang, onDetails, onTrack }: Props) {
  const t = (ta: string, en: string) => (lang === "ta" ? ta : en)
  return (
    <div className="nv-meetings-rhythm">
      <div className="nv-meet-feature">
        <figure className="nv-meet-photo">
          <img
            src={asset("/assets/images/updates/public-conversation-v2.opt.webp")}
            width="1536"
            height="1024"
            loading="lazy" decoding="async"
            alt={t(
              "சமூகக் கூடத்தில் உரையாடும் குடியிருப்பாளர்கள் — விளக்கப் படம்; உண்மையான நிகழ்வுப் பதிவு அல்ல",
              "Residents talking in a community hall — illustrative image, not a record of an actual event",
            )}
          />
          <figcaption>{t("விளக்கப் படம்", "Illustrative image")}</figcaption>
        </figure>
        <div className="nv-meet-info">
          <p className="nv-meet-eyebrow">
            {t("அடுத்த சந்திப்பு", "Next meeting")}
          </p>
          <h3>{t("நேரில் பேசுவோம்.", "Let’s meet in person.")}</h3>
          <p className="nv-meet-intro">
            {t(
              "விவரங்கள் அலுவலக உறுதிப்பாட்டுக்குப் பின் அறிவிக்கப்படும்.",
              "Details will be announced after confirmation by the office.",
            )}
          </p>
          <dl className="nv-meet-facts">
            {[
              { Icon: CalendarDays, label: t("தேதி", "Date") },
              { Icon: Clock3, label: t("நேரம்", "Time") },
              { Icon: MapPin, label: t("இடம்", "Venue") },
            ].map(({ Icon, label }) => (
              <div key={label}>
                <Icon aria-hidden="true" />
                <dt>{label}</dt>
                <dd>{t("அறிவிக்கப்படும்", "To be announced")}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            className="nv-meet-button"
            onClick={() => onDetails("upcoming")}
          >
            {t("சந்திப்பு விவரங்கள்", "Meeting details")}
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="nv-meet-actions">
        <div className="nv-meet-action-group">
          <FileText aria-hidden="true" />
          <div>
            <h4>{t("சந்திப்புப் பதிவுகள்", "Meeting records")}</h4>
            <p>
              {t(
                "உறுதி செய்யப்பட்ட பதிவுகள் இங்கே வெளியிடப்படும்.",
                "Verified records will be published here.",
              )}
            </p>
            <button type="button" onClick={() => onDetails("reports")}>
              {t("பதிவுகளைப் பார்க்க", "View records")}
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="nv-meet-action-group">
          <Route aria-hidden="true" />
          <div>
            <h4>{t("கோரிக்கையின் அடுத்த படி", "Your request’s next step")}</h4>
            <p>
              {t(
                "ரசீதிலுள்ள பதிவு எண் மற்றும் தனிப்பட்ட அணுகல் குறியீட்டுடன்.",
                "Use the reference and private access code on your receipt.",
              )}
            </p>
            <button type="button" onClick={onTrack}>
              {t("கோரிக்கையின் நிலை", "Track your request")}
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
