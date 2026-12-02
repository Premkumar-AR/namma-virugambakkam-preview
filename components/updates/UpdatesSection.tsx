"use client"

import { ArrowRight } from "lucide-react"
import { type CSSProperties, type KeyboardEvent, useId, useRef, useState } from "react"
import { Dialog } from "@/components/ui/Dialog"
import { BeforeAfterSlider } from "../welfare/BeforeAfterSlider"
import { AnnouncementsPanel } from "./AnnouncementsPanel"
import { PublicMeetingsPanel } from "./PublicMeetingsPanel"
import type { Language } from "@/lib/content"
import {
  meetingCopy,
  notices,
  projects,
  workStages,
  type MeetingMode,
  type NoticeCategory,
} from "@/lib/updatesData"

type Detail = { kind: "project" | "meeting" | "notice"; id: string } | null

export function UpdatesSection({
  lang,
}: {
  lang: Language
}) {
  const instanceId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const tabKeys = ["development", "meetings", "announcements"]
  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    if (event.key === "ArrowRight") next = (index + 1) % 3
    else if (event.key === "ArrowLeft") next = (index + 2) % 3
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = 2
    else return
    event.preventDefault()
    setActiveTab(tabKeys[next])
    tabRefs.current[next]?.focus()
  }
  const [projectId, setProjectId] = useState(projects[0].id)
  const [activeTab, setActiveTab] = useState("meetings")
  const activeTabIndex = ["development", "meetings", "announcements"].indexOf(
    activeTab,
  )
  const [category, setCategory] = useState<NoticeCategory>("all")
  const [query, setQuery] = useState("")
  const [detail, setDetail] = useState<Detail>(null)
  const t = (ta: string, en: string) => (lang === "ta" ? ta : en)
  const project = projects.find((item) => item.id === projectId) ?? projects[0]
  const detailRecord =
    detail?.kind === "project"
      ? projects.find((item) => item.id === detail.id)
      : detail?.kind === "notice"
        ? notices.find((item) => item.id === detail.id)
        : undefined
  const detailTitle =
    detail?.kind === "meeting"
      ? meetingCopy[detail.id as MeetingMode].title[lang]
      : detailRecord?.title[lang]
  const detailBody =
    detail?.kind === "meeting"
      ? meetingCopy[detail.id as MeetingMode].body[lang]
      : detailRecord &&
        ("detail" in detailRecord
          ? detailRecord.detail[lang]
          : detailRecord.body[lang])
  const sample = t(
    "மாதிரி உள்ளடக்கம் · அலுவலக உறுதிப்பாடு நிலுவையில்",
    "Illustrative content · office confirmation pending",
  )

  return (
    <section
      className="nv-updates-v2 nv-updates-rhythm nv-shell"
      id="updates"
      aria-labelledby="nv-updates-title"
    >
      <div className="nv-u-eyebrow">
        <span>{t("தொகுதி தகவல்கள்", "Constituency updates")}</span>
      </div>
      <h2 id="nv-updates-title" className="nv-u-section-title">
        {t("நம்ம பகுதியின் அன்றாடம்.", "Life in our neighbourhood.")}
      </h2>
      <span className="nv-updates-yellow-rule" aria-hidden="true" />
      <div className="nv-u-tabs">
        <div
          role="tablist"
          className="nv-u-tablist"
          style={{ "--nv-active-tab": activeTabIndex } as CSSProperties}
          aria-label={t("தொகுதி தகவல்கள்", "Constituency updates")}
        >
          <span className="nv-u-tab-indicator" aria-hidden="true" />
          <button
            type="button"
            role="tab"
            id={`${instanceId}-development-tab`}
            aria-controls={`${instanceId}-development-panel`}
            aria-selected={activeTab === "development"}
            tabIndex={activeTab === "development" ? 0 : -1}
            data-state={activeTab === "development" ? "active" : "inactive"}
            ref={element => { tabRefs.current[0] = element }}
            onClick={() => setActiveTab("development")}
            onKeyDown={event => moveTab(event, 0)}
          >
            {t("வளர்ச்சிப் பணிகள்", "Development Works")}
          </button>
          <button
            type="button"
            role="tab"
            id={`${instanceId}-meetings-tab`}
            aria-controls={`${instanceId}-meetings-panel`}
            aria-selected={activeTab === "meetings"}
            tabIndex={activeTab === "meetings" ? 0 : -1}
            data-state={activeTab === "meetings" ? "active" : "inactive"}
            ref={element => { tabRefs.current[1] = element }}
            onClick={() => setActiveTab("meetings")}
            onKeyDown={event => moveTab(event, 1)}
          >
            {t("மக்கள் சந்திப்புகள்", "Public Meetings")}
          </button>
          <button
            type="button"
            role="tab"
            id={`${instanceId}-announcements-tab`}
            aria-controls={`${instanceId}-announcements-panel`}
            aria-selected={activeTab === "announcements"}
            tabIndex={activeTab === "announcements" ? 0 : -1}
            data-state={activeTab === "announcements" ? "active" : "inactive"}
            ref={element => { tabRefs.current[2] = element }}
            onClick={() => setActiveTab("announcements")}
            onKeyDown={event => moveTab(event, 2)}
          >
            {t("அறிவிப்புகள்", "Announcements")}
          </button>
        </div>

        {activeTab === "development" && (
        <div className="nv-u-panel" role="tabpanel" data-state="active" id={`${instanceId}-development-panel`} aria-labelledby={`${instanceId}-development-tab`} tabIndex={0}>
          <div className="nv-u-heading">
            <div>
              <p className="nv-u-kicker">
                {t("மாற்றத்தின் ஒரு பார்வை", "A closer look at change")}
              </p>
              <h3>
                {t("மாற்றம்…", "Change…")}
                <br />
                <em>{t("நம் கண்முன்னே!", "right before our eyes!")}</em>
              </h3>
            </div>
            <p>
              {t(
                "ஒரே இடம். இரண்டு தோற்றங்கள். படத்தின் நடுக்கோட்டை நகர்த்தி ஒப்பிடுங்கள்.",
                "One place. Two views. Move the divider to explore the difference.",
              )}
            </p>
          </div>
          <div className="nv-u-works-grid">
            <div>
              <BeforeAfterSlider
                key={project.id}
                project={project}
                lang={lang}
              />
              <div className="nv-u-project-caption">
                <span>{t("தேர்ந்தெடுக்கப்பட்ட மாதிரி", "Selected example")}</span>
                <h4>{project.title[lang]}</h4>
                <p>{project.summary[lang]}</p>
              </div>
            </div>
            <aside className="nv-u-work-record">
              <p className="nv-u-kicker">
                {t("கோரிக்கை முதல் புதுப்பிப்பு வரை", "From request to update")}
              </p>
              <h4>
                {t(
                  "ஒவ்வொரு பணிக்கும்\nஒரு தெளிவான பதிவு.",
                  "A clear record.\nAt every step.",
                )}
              </h4>
              <ol>
                {workStages.map((stage, index) => (
                  <li key={stage.title.en}>
                    <span aria-hidden="true">0{index + 1}</span>
                    <div>
                      <strong>{stage.title[lang]}</strong>
                      <p>{stage.description[lang]}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="nv-u-muted">
                {t(
                  "பணிநிலை: உறுதி செய்யப்பட்ட பதிவு இன்னும் இல்லை.",
                  "Work status: verified records are not yet available.",
                )}
              </p>
              <button
                type="button"
                className="nv-u-action"
                onClick={() => setDetail({ kind: "project", id: project.id })}
              >
                {t("பணி விவரங்கள்", "Project details")}
                <ArrowRight />
              </button>
            </aside>
          </div>
          <div
            className="nv-u-projects"
            role="group"
            aria-label={t(
              "பணி வகையைத் தேர்ந்தெடுக்கவும்",
              "Choose a project category",
            )}
          >
            {projects.map((item, index) => (
              <button
                type="button"
                key={item.id}
                aria-pressed={item.id === project.id}
                onClick={() => setProjectId(item.id)}
              >
                <img
                  src={item.after}
                  alt=""
                  width="1536"
                  height="1024"
                  loading="lazy" decoding="async"
                />
                <span>
                  <small>0{index + 1}</small>
                  <strong>{item.title[lang]}</strong>
                </span>
                <ArrowRight aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        )}

        {activeTab === "meetings" && (
        <div className="nv-u-panel" role="tabpanel" data-state="active" id={`${instanceId}-meetings-panel`} aria-labelledby={`${instanceId}-meetings-tab`} tabIndex={0}>
          <PublicMeetingsPanel
            lang={lang}
            onDetails={(mode) => setDetail({ kind: "meeting", id: mode })}
            onTrack={() => document.querySelector<HTMLDialogElement>("#service-preview")?.showModal()}
          />
        </div>
        )}

        {activeTab === "announcements" && (
        <div className="nv-u-panel" role="tabpanel" data-state="active" id={`${instanceId}-announcements-panel`} aria-labelledby={`${instanceId}-announcements-tab`} tabIndex={0}>
          <AnnouncementsPanel
            lang={lang}
            query={query}
            onQueryChange={setQuery}
            category={category}
            onCategoryChange={setCategory}
            onRead={(id) => setDetail({ kind: "notice", id })}
          />
        </div>
        )}
      </div>
      <p className="nv-u-sample">{sample}</p>
      <Dialog
        open={detail !== null}
        onClose={() => setDetail(null)}
        title={detailTitle ?? ""}
      >
        <div className="nv-u-dialog">
          <p className="nv-body">{sample}</p>
          <p>{detailBody}</p>
          {detail?.kind === "project" && (
            <dl>
              <div>
                <dt>
                  {t("இடம் / துறை / தேதி", "Location / department / date")}
                </dt>
                <dd>
                  {t(
                    "அலுவலக உறுதிப்பாடு நிலுவையில்",
                    "Awaiting office confirmation",
                  )}
                </dd>
              </div>
              <div>
                <dt>{t("நிதி & பணிநிலை", "Budget & work status")}</dt>
                <dd>
                  {t(
                    "உறுதி செய்யப்பட்ட பதிவுகள் இன்னும் இல்லை",
                    "Verified records are not yet available",
                  )}
                </dd>
              </div>
            </dl>
          )}
        </div>
      </Dialog>
    </section>
  )
}
