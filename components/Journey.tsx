"use client"

import {
  ArrowRight,
  ChevronDown,
  LocateFixed,
  Minus,
  Move,
  Plus,
} from "lucide-react"
import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react"
import { Dialog } from "@/components/ui/Dialog"
import { asset } from "@/lib/assets"
import { type Language, text } from "@/lib/content"

const zones = [
  { id: "north", name: text("வடக்குப் பகுதி", "Northern zone"), x: 74, y: 23 },
  { id: "central", name: text("மையப் பகுதி", "Central zone"), x: 52, y: 50 },
  { id: "south", name: text("தெற்குப் பகுதி", "Southern zone"), x: 28, y: 77 },
] as const
const categories = [
  {
    id: "updates",
    label: text("செய்திகள்", "Updates"),
    title: text("உங்கள் பகுதி. உங்கள் குரல்.", "Your neighbourhood, connected."),
    description: text(
      "உங்கள் பகுதியில் நடைபெறும் பணிகள் மற்றும் அலுவலகத் தகவல்களை அறியுங்கள்.",
      "A place to follow local work and updates from your constituency office.",
    ),
  },
  {
    id: "meetings",
    label: text("சந்திப்புகள்", "Meetings"),
    title: text("சந்திப்போம். பேசுவோம்.", "Meet. Listen. Connect."),
    description: text(
      "மக்கள் சந்திப்புகள் மற்றும் குறைதீர் முகாம்களின் உறுதிசெய்யப்பட்ட விவரங்கள் இங்கே பகிரப்படும்.",
      "Confirmed public meetings and grievance camp details will be shared here.",
    ),
  },
  {
    id: "followup",
    label: text("தொடர்நடவடிக்கை", "Follow-up"),
    title: text("உங்கள் கோரிக்கையின் பயணம்.", "Follow your concern’s journey."),
    description: text(
      "கோரிக்கையைப் பதிவு செய்யுங்கள். தனிப்பட்ட குறியீட்டுடன் அதன் முன்னேற்றத்தைப் பின்தொடருங்கள்.",
      "Report a local concern and follow its progress using your private access code.",
    ),
  },
] as const
type ZoneId = (typeof zones)[number]["id"]
type CategoryId = (typeof categories)[number]["id"]
type MapView = { zoom: number; x: number; y: number }
const initialView: MapView = { zoom: 1, x: 0, y: 0 }

