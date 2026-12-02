"use client"

import { useEffect, useRef, useState } from "react"

type FlagRenderer = {
  play: () => void
  pause: () => void
  destroy: () => void
  setWind: (value: number) => void
  gust: () => void
}

type FlagModule = {
  createFlagRenderer: (
    canvas: HTMLCanvasElement,
    options: {
      desktopSrc: string
      mobileSrc: string
      fullBleed: boolean
      interactive: boolean
      reducedMotion: boolean
      onError: () => void
    },
  ) => Promise<FlagRenderer>
}

export function FooterFlag({ lang }: { lang: "ta" | "en" }) {
  const host = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const active = useRef<FlagRenderer | null>(null)
  const [rendered, setRendered] = useState(false)
  const base = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/`
  const image = `${base}assets/intro/footer-flag.opt.webp`

  useEffect(() => {
    const element = host.current
    const surface = canvas.current
    if (!element || !surface || typeof IntersectionObserver === "undefined") return

    const preference = matchMedia("(prefers-reduced-motion: reduce)")
    const inspectionReduced = new URLSearchParams(location.search).get("motion") === "reduce"
    const reduced = () => preference.matches || inspectionReduced
    let disposed = false
    let visible = false
    let initializing = false
    let failed = false
    let generation = 0
    let renderer: FlagRenderer | null = null

    function syncPlayback() {
      if (visible && !document.hidden && !reduced()) renderer?.play()
      else renderer?.pause()
    }

    async function prepare() {
      if (disposed || renderer || initializing || failed || !visible) return
      initializing = true
      const token = ++generation
      try {
        const module = (await import(
          /* webpackIgnore: true */ `${base}intro/renderers/flag.js`
        )) as FlagModule
        if (disposed || token !== generation) return
        const result = await module.createFlagRenderer(surface!, {
          desktopSrc: image,
          mobileSrc: image,
          fullBleed: false,
          interactive: true,
          reducedMotion: reduced(),
          onError: () => {
            if (disposed || token !== generation) return
            failed = true
            setRendered(false)
            renderer?.pause()
          },
        })
        if (disposed || token !== generation || failed) {
          result.destroy()
          return
        }
        renderer = result
        active.current = result
        result.setWind(0.48)
        setRendered(true)
        syncPlayback()
      } catch {
        if (!disposed && token === generation) {
          failed = true
          setRendered(false)
        }
      } finally {
        if (token === generation) initializing = false
      }
    }

    function restartForPreference() {
      generation++
      renderer?.destroy()
      renderer = null
      active.current = null
      initializing = false
      failed = false
      setRendered(false)
      void prepare()
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) void prepare()
        syncPlayback()
      },
      { threshold: 0.01 },
    )
    observer.observe(element)
    document.addEventListener("visibilitychange", syncPlayback)
    preference.addEventListener("change", restartForPreference)

    return () => {
      disposed = true
      generation++
      observer.disconnect()
      document.removeEventListener("visibilitychange", syncPlayback)
      preference.removeEventListener("change", restartForPreference)
      renderer?.destroy()
      active.current = null
    }
  }, [base, image])

  return (
    <div
      ref={host}
      className={`footer-flag${rendered ? " is-rendered" : ""}`}
      role="group"
      aria-label={lang === "ta" ? "கட்சிக் கொடி" : "Party flag"}
    >
      <span className="footer-flag__base" aria-hidden="true" />
      <span className="footer-flag__pole" aria-hidden="true" />
      <img
        className="footer-flag__still"
        src={image}
        alt=""
        aria-hidden="true"
        width={640}
        height={427}
        loading="lazy"
      />
      <canvas
        ref={canvas}
        className="footer-flag__canvas"
        tabIndex={0}
        role="button"
        aria-label={lang === "ta" ? "கொடியை அசைக்கவும்" : "Wave the flag"}
        onKeyDown={(event) => {
          if (event.key !== "Enter" && event.key !== " ") return
          event.preventDefault()
          active.current?.gust()
        }}
      />
    </div>
  )
}
