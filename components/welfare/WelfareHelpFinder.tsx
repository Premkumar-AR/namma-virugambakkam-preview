"use client"

import { asset } from "@/lib/assets"
import { BriefcaseBusiness, CirclePlus, GraduationCap, UserRound } from "lucide-react"
import { type KeyboardEvent, useId, useRef, useState } from "react"
import { Dialog } from "@/components/ui/Dialog"
import { type Bilingual, type Language, text } from "@/lib/content"

const categories = [
  { id: "women", icon: UserRound, label: text("மகளிர் நலன்", "Women & families") },
  { id: "education", icon: GraduationCap, label: text("கல்வி & இளைஞர் நலன்", "Education & youth") },
  { id: "health", icon: CirclePlus, label: text("மருத்துவம் & சமூக நலன்", "Health & social welfare") },
  { id: "livelihood", icon: BriefcaseBusiness, label: text("வாழ்வாதார உதவிகள்", "Livelihood support") },
] as const

type Guidance = {
  title: Bilingual
  description: Bilingual
  eligibility: Bilingual
  documents: Bilingual
  next: Bilingual
}

const guidance: Record<string, Guidance> = {
  women: {
    title: text("உங்கள் நலனுக்கு அடுத்த படி.", "The next step for your wellbeing."),
    description: text(
      "மகளிர் மற்றும் குடும்பங்களுக்கான நலத்திட்டத் தகவல்களை அறிந்துகொள்ளுங்கள்.",
      "Explore welfare information for women and families.",
    ),
    eligibility: text(
      "தேர்ந்தெடுக்கும் திட்டத்தின் தகுதி விதிகளைச் சரிபார்க்கவும்.",
      "Check the eligibility rules for the scheme you choose.",
    ),
    documents: text(
      "தேவையான ஆவணங்கள் திட்டத்திற்கு ஏற்ப மாறும்.",
      "Required documents vary by scheme.",
    ),
    next: text(
      "அதிகாரப்பூர்வ விவரங்கள் உறுதிசெய்யப்பட்ட பின் விண்ணப்ப வழி வழங்கப்படும்.",
      "Application guidance will follow confirmation of official details.",
    ),
  },
  education: {
    title: text(
      "கல்விக்கும் கனவுகளுக்கும் அடுத்த படி.",
      "A next step for learning and ambition.",
    ),
    description: text(
      "உங்கள் படிப்பு அல்லது வேலைத் தேவைக்கேற்ற திட்டத் தகவல்களை அறிந்துகொள்ளுங்கள்.",
      "Explore information for your education and employment needs.",
    ),
    eligibility: text(
      "ஒவ்வொரு திட்டத்திற்கும் தகுதி விதிகள் மாறும்.",
      "Eligibility rules differ for each scheme.",
    ),
    documents: text(
      "அதிகாரப்பூர்வ ஆவணப் பட்டியலைச் சரிபார்க்கவும்.",
      "Check the official document list for your chosen scheme.",
    ),
    next: text(
      "உறுதிசெய்யப்பட்ட விவரங்களுடன் விண்ணப்ப வழிகாட்டுதல் வழங்கப்படும்.",
      "Application guidance will be provided with verified information.",
    ),
  },
  health: {
    title: text(
      "நலமான வாழ்வுக்கு அடுத்த படி.",
      "A next step towards everyday wellbeing.",
    ),
    description: text(
      "மருத்துவம் மற்றும் சமூக நல உதவிகள் குறித்த திட்டத் தகவல்களை அறிந்துகொள்ளுங்கள்.",
      "Explore scheme information on health and social welfare support.",
    ),
    eligibility: text(
      "மருத்துவம் மற்றும் சமூக நலத் திட்டங்களின் தகுதிகள் மாறும்.",
      "Health and social welfare schemes have different eligibility rules.",
    ),
    documents: text(
      "தேர்ந்தெடுக்கும் திட்டத்தின் அதிகாரப்பூர்வ ஆவணப் பட்டியலைப் பார்க்கவும்.",
      "Consult the official document list for the scheme you choose.",
    ),
    next: text(
      "அதிகாரப்பூர்வ அணுகும் வழி உறுதிசெய்யப்பட்ட பின் பகிரப்படும்.",
      "The official route to access support will be shared once confirmed.",
    ),
  },
  livelihood: {
    title: text(
      "உங்கள் முயற்சிக்கு அடுத்த படி.",
      "A next step for your enterprise.",
    ),
    description: text(
      "சுயதொழில், திறன் மேம்பாடு மற்றும் வாழ்வாதாரத் திட்டத் தகவல்களை அறிந்துகொள்ளுங்கள்.",
      "Explore information on self-employment, skills and livelihood support.",
    ),
    eligibility: text(
      "சுயதொழில் மற்றும் திறன் மேம்பாட்டுத் திட்டங்களின் விதிகளைச் சரிபார்க்கவும்.",
      "Check the rules for self-employment and skill development schemes.",
    ),
    documents: text(
      "தேவையான ஆவணங்களை அதிகாரப்பூர்வ திட்ட விவரங்களில் உறுதிசெய்யவும்.",
      "Confirm required documents in the official scheme information.",
    ),
    next: text(
      "உறுதிசெய்யப்பட்ட திட்ட விவரங்களுடன் அடுத்த படி வழங்கப்படும்.",
      "Next steps will be provided with verified scheme details.",
    ),
  },
}

