import { useEffect, useRef } from "react"

const clamp = (value: number) => Math.max(0, Math.min(1, value))
const phase = (value: number, start: number, end: number) =>
  clamp((value - start) / (end - start))
const ease = (value: number) => value * value * (3 - 2 * value)
const namespace = "http://www.w3.org/2000/svg"

/** One shared timeline owns the hero, street and map. Static markup is the fallback. */
export function useMotionJourney(
  camera: { x: number; y: number; zoom: number },
  selected: string,
) {
  const root = useRef<HTMLDivElement>(null)
  const map = useRef<HTMLElement>(null)
  const route = useRef<SVGSVGElement>(null)
  const routePath = useRef<SVGPathElement>(null)
  const occluders = useRef<SVGGElement>(null)
  const refresh = useRef<() => void>(() => {})

  useEffect(() => {
    const rootElement = root.current
    const heroElement = rootElement?.querySelector<HTMLElement>("#home")
    const mapElement = map.current
    if (!rootElement || !heroElement || !mapElement) return
    const element: HTMLDivElement = rootElement
    const heroTrack: HTMLElement = heroElement
    const mapTrack: HTMLElement = mapElement
    const preference = matchMedia("(prefers-reduced-motion: reduce)")
    const compact = matchMedia("(max-height: 650px)")
    let frame = 0,
      visible = true,
      interactingUntil = 0
    let mapProgress: number | null = null
    let previousFrame = 0
    let previousActive: boolean | null = null
    let snapProgress = true
    const find = <T extends Element = HTMLElement>(selector: string) =>
      element.querySelector<T>(selector)!
    const copy = find<HTMLElement>(".nv-motion-hero-copy")
    const controls = find<HTMLElement>(".nv-motion-explore-controls")
    const composition = find<HTMLElement>(".nv-motion-map-composition")
    const story = find<HTMLElement>(".nv-motion-area-story")
    const stage = find<HTMLElement>(".nv-motion-map-sticky")
    const mapDepth = find<HTMLElement>(".nv-motion-map-depth")
    const street = find<HTMLElement>(".nv-motion-map-street")
    const paper = find<HTMLElement>(".nv-motion-map-paper")
    const caption = find<HTMLElement>(".nv-motion-map-caption")
    const disclaimer = find<HTMLElement>(".nv-motion-map-disclaimer")
    const echo = find<HTMLElement>(".nv-motion-map-echo")
    const tip = find<SVGCircleElement>(".nv-motion-route-tip")

    function drawRoute(progress: number, active: boolean) {
      const svg = route.current,
        path = routePath.current,
        covers = occluders.current
      if (!svg || !path || !covers) return
      const bounds = stage.getBoundingClientRect()
      if (!bounds.width || !bounds.height) return
      const pins = [
        ...element.querySelectorAll<HTMLElement>(".nv-motion-map-pin"),
      ]
      if (pins.length !== 3) return
      const points = pins.map((pin) => {
        const rect = pin
          .querySelector<HTMLElement>(".nv-motion-pin-drop")!
          .getBoundingClientRect()
        return {
          x: rect.left + rect.width / 2 - bounds.left,
          y: rect.top + rect.height / 2 - bounds.top,
          radius: rect.width / 2 + 2,
        }
      })
      const [a, b, c] = points
      const w = bounds.width,
        h = bounds.height,
        mobile = innerWidth <= 800
      const lead = active ? ease(phase(progress, 0.15, 0.42)) : 1
      const side = w * 0.035
      const startX = mobile ? w * 0.55 + (side - w * 0.55) * lead : w * 0.55
      const startY = h * (mobile ? 0.08 : 0.24) * (1 - lead) - 20 * lead
      const controlX = w * 0.52 + (side - w * 0.52) * lead
      const d = mobile
        ? `M ${startX} ${startY} C ${controlX} ${h * 0.14},${side} ${h * 0.08},${side} ${h * 0.25} L ${side} ${h * 0.59} C ${side} ${h * 0.68},${a.x} ${a.y - 70},${a.x} ${a.y} S ${b.x + 30} ${b.y - 50},${b.x} ${b.y} S ${c.x + 30} ${c.y - 30},${c.x} ${c.y}`
        : `M ${startX} ${startY} C ${w * 0.44} ${h * 0.35},${w * 0.46} ${h * 0.5},${w * 0.56} ${h * 0.45} C ${w * 0.64} ${h * 0.41},${a.x - 80} ${a.y - 80},${a.x} ${a.y} S ${b.x + 50} ${b.y - 60},${b.x} ${b.y} S ${c.x + 70} ${c.y - 50},${c.x} ${c.y}`
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`)
      path.setAttribute("d", d)
      const draw = active ? ease(phase(progress, 0.12, 0.84)) : 1
      element.style.setProperty("--nv-motion-route-progress", String(draw))
      svg.style.opacity = active ? String(phase(progress, 0.1, 0.17)) : "1"
      while (covers.children.length < 3)
        covers.append(document.createElementNS(namespace, "circle"))
      points.forEach((point, index) => {
        const reveal = active
          ? phase(progress, 0.61 + index * 0.065, 0.69 + index * 0.065)
          : 1
        pins[index].style.opacity = String(reveal)
        const cover = covers.children[index]
        cover.setAttribute("cx", String(point.x))
        cover.setAttribute("cy", String(point.y))
        cover.setAttribute("r", String(reveal > 0.05 ? point.radius : 0))
      })
      const head = path.getPointAtLength(path.getTotalLength() * draw)
      tip.setAttribute("cx", String(head.x))
      tip.setAttribute("cy", String(head.y))
      tip.style.opacity = active && progress > 0.12 && draw < 0.995 ? "1" : "0"
    }
    function render(time = performance.now()) {
      frame = 0
      const active = !preference.matches && !compact.matches
      element.dataset.motion = active ? "active" : "static"
      const vh = innerHeight
      const heroRect = heroTrack.getBoundingClientRect(),
        mapRect = mapTrack.getBoundingClientRect()
      const hp = active
        ? clamp(-heroRect.top / Math.max(1, heroRect.height - vh))
        : 0
      const rawMapProgress = active
        ? clamp(-mapRect.top / Math.max(1, mapRect.height - vh))
        : 1
      // Sticky layout still follows native scrolling. Only the incoming map
      // reveal eases between wheel updates, so the shared street cannot lag
      // behind its physical handoff. Initial/deep-linked/static views settle now.
      const delta = previousFrame ? Math.min(time - previousFrame, 50) : 16
      previousFrame = time
      if (
        snapProgress ||
        previousActive !== active ||
        mapProgress === null ||
        !active ||
        rawMapProgress <= 0.12 ||
        Math.abs(rawMapProgress - mapProgress) > 0.5
      ) {
        mapProgress = rawMapProgress
      } else {
        mapProgress += (rawMapProgress - mapProgress) * (1 - Math.exp(-delta / 145))
      }
      snapProgress = false
      previousActive = active
      const mp = mapProgress
      const copyOut = ease(phase(hp, 0.08, 0.55))
      element.style.setProperty("--hero-progress", String(hp))
      element.style.setProperty("--hero-copy-out", String(copyOut))
      element.style.setProperty(
        "--hero-portrait-out",
        String(ease(phase(hp, 0.2, 0.55))),
      )
      element.style.setProperty(
        "--hero-street-growth",
        String(ease(phase(hp, 0.18, 0.64))),
      )
      element.style.setProperty(
        "--hero-street-copy",
        String(ease(phase(hp, 0.56, 0.72))),
      )
      copy.inert = active && copyOut > 0.96
      // The next full-screen street appears only when its sticky stage reaches the top.
      // This avoids two copies of the street moving through the viewport together.
      mapTrack.style.visibility =
        !active || mapRect.top <= 1 ? "visible" : "hidden"
      const arrival = active ? ease(phase(mp, 0.12, 0.62)) : 1
      const cp = active ? ease(phase(mp, 0.42, 0.67)) : 1
      const detail = active ? ease(phase(mp, 0.76, 0.89)) : 1
      street.style.opacity = active ? String(1 - phase(mp, 0.2, 0.55)) : "0"
      street.style.transform = `scale(${1 + (active ? phase(mp, 0, 0.5) * 0.24 : 0)})`
      paper.style.clipPath = `circle(${arrival * 150}% at ${innerWidth <= 800 ? "70% 62%" : "65% 64%"})`
      mapDepth.style.setProperty("--nv-motion-map-arrival", String(arrival))
      composition.style.opacity = active ? String(phase(mp, 0.22, 0.42)) : "1"
      controls.style.opacity = String(cp)
      echo.style.opacity = String(cp)
      controls.style.transform = `translateY(${(1 - cp) * 45}px)`
      controls.inert = active && cp < 0.98
      composition.inert = active && mp < 0.85
      story.style.opacity = String(detail)
      story.style.transform = `translateY(${(1 - detail) * 35}px)`
      story.inert = active && detail < 0.98
      disclaimer.style.opacity = String(detail)
      caption.style.opacity = active
        ? String(1 - ease(phase(mp, 0.16, 0.38)))
        : "0"
      caption.style.transform = `translate(-50%, ${-20 - ease(phase(mp, 0.16, 0.38)) * 25}px)`
      drawRoute(mp, active)
      if (
        visible &&
        (performance.now() < interactingUntil || Math.abs(rawMapProgress - mp) > 0.0005)
      )
        frame = requestAnimationFrame(render)
      else previousFrame = 0
    }
    function request() {
      if (!frame && visible) frame = requestAnimationFrame(render)
    }
    function interaction() {
      interactingUntil = performance.now() + 450
      request()
    }
    let firstHashSync = true
    function syncHash() {
      snapProgress = true
      if (location.hash === "#explore" || firstHashSync) {
        const target = document.getElementById(location.hash.slice(1))
        if (target)
          window.scrollTo({
            top: scrollY + target.getBoundingClientRect().top,
            behavior: "instant",
          })
      }
      firstHashSync = false
      interaction()
    }
    function geometryChanged() {
      snapProgress = true
      interaction()
    }
    refresh.current = interaction
    render()
    const initial = requestAnimationFrame(syncHash)
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) request()
        else {
          cancelAnimationFrame(frame)
          frame = 0
        }
      },
      { rootMargin: "150px" },
    )
    observer.observe(element)
    const resize = new ResizeObserver(geometryChanged)
    resize.observe(element)
    addEventListener("scroll", request, { passive: true })
    addEventListener("resize", geometryChanged, { passive: true })
    addEventListener("hashchange", syncHash)
    preference.addEventListener("change", geometryChanged)
    compact.addEventListener("change", geometryChanged)
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(initial)
      observer.disconnect()
      resize.disconnect()
      removeEventListener("scroll", request)
      removeEventListener("resize", geometryChanged)
      removeEventListener("hashchange", syncHash)
      preference.removeEventListener("change", geometryChanged)
      compact.removeEventListener("change", geometryChanged)
      copy.inert = false
      controls.inert = false
      composition.inert = false
      story.inert = false
      refresh.current = () => {}
    }
  }, [])
  useEffect(() => {
    refresh.current()
  }, [camera.x, camera.y, camera.zoom, selected])
  return { root, map, route, routePath, occluders }
}