export function Journey({ lang, children }: { lang: Language; children: ReactNode }) {
  const t = (ta: string, en: string) => (lang === "ta" ? ta : en)
  const [zoneId, setZoneId] = useState<ZoneId>("central")
  const [categoryId, setCategoryId] = useState<CategoryId>("updates")
  const [view, setView] = useState<MapView>(initialView)
  const [dragging, setDragging] = useState(false)
  const [detailOpen, setDetailOpen] = useState(false)
  const section = useRef<HTMLElement>(null)
  useEffect(() => {
    const element = section.current
    const preference = matchMedia("(prefers-reduced-motion: reduce)")
    if (!element || preference.matches || !("IntersectionObserver" in window)) return
    const items = [...element.querySelectorAll<HTMLElement>(".nv-explore-reveal")]
    const reveal = (item: HTMLElement) => {
      item.classList.remove("is-pending")
      item.classList.add("is-revealed")
      observer.unobserve(item)
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) reveal(entry.target as HTMLElement)
      })
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" })
    items.forEach(item => {
      item.classList.add("is-pending")
      observer.observe(item)
    })
    // Keyboard navigation and a changed motion preference always expose content.
    const exposeFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return
      const item = event.target.closest<HTMLElement>(".nv-explore-reveal")
      if (item) reveal(item)
    }
    const restore = () => {
      observer.disconnect()
      items.forEach(item => item.classList.remove("is-pending", "is-revealed"))
    }
    const motionChanged = () => { if (preference.matches) restore() }
    element.addEventListener("focusin", exposeFocused)
    preference.addEventListener("change", motionChanged)
    return () => {
      restore()
      element.removeEventListener("focusin", exposeFocused)
      preference.removeEventListener("change", motionChanged)
    }
  }, [])
  const viewport = useRef<HTMLDivElement>(null)
  const drag = useRef<{
    id: number
    x: number
    y: number
    originX: number
    originY: number
  } | null>(null)
  const zone = zones.find((item) => item.id === zoneId) ?? zones[1]
  const category =
    categories.find((item) => item.id === categoryId) ?? categories[0]
  function limitView(next: MapView): MapView {
    const width = viewport.current?.clientWidth ?? 800
    const height = viewport.current?.clientHeight ?? 1000
    const maxX = (width * (next.zoom - 1)) / 2
    const maxY = (height * (next.zoom - 1)) / 2
    return {
      ...next,
      x: Math.max(-maxX, Math.min(maxX, next.x)),
      y: Math.max(-maxY, Math.min(maxY, next.y)),
    }
  }
  function changeZoom(delta: number) {
    setView((previous) =>
      limitView({
        ...previous,
        zoom:
          Math.round(Math.max(1, Math.min(1.6, previous.zoom + delta)) * 10) /
          10,
      }),
    )
  }
  function chooseZone(id: ZoneId) {
    setZoneId(id)
    const selected = zones.find((item) => item.id === id) ?? zones[1]
    setView((previous) =>
      limitView({
        ...previous,
        x:
          ((50 - selected.x) / 100) *
          (viewport.current?.clientWidth ?? 800) *
          (previous.zoom - 1),
        y:
          ((50 - selected.y) / 100) *
          (viewport.current?.clientHeight ?? 1000) *
          (previous.zoom - 1),
      }),
    )
  }
  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (
      view.zoom === 1 ||
      event.button !== 0 ||
      (event.target as HTMLElement).closest("button")
    )
      return
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      originX: view.x,
      originY: view.y,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
  }
  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const origin = drag.current
    if (!origin || origin.id !== event.pointerId) return
    setView((previous) =>
      limitView({
        ...previous,
        x: origin.originX + event.clientX - origin.x,
        y: origin.originY + event.clientY - origin.y,
      }),
    )
  }
  function endDrag() {
    drag.current = null
    setDragging(false)
  }
  function panWithKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || view.zoom === 1) return
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [40, 0],
      ArrowRight: [-40, 0],
      ArrowUp: [0, 40],
      ArrowDown: [0, -40],
    }
    if (event.key === "Home") {
      event.preventDefault()
      setView(initialView)
      return
    }
    const movement = moves[event.key]
    if (!movement) return
    event.preventDefault()
    setView((previous) =>
      limitView({
        ...previous,
        x: previous.x + movement[0],
        y: previous.y + movement[1],
      }),
    )
  }
  const cssView = {
    "--map-zoom": view.zoom,
    "--map-pan-x": `${view.x}px`,
    "--map-pan-y": `${view.y}px`,
  } as CSSProperties

  return (
    <div className="nv-motion-root" data-motion="static">
      {children}
      <section className="nv-explore" ref={section} aria-labelledby="explore-heading">
        <span id="explore" className="nv-explore-anchor" tabIndex={-1} />
        <div className="nv-explore-layout">
          <div className="nv-explore-heading nv-explore-reveal">
            <p className="nv-explore-eyebrow">{t("நம்ம விருகம்பாக்கம்", "NAMMA VIRUGAMBAKKAM")}</p>
            <h2 id="explore-heading">
              {t("ஒவ்வொரு தெருவும்.", "Every street.")}
              <span>{t("ஒரு புதிய உறவு.", "A shared connection.")}</span>
            </h2>
            <p className="nv-explore-intro">{t(
              "உங்கள் பகுதியைத் தேர்ந்தெடுங்கள். நம் தொகுதியுடன் இணைந்திருங்கள்.",
              "Choose your area. Stay connected with your constituency.",
            )}</p>
          </div>
          <div className="nv-explore-panorama nv-explore-reveal" aria-hidden="true">
            <img src={asset("/assets/images/virugambakkam-streetscape-v2.opt.webp")} width={1400} height={470} loading="lazy" decoding="async" alt="" />
          </div>
          <label className="nv-explore-select nv-explore-reveal" htmlFor="explore-area">
            <span>{t("உங்கள் பகுதி", "Your area")}</span>
            <select id="explore-area" value={zoneId} onChange={event => chooseZone(event.target.value as ZoneId)}>
              {zones.map(item => <option key={item.id} value={item.id}>{item.name[lang]}</option>)}
            </select>
            <ChevronDown size={20} aria-hidden="true" />
          </label>
          <figure className="nv-explore-map nv-explore-reveal">
            <div
              className={`nv-explore-viewport${dragging ? " is-dragging" : ""}${view.zoom > 1 ? " is-zoomed" : ""}`}
              ref={viewport}
              role="group"
              aria-label={t(
                "தொகுதி மாதிரி வரைபடம். பெரிதாக்கிய பின் அம்புக்குறி விசைகளால் நகர்த்தலாம்; Home விசையால் மீட்டமைக்கலாம்.",
                "Illustrative constituency map. After zooming, use arrow keys to pan and Home to reset.",
              )}
              tabIndex={view.zoom > 1 ? 0 : -1}
              onKeyDown={panWithKeyboard}
              onPointerDown={startDrag}
              onPointerMove={moveDrag}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onLostPointerCapture={endDrag}
              style={cssView}
            >
              <div className="nv-explore-map-surface">
                <img src={asset("/assets/images/virugambakkam-map-v2.opt.webp")} alt="" width={1126} height={1408} loading="lazy" decoding="async" draggable={false} />
                {zones.map(item => (
                  <button
                    className={`nv-explore-pin${zoneId === item.id ? " is-selected" : ""}`}
                    key={item.id} type="button"
                    aria-label={`${item.name[lang]} — ${t("பகுதியைத் தேர்ந்தெடுங்கள்", "select map area")}`}
                    aria-pressed={zoneId === item.id}
                    onClick={() => chooseZone(item.id)}
                    style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  >
                    <span className="nv-explore-pin-halo" />
                    <span className="nv-explore-pin-drop"><span /></span>
                    <span className="sr-only">{item.name[lang]}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="nv-explore-tools" aria-label={t("வரைபடக் கட்டுப்பாடுகள்", "Map controls")}>
              <button type="button" aria-label={t("வரைபடத்தைப் பெரிதாக்கு", "Zoom in on map")} disabled={view.zoom >= 1.6} onClick={() => changeZoom(0.2)}><Plus size={21} /></button>
              <button type="button" aria-label={t("வரைபடத்தைச் சிறிதாக்கு", "Zoom out of map")} disabled={view.zoom <= 1} onClick={() => changeZoom(-0.2)}><Minus size={21} /></button>
              {view.zoom > 1 && <button type="button" aria-label={t("முழு வரைபடத்தைக் காண்க", "Reset map view")} onClick={() => setView(initialView)}><LocateFixed size={20} /></button>}
            </div>
            <figcaption>{t("மாதிரி வரைபடம் · எல்லைகள் மற்றும் இடங்கள் உறுதிசெய்யப்படும்.", "Illustrative map · boundaries and locations to be verified.")}</figcaption>
            {view.zoom > 1 && <p className="nv-explore-pan-hint"><Move size={14} />{t("இழுத்து நகர்த்துங்கள்", "Drag to explore")}</p>}
          </figure>
          <fieldset className="nv-explore-categories nv-explore-reveal">
            <legend className="sr-only">{t("வரைபடத் தகவல் வகை", "Map information category")}</legend>
            {categories.map(item => (
              <button type="button" key={item.id} aria-pressed={categoryId === item.id} aria-controls="explore-details" onClick={() => setCategoryId(item.id)}>{item.label[lang]}</button>
            ))}
          </fieldset>
          <article id="explore-details" className="nv-explore-details nv-explore-reveal" aria-labelledby="area-story-heading" aria-live="polite" aria-atomic="true">
            <div key={`${zoneId}-${categoryId}`} className="nv-explore-details-content">
              <p className="nv-explore-zone">{zone.name[lang]}</p>
              <h3 id="area-story-heading">{category.title[lang]}</h3>
              <p className="nv-explore-description">{category.description[lang]}</p>
              <button type="button" className="nv-explore-area-link" onClick={() => setDetailOpen(true)}>{t("பகுதி விவரங்கள்", "Area details")}</button>
            </div>
          </article>
        </div>
      </section>
      <Dialog open={detailOpen} onClose={() => setDetailOpen(false)} title={zone.name[lang]}>
          <p className="nv-body">
            {t(
              "நம் பகுதியுடன் இணைந்திருங்கள்",
              "Stay connected with your neighbourhood",
            )}
          </p>
          <p className="nv-area-dialog-category">
            {category.label[lang]}
          </p>
          <p className="nv-body">{category.description[lang]}</p>
          <p className="nv-notice">
            {t(
              "இந்தப் பகுதிகள் வரைபட வடிவமைப்பிற்கான மாதிரிகள். உறுதிசெய்யப்பட்ட பகுதி வாரியான தகவல்கள் அலுவலக உறுதிப்படுத்தலுக்குப் பிறகு சேர்க்கப்படும்.",
              "These map zones illustrate the experience. Verified area-specific information will be added after confirmation with the office.",
            )}
          </p>
          <div className="nv-area-dialog-actions">
            <a
              className="nv-button"
              href={categoryId === "followup" ? "#voice" : "#updates"}
              onClick={() => setDetailOpen(false)}
            >
              {categoryId === "followup"
                ? t("புகார் அளிக்கவும்", "Report an issue")
                : t("தொகுதிச் செய்திகளைக் காண்க", "View constituency updates")}
              <ArrowRight size={18} />
            </a>
            <button
              type="button"
              className="nv-link"
              onClick={() => {
                setDetailOpen(false)
                document.querySelector<HTMLDialogElement>("#service-preview")?.showModal()
              }}
            >
              {t("புகாரைப் பின்தொடருங்கள்", "Track a complaint")}
              <ArrowRight size={17} />
            </button>
          </div>
      </Dialog>
    </div>
  )
}
