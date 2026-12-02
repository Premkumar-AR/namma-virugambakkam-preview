"use client"

import { Search } from "lucide-react"
import { useId } from "react"
import type { Language } from "@/lib/content"
import { filterNotices, noticeCategories, type NoticeCategory } from "@/lib/updatesData"

type Props = {
  lang: Language
  query: string
  onQueryChange: (value: string) => void
  category: NoticeCategory
  onCategoryChange: (value: NoticeCategory) => void
  onRead: (id: string) => void
}

export function AnnouncementsPanel({ lang, query, onQueryChange, category, onCategoryChange, onRead }: Props) {
  const instanceId = useId()
  const resultsId = `${instanceId}-results`
  const searchId = `${instanceId}-search`
  const filtered = filterNotices(query, category)
  const t = (ta: string, en: string) => lang === "ta" ? ta : en
  return (
    <div className="nv-ed-notices">
      <div className="nv-ed-notices__intro">
        <h3>{t("தெரிந்துகொள்ளுங்கள்.\nஇணைந்திருங்கள்.", "Stay informed.\nStay connected.")}</h3>
        <p>{t("அலுவலகத் தகவல்கள், நலத்திட்ட வழிகாட்டுதல்கள், பொதுச் செய்திகள்.", "Office information, welfare guidance and neighbourhood notices.")}</p>
      </div>
      <div className="nv-ed-notices__toolbar">
        <div className="nv-ed-notices__filters" role="group" aria-label={t("அறிவிப்பு வகைகள்", "Announcement categories")}>
          {noticeCategories.map(item => <button type="button" key={item.id} aria-pressed={category === item.id} aria-controls={resultsId} onClick={() => onCategoryChange(item.id)}>{item.title[lang]}</button>)}
        </div>
        <div className="nv-ed-notices__search">
          <Search size={19} aria-hidden="true" />
          <label htmlFor={searchId} className="sr-only">{t("அறிவிப்புகளைத் தேடுங்கள்", "Search announcements")}</label>
          <input id={searchId} type="search" value={query} onChange={event => onQueryChange(event.target.value)} placeholder={t("அறிவிப்புகளைத் தேடுங்கள்", "Search announcements")} aria-controls={resultsId} />
        </div>
      </div>
      <p className="sr-only" role="status">{t(`${filtered.length} மாதிரி அறிவிப்புகள்`, `${filtered.length} illustrative notices`)}</p>
      <div className="nv-ed-notices__list" id={resultsId}>
        {filtered.length ? filtered.map(notice => (
          <article className="nv-ed-notice" key={notice.id}>
            <p className="nv-ed-notice__category">{noticeCategories.find(item => item.id === notice.category)?.title[lang]}</p>
            <div>
              <h4>{notice.title[lang]}</h4>
              <p>{notice.summary[lang]}</p>
            </div>
            <button className="nv-ed-text-link" type="button" aria-label={`${t("அறிவிப்பைப் படிக்க", "Read notice")} — ${notice.title[lang]}`} onClick={() => onRead(notice.id)}>{t("படிக்க", "Read notice")}</button>
          </article>
        )) : <div className="nv-ed-notices__empty"><h4>{t("அறிவிப்புகள் எதுவும் இல்லை", "No notices found")}</h4><p>{t("வேறு சொல்லைத் தேடுங்கள் அல்லது வடிகட்டிகளை நீக்குங்கள்.", "Try another search or clear the filters.")}</p><button className="nv-ed-text-link" type="button" onClick={() => { onQueryChange(""); onCategoryChange("all") }}>{t("வடிகட்டிகளை நீக்க", "Clear filters")}</button></div>}
      </div>
    </div>
  )
}
