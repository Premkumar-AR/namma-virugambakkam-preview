"use client"

import { asset } from "@/lib/assets"
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  FileText,
  Info,
  Route,
  Sparkles,
  UserRoundCheck,
} from "lucide-react"
import {
  type CSSProperties,
  type KeyboardEvent,
  useId,
  useRef,
  useState,
} from "react"
import { type Bilingual, type Language, text } from "@/lib/content"

type WelfareHelpFinderProps = {
  lang: Language
}

const welfare = [
  { id: "women", label: text("மகளிர் நலன்", "Women & families") },
  { id: "education", label: text("கல்வி & இளைஞர் நலன்", "Education & youth") },
  { id: "health", label: text("மருத்துவம் & சமூக நலன்", "Health & social welfare") },
  { id: "livelihood", label: text("வாழ்வாதார உதவிகள்", "Livelihood support") },
] as const

const openPreview = () => document.querySelector<HTMLDialogElement>("#service-preview")?.showModal()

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

const illustrationViews = [
  "20 105 445 500",
  "465 105 575 500",
  "1040 105 540 500",
  "1580 105 592 500",
]

const illustrationCrops = [
  { x: 20, y: 105, width: 445, height: 500 },
  { x: 465, y: 105, width: 575, height: 500 },
  { x: 1040, y: 105, width: 540, height: 500 },
  { x: 1580, y: 105, width: 592, height: 500 },
]

export function WelfareHelpFinder({
  lang,
}: WelfareHelpFinderProps) {
  const [selectedIndex, setSelectedIndex] = useState(1)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const instanceId = useId()
  const headingId = `${instanceId}-heading`
  const panelId = `${instanceId}-panel`
  const selected = welfare[selectedIndex]
  const content = guidance[selected.id]
  const t = (ta: string, en: string) => (lang === "ta" ? ta : en)

  function moveSelection(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let next = index
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = (index + 1) % welfare.length
        break
      case "ArrowLeft":
      case "ArrowUp":
        next = (index + welfare.length - 1) % welfare.length
        break
      case "Home":
        next = 0
        break
      case "End":
        next = welfare.length - 1
        break
      default:
        return
    }
    event.preventDefault()
    setSelectedIndex(next)
    tabs.current[next]?.focus()
  }

  const steps = [
    {
      icon: UserRoundCheck,
      title: t("யாருக்கான உதவி?", "Who is it for?"),
      description: content.eligibility[lang],
    },
    {
      icon: FileText,
      title: t("என்ன ஆவணங்கள் தேவை?", "Which documents are needed?"),
      description: content.documents[lang],
    },
    {
      icon: Route,
      title: t("அடுத்த படி என்ன?", "What is the next step?"),
      description: content.next[lang],
    },
  ]

  return (
    <section
      className="nv-help nv-shell"
      id="welfare-help-finder"
      aria-labelledby={headingId}
      data-active={selected.id}
      style={{ "--help-selected": selectedIndex } as CSSProperties}
    >
      <div className="nv-help__header">
        <div className="nv-help__heading">
          <p className="nv-help__eyebrow">
            {t("நலத்திட்ட வழிகாட்டி", "YOUR WELFARE GUIDE")}
          </p>
          <h3 className="nv-help__title" id={headingId}>
            {t("உங்களுக்கு என்ன", "What support")}
            <br />
            <span>{t("உதவி தேவை?", "do you need?")}</span>
          </h3>
          <p className="nv-help__intro">
            {t(
              "உங்கள் தேவையைத் தேர்ந்தெடுங்கள். அடுத்த படியை அறிந்துகொள்ளுங்கள்.",
              "Choose what you need. Find your next step.",
            )}
          </p>
        </div>
        <button className="nv-help__all" type="button" onClick={openPreview}>
          {t("அனைத்து திட்டங்களும்", "All welfare information")}
          <ArrowUpRight size={18} aria-hidden="true" />
        </button>
      </div>

      <div
        className="nv-help__choices"
        role="tablist"
        aria-label={t("உதவி வகையைத் தேர்ந்தெடுங்கள்", "Choose a type of support")}
      >
        {welfare.map((item, index) => (
          <button
            className="nv-help__choice"
            key={item.id}
            id={`${instanceId}-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={selectedIndex === index}
            aria-controls={panelId}
            tabIndex={selectedIndex === index ? 0 : -1}
            data-selected={selectedIndex === index}
            ref={(element) => {
              tabs.current[index] = element
            }}
            onClick={() => setSelectedIndex(index)}
            onKeyDown={(event) => moveSelection(event, index)}
          >
            <span className="nv-help__art" aria-hidden="true">
              <span className="nv-help__spotlight" />
              <svg
                className="nv-help__illustration"
                viewBox={illustrationViews[index]}
                preserveAspectRatio="xMidYMax meet"
                aria-hidden="true"
                overflow="hidden"
              >
                <defs>
                  <clipPath
                    id={`${instanceId}-art-${index}`}
                    clipPathUnits="userSpaceOnUse"
                  >
                    <rect {...illustrationCrops[index]} />
                  </clipPath>
                </defs>
                <image
                  href={asset("/assets/images/welfare-help-illustrations.opt.webp")}
                  width={2172}
                  height={724}
                  preserveAspectRatio="none"
                  clipPath={`url(#${instanceId}-art-${index})`}
                />
              </svg>
              <span className="nv-help__check">
                <Check size={22} strokeWidth={3} />
              </span>
            </span>
            <span className="nv-help__label">{item.label[lang]}</span>
          </button>
        ))}
      </div>

      <svg
        className="nv-help__connector"
        viewBox="0 0 160 52"
        aria-hidden="true"
      >
        <path d="M4 2C4 38 110 8 144 44" />
        <path d="m134 39 11 7 3-12" />
      </svg>

      <div
        className="nv-help__panel"
        role="tabpanel"
        id={panelId}
        aria-labelledby={`${instanceId}-tab-${selected.id}`}
        tabIndex={0}
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="nv-help__panel-content" key={`${selected.id}-${lang}`}>
          <div className="nv-help__summary">
            <p className="nv-help__category">{selected.label[lang]}</p>
            <h4 className="nv-help__panel-title">{content.title[lang]}</h4>
            <p className="nv-help__description">{content.description[lang]}</p>
            <button
              className="nv-help__details"
              type="button"
              onClick={openPreview}
            >
              {t("திட்ட விவரங்கள்", "Explore this support")}
              <ArrowRight size={20} aria-hidden="true" />
            </button>
            <div className="nv-help__book" aria-hidden="true">
              <BookOpen size={64} strokeWidth={1.3} />
              <Sparkles size={26} strokeWidth={1.7} />
            </div>
          </div>
          <div className="nv-help__steps">
            {steps.map((step) => (
              <div className="nv-help__step" key={step.title}>
                <step.icon
                  className="nv-help__step-icon"
                  size={34}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="nv-help__step-copy">
                  <strong className="nv-help__step-title">{step.title}</strong>
                  <p className="nv-help__step-description">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="nv-help__note">
        <Info size={15} aria-hidden="true" />
        <span>
          {t(
            "முன்னோட்டம் · திட்ட விவரங்கள் அதிகாரப்பூர்வ ஆதாரங்களுடன் உறுதிசெய்யப்படும்.",
            "Preview · Scheme details will be confirmed with official sources.",
          )}
        </span>
      </p>
    </section>
  )
}
