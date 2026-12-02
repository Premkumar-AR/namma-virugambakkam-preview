"use client"

import { type KeyboardEvent, useId, useRef, useState } from "react"
import { Dialog } from "@/components/ui/Dialog"
import { BeforeAfterSlider } from "../welfare/BeforeAfterSlider"
import { AnnouncementsPanel } from "./AnnouncementsPanel"
import { PublicMeetingsPanel } from "./PublicMeetingsPanel"
import type { Language } from "@/lib/content"
import { meetingCopy, notices, projects, workStages, type MeetingMode, type NoticeCategory } from "@/lib/updatesData"

const tabs = ["development", "meetings", "announcements"] as const
type Tab = typeof tabs[number]
type Detail = { kind: "project" | "meeting" | "notice"; id: string } | null

export function UpdatesSection({ lang }: { lang: Language }) {
  const instanceId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [activeTab, setActiveTab] = useState<Tab>("meetings")
  const [projectId, setProjectId] = useState(projects[0].id)
  const [category, setCategory] = useState<NoticeCategory>("all")
  const [query, setQuery] = useState("")
  const [detail, setDetail] = useState<Detail>(null)
  const t = (ta: string, en: string) => lang === "ta" ? ta : en
  const labels = [t("வளர்ச்சிப் பணிகள்", "Development Works"), t("மக்கள் சந்திப்புகள்", "Public Meetings"), t("அறிவிப்புகள்", "Announcements")]
  const compactLabels = [t("பணிகள்", "Works"), t("சந்திப்பு", "Meetings"), t("அறிவிப்பு", "Notices")]
  const project = projects.find(item => item.id === projectId) ?? projects[0]
  const detailRecord = detail?.kind === "project" ? projects.find(item => item.id === detail.id) : detail?.kind === "notice" ? notices.find(item => item.id === detail.id) : undefined
  const detailTitle = detail?.kind === "meeting" ? meetingCopy[detail.id as MeetingMode].title[lang] : detailRecord?.title[lang]
  const detailBody = detail?.kind === "meeting" ? meetingCopy[detail.id as MeetingMode].body[lang] : detailRecord && ("detail" in detailRecord ? detailRecord.detail[lang] : detailRecord.body[lang])
  const sample = t("மாதிரி உள்ளடக்கம் · அலுவலக உறுதிப்பாடு நிலுவையில்", "Illustrative content · awaiting office confirmation")
  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length
    else if (event.key === "ArrowLeft") next = (index + tabs.length - 1) % tabs.length
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = tabs.length - 1
    else return
    event.preventDefault()
    setActiveTab(tabs[next])
    tabRefs.current[next]?.focus()
  }
  function panelProps(tab: Tab) {
    return { role: "tabpanel", id: `${instanceId}-${tab}-panel`, "aria-labelledby": `${instanceId}-${tab}-tab`, tabIndex: 0 }
  }
  return (
    <section className="nv-ed-updates" id="updates" aria-labelledby="nv-updates-title">
      <div className="nv-ed-updates__heading">
        <div>
          <p className="nv-ed-updates__eyebrow">{t("தொகுதி தகவல்கள்", "Constituency journal")}</p>
          <h2 id="nv-updates-title">{t("நம்ம பகுதியின் அன்றாடம்.", "Life in our neighbourhood.")}</h2>
          <span className="nv-ed-updates__rule" aria-hidden="true" />
        </div>
        <div className="nv-ed-updates__tabs" role="tablist" aria-label={t("தொகுதி தகவல்கள்", "Constituency updates")}>
          {tabs.map((tab, index) => (
            <button key={tab} type="button" role="tab" id={`${instanceId}-${tab}-tab`} aria-controls={`${instanceId}-${tab}-panel`} aria-selected={activeTab === tab} aria-label={labels[index]} tabIndex={activeTab === tab ? 0 : -1} ref={element => { tabRefs.current[index] = element }} onClick={() => setActiveTab(tab)} onKeyDown={event => moveTab(event, index)}><span className="nv-ed-tab-long">{labels[index]}</span><span className="nv-ed-tab-short">{compactLabels[index]}</span></button>
          ))}
        </div>
      </div>
      <div className="nv-ed-updates__panel" key={activeTab} {...panelProps(activeTab)}>
        {activeTab === "meetings" && <PublicMeetingsPanel lang={lang} onDetails={mode => setDetail({ kind: "meeting", id: mode })} onAnnouncements={() => { setActiveTab("announcements"); tabRefs.current[2]?.focus() }} onDevelopment={() => { setActiveTab("development"); tabRefs.current[0]?.focus() }} />}
        {activeTab === "announcements" && <AnnouncementsPanel lang={lang} query={query} onQueryChange={setQuery} category={category} onCategoryChange={setCategory} onRead={id => setDetail({ kind: "notice", id })} />}
        {activeTab === "development" && (
          <div className="nv-ed-work">
            <div className="nv-ed-work__visual">
              <BeforeAfterSlider key={project.id} project={project} lang={lang} />
              <div className="nv-ed-work__caption">
                <h3>{project.title[lang]}</h3>
                <p>{project.summary[lang]}</p>
              </div>
              <div className="nv-ed-work__choices" role="group" aria-label={t("பணி வகையைத் தேர்ந்தெடுக்கவும்", "Choose a project category")}>
                {projects.map(item => <button type="button" key={item.id} aria-pressed={item.id === project.id} onClick={() => setProjectId(item.id)}>{item.title[lang]}</button>)}
              </div>
            </div>
            <div className="nv-ed-work__copy">
              <p className="nv-ed-updates__eyebrow">{t("மாற்றத்தின் ஒரு பார்வை", "A closer look at change")}</p>
              <h3>{t("ஒரே இடம்.\nஇரண்டு தோற்றங்கள்.", "One place.\nTwo perspectives.")}</h3>
              <p>{t("நடுக்கோட்டை நகர்த்தி முன்பு, பின்பு தோற்றங்களை ஒப்பிடுங்கள்.", "Move the divider to compare the before and after views.")}</p>
              <ol className="nv-ed-work__stages">{workStages.map(stage => <li key={stage.title.en}><strong>{stage.title[lang]}</strong><span>{stage.description[lang]}</span></li>)}</ol>
              <button className="nv-ed-text-link" type="button" onClick={() => setDetail({ kind: "project", id: project.id })}>{t("பணி விவரங்கள்", "Project details")}</button>
            </div>
          </div>
        )}
      </div>
      <p className="nv-ed-updates__sample">{sample}</p>
      <Dialog open={detail !== null} onClose={() => setDetail(null)} title={detailTitle ?? ""}>
        <div className="nv-ed-updates__dialog">
          <p className="nv-ed-updates__sample">{sample}</p>
          <p>{detailBody}</p>
          {detail?.kind === "project" && <p>{t("இடம், தேதி, நிதி மற்றும் பணிநிலை பற்றிய உறுதிசெய்யப்பட்ட பதிவுகள் இன்னும் இல்லை.", "Verified location, date, budget and work-status records are not yet available.")}</p>}
        </div>
      </Dialog>
    </section>
  )
}
