"use client"

import { asset } from "@/lib/assets"
import { useEffect, useRef } from "react"
import { BeforeAfterSlider } from "./BeforeAfterSlider"
import type { Language } from "@/lib/content"
import { WelfareHelpFinder } from "./WelfareHelpFinder"
import { projects } from "@/lib/updatesData"

type WelfareMotionGalleryProps = {
  lang: Language
}

const clamp = (value: number) => Math.max(0, Math.min(1, value))
const smooth = (value: number) => {
  const p = clamp(value)
  return p * p * (3 - 2 * p)
}

export function WelfareMotionGallery({
  lang,
}: WelfareMotionGalleryProps) {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const comparison = useRef<HTMLDivElement>(null)
  const t = (ta: string, en: string) => (lang === "ta" ? ta : en)

  useEffect(() => {
    const section = root.current
    const scene = track.current
    const slider = comparison.current
    if (!section || !scene || !slider) return
    const preference = matchMedia("(prefers-reduced-motion: reduce)")
    const compact = matchMedia("(max-height: 650px)")
    const printing = matchMedia("print")
    let frame = 0
    let visible = true
    let enhanced = false

    function render() {
      frame = 0
      if (!section || !scene || !slider) return
      if (!enhanced) {
        slider.inert = false
        return
      }
      const bounds = scene.getBoundingClientRect()
      const progress = clamp(
        -bounds.top / Math.max(1, bounds.height - window.innerHeight),
      )
      const spread = smooth((progress + 0.12) / 0.48)
      const work = smooth((progress - 0.45) / 0.35)
      section.style.setProperty("--nv-welfare-spread", spread.toFixed(4))
      section.style.setProperty("--nv-welfare-work", work.toFixed(4))
      slider.inert = work < 0.98
      section.dataset.workVisible = String(work >= 0.98)
    }
    function requestRender() {
      if (visible && !frame) frame = requestAnimationFrame(render)
    }
    function configure() {
      enhanced = !preference.matches && !compact.matches && !printing.matches
      section!.dataset.motion = enhanced ? "active" : "static"
      slider!.inert = enhanced
      if (!enhanced) {
        section!.style.removeProperty("--nv-welfare-spread")
        section!.style.removeProperty("--nv-welfare-work")
      }
      render()
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) requestRender()
      },
      { rootMargin: "150px" },
    )
    const resize = new ResizeObserver(requestRender)
    observer.observe(scene)
    resize.observe(scene)
    preference.addEventListener("change", configure)
    compact.addEventListener("change", configure)
    printing.addEventListener("change", configure)
    window.addEventListener("scroll", requestRender, { passive: true })
    window.addEventListener("resize", requestRender, { passive: true })
    configure()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      preference.removeEventListener("change", configure)
      compact.removeEventListener("change", configure)
      printing.removeEventListener("change", configure)
      window.removeEventListener("scroll", requestRender)
      window.removeEventListener("resize", requestRender)
      slider.inert = false
      delete section.dataset.motion
    }
  }, [])

  return (
    <section
      className="nv-welfare-motion"
      id="welfare"
      ref={root}
      aria-labelledby="welfare-motion-title"
    >
      <div className="nv-welfare-motion__track" ref={track}>
        <div className="nv-welfare-motion__stage">
          <div className="nv-welfare-motion__glow" aria-hidden="true" />
          <div className="nv-welfare-motion__heading">
            <p className="nv-welfare-motion__eyebrow">
              {t("மக்கள் நலத் திட்டங்கள்", "WELFARE & EVERYDAY LIFE")}
            </p>
            <h2 id="welfare-motion-title">
              {t("மக்களுடன்.", "With our people.")}
              <br />
              <span>{t("ஒவ்வொரு நாளும்.", "Every single day.")}</span>
            </h2>
            <p className="nv-welfare-motion__intro">
              {t(
                "கேட்போம். இணைவோம். முன்னேறுவோம்.",
                "Listen. Connect. Move forward together.",
              )}
            </p>
          </div>
          <figure className="nv-welfare-motion__photo nv-welfare-motion__main-photo">
            <img
              src={asset("/assets/images/updates/public-conversation-v2.opt.webp")}
              alt={t(
                "குடியிருப்பாளர்களின் உரையாடல் — விளக்கப் படம்",
                "Residents in conversation — illustrative photograph",
              )}
              width={1536}
              height={1024}
              loading="lazy" decoding="async"
            />
            <figcaption>
              <span>{t("நேரில் பேசுவோம்.", "Let’s talk, in person.")}</span>
              <small>{t("விளக்கப் படம்", "Illustrative image")}</small>
            </figcaption>
          </figure>
          <figure
            className="nv-welfare-motion__photo nv-welfare-motion__women-photo"
            aria-hidden="true"
          >
            <div className="nv-welfare-motion__crop" />
            <figcaption>
              {t("நலனில் அக்கறை.", "Care for everyday life.")}
            </figcaption>
          </figure>
          <div
            className="nv-welfare-motion__comparison"
            aria-labelledby="welfare-motion-comparison-title"
            ref={comparison}
          >
            <div className="nv-welfare-motion__comparison-heading">
              <h3 id="welfare-motion-comparison-title">
                {t("மாற்றத்தைப் பாருங்கள்.", "See the difference.")}
              </h3>
              <span>{t("முன் / பின்", "BEFORE / AFTER")}</span>
            </div>
            <BeforeAfterSlider project={projects[0]} lang={lang} />
          </div>
          <p className="nv-welfare-motion__image-note">
            {t(
              "புகைப்படங்கள் வடிவமைப்பிற்கான விளக்கப் படங்கள்.",
              "Photographs are illustrative design images.",
            )}
          </p>
        </div>
      </div>

      <WelfareHelpFinder
        lang={lang}
      />
    </section>
  )
}
