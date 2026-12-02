"use client"

import { ArrowRight, FileText, Search } from "lucide-react"
import { useId } from "react"
import type { Language } from "@/lib/content"
import {
  filterNotices,
  noticeCategories,
  type NoticeCategory,
} from "@/lib/updatesData"

type Props = {
  lang: Language
  query: string
  onQueryChange: (value: string) => void
  category: NoticeCategory
  onCategoryChange: (value: NoticeCategory) => void
  onRead: (id: string) => void
}

export function AnnouncementsPanel({
  lang,
  query,
  onQueryChange,
  category,
  onCategoryChange,
  onRead,
}: Props) {
  const instanceId = useId()
  const searchId = `${instanceId}-search`
  const resultsId = `${instanceId}-results`
  const filtered = filterNotices(query, category)
  const hasFeatured = filtered.some((notice) => notice.id === "office-hours")
  const t = (ta: string, en: string) => (lang === "ta" ? ta : en)

  return (
    <div className="nv-u-announcements">
      <div className="nv-ann-heading">
        <div>
          <h3>
            {lang === "ta" ? (
              <>
                தெரிந்து
                <wbr />
                கொள்ளுங்கள்.
              </>
            ) : (
              "Stay informed."
            )}
            <br />
            <em>{t("இணைந்திருங்கள்.", "Stay connected.")}</em>
          </h3>
          <span className="nv-ann-yellow-rule" aria-hidden="true" />
        </div>
        <p>
          {t(
            "அலுவலகத் தகவல்கள், நலத்திட்ட வழிகாட்டுதல்கள், பொதுச் செய்திகள்.",
            "Office information, welfare guidance and neighbourhood notices.",
          )}
        </p>
      </div>

      <div className="nv-ann-toolbar">
        <div
          className="nv-ann-categories"
          role="group"
          aria-label={t("அறிவிப்பு வகைகள்", "Announcement categories")}
        >
          {noticeCategories.map((item) => (
            <button
              type="button"
              key={item.id}
              aria-pressed={category === item.id}
              aria-controls={resultsId}
              onClick={() => onCategoryChange(item.id)}
            >
              {item.title[lang]}
            </button>
          ))}
        </div>
        <div className="nv-ann-search">
          <Search aria-hidden="true" />
          <label className="sr-only" htmlFor={searchId}>
            {t("அறிவிப்புகளைத் தேடுங்கள்", "Search announcements")}
          </label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={t("அறிவிப்புகளைத் தேடுங்கள்", "Search announcements")}
            aria-controls={resultsId}
          />
        </div>
      </div>

      <p className="sr-only" role="status">
        {t(
          `${filtered.length} மாதிரி அறிவிப்புகள்`,
          `${filtered.length} illustrative notices`,
        )}
      </p>
      <div id={resultsId}>
        {filtered.length ? (
          <div
            className={`nv-ann-board${hasFeatured ? " has-featured" : ""}${filtered.length === 1 ? " is-single" : ""}`}
          >
            {filtered.map((notice) => {
              const featured = notice.id === "office-hours"
              const headingId = `${instanceId}-${notice.id}`
              const categoryTitle = noticeCategories.find(
                (item) => item.id === notice.category,
              )?.title[lang]
              return (
                <article
                  key={notice.id}
                  className={`nv-ann-notice${featured ? " is-featured" : ""}`}
                  aria-labelledby={headingId}
                >
                  <div className="nv-ann-notice-top">
                    <span className="nv-ann-category">
                      <FileText aria-hidden="true" />
                      <span>{categoryTitle}</span>
                    </span>
                    {featured && (
                      <span className="nv-ann-sample-badge">
                        {t("மாதிரி அறிவிப்பு", "Illustrative notice")}
                      </span>
                    )}
                  </div>
                  <h4 id={headingId}>{notice.title[lang]}</h4>
                  <p>{notice.summary[lang]}</p>
                  <button
                    type="button"
                    className="nv-ann-read"
                    aria-label={`${t("அறிவிப்பைப் படிக்க", "Read notice")} — ${notice.title[lang]}`}
                    onClick={() => onRead(notice.id)}
                  >
                    {featured
                      ? t("முழு அறிவிப்பைப் படிக்க", "Read full notice")
                      : t("அறிவிப்பைப் படிக்க", "Read notice")}
                    <ArrowRight aria-hidden="true" />
                  </button>
                  {featured && (
                    <p className="nv-ann-confirmation">
                      {t(
                        "அலுவலக உறுதிப்பாடு நிலுவையில்",
                        "Awaiting office confirmation",
                      )}
                    </p>
                  )}
                </article>
              )
            })}
          </div>
        ) : (
          <div className="nv-ann-empty">
            <Search aria-hidden="true" />
            <h4>{t("அறிவிப்புகள் எதுவும் இல்லை", "No notices found")}</h4>
            <p>
              {t(
                "வேறு சொல்லைத் தேடுங்கள் அல்லது வடிகட்டிகளை நீக்குங்கள்.",
                "Try another search or clear the filters.",
              )}
            </p>
            <button
              type="button"
              className="nv-ann-read"
              onClick={() => {
                onQueryChange("")
                onCategoryChange("all")
              }}
            >
              {t("வடிகட்டிகளை நீக்க", "Clear filters")}
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <p className="nv-ann-footer">
        {t(
          "மாதிரி உள்ளடக்கம் · அலுவலக உறுதிப்பாடு நிலுவையில்",
          "Illustrative content · office confirmation pending",
        )}
      </p>
    </div>
  )
}