const illustrationCrops = [
  { x: 20, y: 105, width: 445, height: 500 },
  { x: 465, y: 105, width: 575, height: 500 },
  { x: 1040, y: 105, width: 540, height: 500 },
  { x: 1580, y: 105, width: 592, height: 500 },
]

export function WelfareHelpFinder({ lang }: { lang: Language }) {
  const [selectedIndex, setSelectedIndex] = useState(1)
  const [detailOpen, setDetailOpen] = useState(false)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const instanceId = useId()
  const selected = categories[selectedIndex]
  const content = guidance[selected.id]
  const crop = illustrationCrops[selectedIndex]
  const t = (ta: string, en: string) => lang === "ta" ? ta : en
  const steps = [
    { label: t("தகுதி", "Eligibility"), description: content.eligibility[lang] },
    { label: t("ஆவணங்கள்", "Documents"), description: content.documents[lang] },
    { label: t("அடுத்த படி", "Next step"), description: content.next[lang] },
  ]
  function moveSelection(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % categories.length
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + categories.length - 1) % categories.length
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = categories.length - 1
    else return
    event.preventDefault()
    setSelectedIndex(next)
    tabs.current[next]?.focus()
  }
  return (
    <div className="ed-welfare-inner nv-shell" id="welfare-help-finder">
      <header className="ed-welfare-heading">
        <p className="ed-welfare-eyebrow">{t("நலத்திட்ட வழிகாட்டி", "WELFARE GUIDE")}</p>
        <h2 id="welfare-motion-title">{t("உங்களுக்கு என்ன உதவி தேவை?", "What support do you need?")}</h2>
        <span className="ed-service-rule" aria-hidden="true" />
      </header>
      <div className="ed-welfare-layout">
        <div className="ed-welfare-categories" role="tablist" aria-orientation="vertical" aria-label={t("உதவி வகையைத் தேர்ந்தெடுங்கள்", "Choose a type of support")}>
          {categories.map((item, index) => (
            <button type="button" role="tab" className="ed-welfare-category" key={item.id}
              id={`${instanceId}-${item.id}-tab`} aria-selected={selectedIndex === index}
              aria-controls={`${instanceId}-panel`} tabIndex={selectedIndex === index ? 0 : -1}
              ref={element => { tabs.current[index] = element }} onClick={() => setSelectedIndex(index)}
              onKeyDown={event => moveSelection(event, index)}>
              <item.icon size={30} strokeWidth={1.6} aria-hidden="true" />
              <span>{item.label[lang]}</span>
            </button>
          ))}
        </div>
        <div className="ed-welfare-panel" role="tabpanel" id={`${instanceId}-panel`} aria-labelledby={`${instanceId}-${selected.id}-tab`} tabIndex={0}>
          <div className="ed-welfare-guide" key={`${selected.id}-${lang}`}>
            <div className="ed-welfare-guide-heading">
              <h3>{content.title[lang]}</h3>
              {selected.id === "education" ? (
                <img className="ed-welfare-illustration ed-welfare-books" src={asset("/assets/images/welfare-education-books.opt.webp")} width={480} height={320} loading="lazy" decoding="async" alt="" />
              ) : (
              <svg className="ed-welfare-illustration" viewBox={`${crop.x} ${crop.y} ${crop.width} ${crop.height}`} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <defs><clipPath id={`${instanceId}-art`} clipPathUnits="userSpaceOnUse"><rect {...crop} /></clipPath></defs>
                <image href={asset("/assets/images/welfare-help-illustrations.opt.webp")} width={2172} height={724} preserveAspectRatio="none" clipPath={`url(#${instanceId}-art)`} />
              </svg>
              )}
            </div>
            <dl className="ed-welfare-steps">
              {steps.map(step => <div key={step.label}><dt>{step.label}</dt><dd>{step.description}</dd></div>)}
            </dl>
            <button type="button" className="ed-service-button" onClick={() => setDetailOpen(true)}>{t("வழிகாட்டுதலைக் காண்க", "View guidance")}</button>
          </div>
        </div>
      </div>
      <p className="ed-welfare-note">{t("திட்ட விவரங்கள் அதிகாரப்பூர்வ ஆதாரங்களுடன் உறுதிசெய்யப்படும்.", "Scheme details will be confirmed with official sources.")}</p>
      <Dialog open={detailOpen} onClose={() => setDetailOpen(false)} title={selected.label[lang]}>
        <h3 className="ed-welfare-dialog-title">{content.title[lang]}</h3>
        <p className="nv-body">{content.description[lang]}</p>
        <dl className="ed-welfare-dialog-steps">{steps.map(step => <div key={step.label}><dt>{step.label}</dt><dd>{step.description}</dd></div>)}</dl>
        <p className="nv-notice">{t("ஒவ்வொரு திட்டத்திற்கும் தகுதி மற்றும் ஆவணத் தேவைகள் மாறும். அதிகாரப்பூர்வ விவரங்கள் உறுதிசெய்யப்பட்ட பிறகு திட்ட வாரியான வழிகாட்டுதல் சேர்க்கப்படும்.", "Eligibility and document requirements vary by scheme. Scheme-specific guidance will be added after the official details are verified.")}</p>
      </Dialog>
    </div>
  )
}
