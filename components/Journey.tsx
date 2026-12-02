"use client"

import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  LocateFixed,
  MapPin,
  Minus,
  Move,
  Newspaper,
  Plus,
  Route,
} from "lucide-react"
import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useId,
  useRef,
  useState,
} from "react"
import { Dialog } from "@/components/ui/Dialog"
import { asset } from "@/lib/assets"
import { type Language, text } from "@/lib/content"
import { useMotionJourney } from "@/hooks/useMotionJourney"

const zones = [
  { id: "north", name: text("வடக்குப் பகுதி", "Northern zone"), x: 74, y: 23 },
  { id: "central", name: text("மையப் பகுதி", "Central zone"), x: 52, y: 50 },
  { id: "south", name: text("தெற்குப் பகுதி", "Southern zone"), x: 28, y: 77 },
] as const
const categories = [
  {
    id: "updates",
    icon: Newspaper,
    label: text("தொகுதிச் செய்திகள்", "Local updates"),
    title: text("உங்கள் பகுதி. உங்கள் குரல்.", "Your neighbourhood, connected."),
    description: text(
      "உங்கள் பகுதியில் நடைபெறும் பணிகள் மற்றும் அலுவலகத் தகவல்களை அறியுங்கள்.",
      "A place to follow local work and updates from your constituency office.",
    ),
  },
  {
    id: "meetings",
    icon: CalendarDays,
    label: text("மக்கள் சந்திப்புகள்", "Public meetings"),
    title: text("சந்திப்போம். பேசுவோம்.", "Meet. Listen. Connect."),
    description: text(
      "மக்கள் சந்திப்புகள் மற்றும் குறைதீர் முகாம்களின் உறுதிசெய்யப்பட்ட விவரங்கள் இங்கே பகிரப்படும்.",
      "Confirmed public meetings and grievance camp details will be shared here.",
    ),
  },
  {
    id: "followup",
    icon: Route,
    label: text("அலுவலகத் தொடர்நடவடிக்கை", "Office follow-up"),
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
  const motion = useMotionJourney(view, zoneId)
  const routeId = `nv-route-${useId().replace(/:/g, "")}`
  const maskId = `${routeId}-mask`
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
    <div className="nv-motion-root" ref={motion.root} data-motion="static">
      {children}
      <section
        className="nv-motion-map-track"
        ref={motion.map}
        aria-labelledby="explore-heading"
      >
        <span id="explore" className="nv-motion-map-anchor" tabIndex={-1} />
        <div className="nv-motion-map-sticky">
          <div className="nv-motion-map-street" aria-hidden="true" />
          <div className="nv-motion-map-paper" aria-hidden="true" />
          <div className="nv-motion-map-echo" aria-hidden="true">
            {t("விருகம்பாக்கம்", "VIRUGAMBAKKAM")}
          </div>
          <svg
            ref={motion.route}
            className="nv-motion-journey-route"
            aria-hidden="true"
            focusable="false"
            fill="none"
          >
            <defs>
              <path ref={motion.routePath} id={routeId} d="" pathLength="1" />
              <mask
                id={maskId}
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="100%"
                height="100%"
              >
                <rect x="0" y="0" width="100%" height="100%" fill="white" />
                <g ref={motion.occluders} fill="black" />
              </mask>
            </defs>
            <g mask={`url(#${maskId})`}>
              <use href={`#${routeId}`} className="nv-motion-route-ground" />
              <use href={`#${routeId}`} className="nv-motion-route-ink" />
            </g>
            <circle className="nv-motion-route-tip" r="5" />
          </svg>
          <div className="nv-motion-explore-controls">
            <p className="nv-motion-overline">
              {t("நம்ம விருகம்பாக்கம்", "NAMMA VIRUGAMBAKKAM")}
            </p>
            <h2 id="explore-heading">
              {t("ஒவ்வொரு தெருவும்.", "Every street.")}
              <br />
              <span>{t("ஒரு புதிய உறவு.", "A shared connection.")}</span>
            </h2>
            <span className="nv-motion-yellow-rule" />
            <p className="nv-motion-explore-intro">
              {t(
                "வரைபடத்தில் ஒரு பகுதியைத் தேர்ந்தெடுங்கள். நம் தொகுதியுடன் இணைந்திருங்கள்.",
                "Choose a place on the map. Stay connected with your constituency.",
              )}
            </p>
            <label className="nv-motion-area-select" htmlFor="explore-area">
              <span>{t("பகுதியைத் தேர்ந்தெடுங்கள்", "Choose your area")}</span>
              <select
                id="explore-area"
                aria-label={t("பகுதியைத் தேர்ந்தெடுங்கள்", "Choose your area")}
                value={zoneId}
                onChange={(event) => chooseZone(event.target.value as ZoneId)}
              >
                {zones.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name[lang]}
                  </option>
                ))}
              </select>
              <ChevronDown size={17} />
            </label>
            <fieldset className="nv-motion-map-categories">
              <legend className="nv-motion-visually-hidden">
                {t("வரைபடத் தகவல் வகை", "Map information category")}
              </legend>
              {categories.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  aria-pressed={categoryId === item.id}
                  onClick={() => setCategoryId(item.id)}
                >
                  <item.icon size={20} />
                  <span>{item.label[lang]}</span>
                  <ArrowRight className="nv-motion-category-arrow" size={17} />
                </button>
              ))}
            </fieldset>
          </div>
          <div className="nv-motion-map-composition">
            <div
              className={`nv-motion-map-viewport${dragging ? " is-dragging" : ""}${view.zoom > 1 ? " is-zoomed" : ""}`}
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
              <div className="nv-motion-map-depth">
                <div className="nv-motion-map-surface">
                  <img
                    className="nv-motion-map-artwork"
                    src={asset("/assets/images/virugambakkam-map-v2.opt.webp")}
                    alt=""
                    width={1126}
                    height={1408}
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                    draggable={false}
                  />
                  {zones.map((item, index) => (
                    <button
                      className={`nv-motion-map-pin${zoneId === item.id ? " is-selected" : ""}`}
                      key={item.id}
                      type="button"
                      aria-label={`${item.name[lang]} — ${t("பகுதியைத் தேர்ந்தெடுங்கள்", "select map area")}`}
                      aria-pressed={zoneId === item.id}
                      onClick={() => chooseZone(item.id)}
                      style={{ left: `${item.x}%`, top: `${item.y}%` }}
                    >
                      <span className="nv-motion-pin-halo" />
                      <span className="nv-motion-pin-drop">
                        <span>{index + 1}</span>
                      </span>
                      <span className="nv-motion-pin-label">
                        {item.name[lang]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="nv-motion-map-tools">
              <div
                className="nv-motion-compass"
                aria-label={t("வடக்கு", "North")}
              >
                <span>N</span>
                <span className="nv-motion-compass-arrow" />
                <span>S</span>
              </div>
              <div className="nv-motion-zoom-controls">
                <button
                  type="button"
                  aria-label={t("வரைபடத்தைப் பெரிதாக்கு", "Zoom in on map")}
                  disabled={view.zoom >= 1.6}
                  onClick={() => changeZoom(0.2)}
                >
                  <Plus size={21} />
                </button>
                <button
                  type="button"
                  aria-label={t("வரைபடத்தைச் சிறிதாக்கு", "Zoom out of map")}
                  disabled={view.zoom <= 1}
                  onClick={() => changeZoom(-0.2)}
                >
                  <Minus size={21} />
                </button>
                <button
                  type="button"
                  aria-label={t("முழு வரைபடத்தைக் காண்க", "Reset map view")}
                  disabled={view.zoom === 1 && view.x === 0 && view.y === 0}
                  onClick={() => setView(initialView)}
                >
                  <LocateFixed size={20} />
                </button>
              </div>
              <span className="nv-motion-zoom-level" aria-live="polite">
                {Math.round(view.zoom * 100)}%
              </span>
            </div>
            <p className="nv-motion-pan-hint" aria-live="polite">
              {view.zoom > 1 ? (
                <>
                  <Move size={14} />
                  {t("இழுத்து நகர்த்துங்கள்", "Drag to explore")}
                </>
              ) : (
                <>
                  <MapPin size={14} />
                  {t("ஒரு குறியீட்டைத் தேர்ந்தெடுங்கள்", "Select a map marker")}
                </>
              )}
            </p>
          </div>
          <article
            className="nv-motion-area-story"
            aria-labelledby="area-story-heading"
          >
            <div className="nv-motion-area-story-image">
              <img
                src={asset("/assets/images/virugambakkam-streetscape-v2.opt.webp")}
                width={2164}
                height={726}
                loading="lazy"
                alt={t(
                  "விளக்கத்திற்கான உள்ளூர் தெருக்காட்சி",
                  "Illustrative neighbourhood streetscape",
                )}
              />
              <span>
                <MapPin size={13} />
                {zone.name[lang]}
              </span>
            </div>
            <div
              className="nv-motion-area-story-body"
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="nv-motion-area-category">
                {category.label[lang]}
              </span>
              <h3 id="area-story-heading">{category.title[lang]}</h3>
              <p>{category.description[lang]}</p>
              <button
                type="button"
                className="nv-motion-area-link"
                onClick={() => setDetailOpen(true)}
              >
                {t("பகுதியை அறியுங்கள்", "Explore area")}
                <ArrowRight size={19} />
              </button>
            </div>
          </article>
          <p className="nv-motion-map-disclaimer">
            {t(
              "மாதிரி வரைபடம் · எல்லைகள் மற்றும் இடங்கள் உறுதிசெய்யப்படும்.",
              "Illustrative map · boundaries and locations to be verified.",
            )}
          </p>
          <div className="nv-motion-map-caption" aria-hidden="true">
            <span>{t("ஒவ்வொரு தெருவும்.", "Every street.")}</span>
            <strong>{t("நம்ம உறவு.", "A shared connection.")}</strong>
          </div>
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
            <category.icon size={19} />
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
