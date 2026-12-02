"use client"

import { ArrowLeft, ArrowRight } from "lucide-react"
import { useId, useState } from "react"
import type { Language } from "@/lib/content"
import type { Project } from "@/lib/updatesData"

export function BeforeAfterSlider({
  project,
  lang,
}: {
  project: Project
  lang: Language
}) {
  const [position, setPosition] = useState(50)
  const descriptionId = useId()
  const t = (ta: string, en: string) => (lang === "ta" ? ta : en)
  return (
    <figure className="nv-compare">
      <div className="nv-compare-frame">
        <img
          src={project.after}
          width="1536"
          height="1024"
          loading="lazy" decoding="async"
          alt={`${project.title[lang]} — ${t("பிந்தைய தோற்றம் (மாதிரி)", "illustrative after view")}`}
        />
        <div
          className="nv-compare-before"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={project.before}
            width="1536"
            height="1024"
            loading="lazy" decoding="async"
            alt={`${project.title[lang]} — ${t("முந்தைய தோற்றம் (மாதிரி)", "illustrative before view")}`}
          />
        </div>
        <span className="nv-compare-label is-before">
          {t("முன்பு", "Before")}
        </span>
        <span className="nv-compare-label is-after">{t("பின்பு", "After")}</span>
        <div
          className="nv-compare-divider"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <span>
            <ArrowLeft />
            <ArrowRight />
          </span>
        </div>
        <input
          className="nv-compare-range"
          type="range"
          min="0"
          max="100"
          step="1"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={t("முன்பு பின்பு ஒப்பீடு", "Before and after comparison")}
          aria-valuetext={t(
            `${position}% முந்தைய தோற்றம்`,
            `${position}% before view`,
          )}
          aria-describedby={descriptionId}
        />
      </div>
      <figcaption id={descriptionId}>
        <span>{t("இழுத்து ஒப்பிடுங்கள்", "Drag to compare")}</span>
        <span>
          {t(
            "விளக்கப் படங்கள் · உண்மையான பணிப் பதிவு அல்ல",
            "Illustrative images · not a work record",
          )}
        </span>
      </figcaption>
    </figure>
  )
}
