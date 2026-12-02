"use client"

import { Megaphone, Newspaper } from "lucide-react"
import { asset } from "@/lib/assets"
import type { Language } from "@/lib/content"

type Props = {
  lang: Language
  onDetails: (mode: "upcoming" | "reports") => void
  onAnnouncements: () => void
  onDevelopment: () => void
}

export function PublicMeetingsPanel({ lang, onDetails, onAnnouncements, onDevelopment }: Props) {
  const t = (ta: string, en: string) => lang === "ta" ? ta : en
  return (
    <div className="nv-ed-meeting">
      <figure className="nv-ed-meeting__photo">
        <img src={asset("/assets/images/updates/public-meeting.opt.webp")} width={1080} height={720} loading="lazy" decoding="async" alt={t("சமூகக் கூடத்தில் குடியிருப்பாளர்கள் — விளக்கப் படம்; உண்மையான நிகழ்வுப் பதிவு அல்ல", "Residents in a community hall — illustrative image, not an actual event record")} />
        <figcaption>{t("விளக்கப் படம்", "Illustrative image")}</figcaption>
      </figure>
      <div className="nv-ed-meeting__copy">
        <p className="nv-ed-updates__eyebrow">{t("அடுத்த மக்கள் சந்திப்பு", "The next public meeting")}</p>
        <h3>{t("நேரில் பேசுவோம்.", "Let’s meet in person.")}</h3>
        <p className="nv-ed-meeting__intro">{t("சந்திப்பு விவரங்கள் அலுவலக உறுதிப்பாட்டுக்குப் பின் அறிவிக்கப்படும்.", "Meeting details will be announced after confirmation by the office.")}</p>
        <button className="nv-ed-text-link" type="button" onClick={() => onDetails("upcoming")}>{t("சந்திப்பு விவரங்கள்", "Meeting details")}</button>
        <div className="nv-ed-meeting__rows">
          <button type="button" onClick={onAnnouncements}><Megaphone aria-hidden="true" /><span>{t("அலுவலக அறிவிப்புகள்", "Office announcements")}</span></button>
          <button type="button" onClick={onDevelopment}><Newspaper aria-hidden="true" /><span>{t("தொகுதிச் செய்திகள்", "Constituency updates")}</span></button>
        </div>
        <button className="nv-ed-meeting__records" type="button" onClick={() => onDetails("reports")}>{t("சந்திப்புப் பதிவுகள்", "Meeting records")}</button>
      </div>
    </div>
  )
}
