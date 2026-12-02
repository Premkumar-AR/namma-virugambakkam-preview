import { asset } from "./assets"
import { type Bilingual, text } from "./content"

export type Project = {
  id: string
  title: Bilingual
  summary: Bilingual
  detail: Bilingual
  before: string
  after: string
}
const image = (name: string) => asset(`/assets/images/updates/${name}.opt.webp`)
export const projects: Project[] = [
  {
    id: "roads",
    title: text("சாலை & மழைநீர் வடிகால்", "Roads & stormwater drains"),
    summary: text(
      "பாதுகாப்பான பயணம். சீரான வடிகால்.",
      "Safer journeys. Better drainage.",
    ),
    detail: text(
      "சாலைப் பழுது மற்றும் மழைநீர் வடிகால் பணிகளை, இடம், துறை மற்றும் தற்போதைய நிலை வாரியாக இங்கே வெளியிடலாம். கீழுள்ள படங்கள் வடிவமைப்பு விளக்கத்திற்கானவை; உண்மையான பணிப் பதிவுகள் அல்ல.",
      "Road and drainage works will be presented by location, responsible department and current status. These generated images illustrate the comparison feature; they are not records of completed works.",
    ),
    before: image("roads-before"),
    after: image("roads-after"),
  },
  {
    id: "water",
    title: text("குடிநீர் வசதிகள்", "Water facilities"),
    summary: text(
      "அன்றாட தேவைக்கு, அக்கறையான கவனம்.",
      "Care for an everyday essential.",
    ),
    detail: text(
      "குடிநீர் வசதி, கசிவு மற்றும் பராமரிப்பு தொடர்பான பதிவுகளை இந்தப் பகுதியில் காணலாம். அலுவலகம் உறுதி செய்த விவரங்கள் கிடைத்த பிறகே உண்மையான பணிநிலை வெளியிடப்படும்.",
      "This space will cover water facilities, leaks and maintenance. Actual work status will be published only after the office confirms the supporting records.",
    ),
    before: image("water-before"),
    after: image("water-after"),
  },
  {
    id: "public-space",
    title: text("பொது இடங்கள்", "Public spaces"),
    summary: text(
      "அனைவரும் பயன்படுத்தும் இடங்களுக்கு புதுப்பொலிவு.",
      "Renewing the places we share.",
    ),
    detail: text(
      "நடைபாதைகள், இருக்கைகள் மற்றும் பொது இடப் பராமரிப்பு பற்றிய தகவல்களுக்கான மாதிரி இது. இடம், பணித் தேதி மற்றும் பொறுப்புத் துறை விவரங்கள் இன்னும் உறுதி செய்யப்படவில்லை.",
      "An example for footpaths, seating and public-space maintenance. Locations, work dates and responsible departments have not yet been confirmed.",
    ),
    before: image("public-space-before"),
    after: image("public-space-after"),
  },
]

export const workStages = [
  {
    title: text("மக்கள் கோரிக்கை", "Resident request"),
    description: text(
      "பகுதி மற்றும் தேவையின் பதிவு",
      "Location and concern recorded",
    ),
  },
  {
    title: text("அலுவலக ஆய்வு", "Office review"),
    description: text(
      "விவரங்கள் மற்றும் ஆவணங்கள் சரிபார்ப்பு",
      "Details and records reviewed",
    ),
  },
  {
    title: text("துறை நடவடிக்கை", "Department response"),
    description: text(
      "சம்பந்தப்பட்ட துறையின் பதில்",
      "Response from the responsible department",
    ),
  },
  {
    title: text("தற்போதைய நிலை", "Current status"),
    description: text(
      "உறுதி செய்யப்பட்ட தகவலின் புதுப்பிப்பு",
      "Update supported by confirmed records",
    ),
  },
]

export const meetingModes = [
  { id: "upcoming", title: text("அடுத்த சந்திப்பு", "Next meeting") },
  { id: "reports", title: text("சந்திப்புப் பதிவுகள்", "Meeting reports") },
  { id: "followup", title: text("தொடர் நடவடிக்கை", "Follow-up") },
] as const
export type MeetingMode = (typeof meetingModes)[number]["id"]
export const meetingCopy = {
  upcoming: {
    title: text(
      "நேரில் பேசுவோம்.\nதீர்வை நோக்கி நகர்வோம்.",
      "Let’s meet.\nLet’s move towards solutions.",
    ),
    body: text(
      "உங்கள் பகுதியின் தேவைகளைப் பகிர ஒரு நேரடி சந்திப்பு. அடுத்த சந்திப்பின் தேதி, நேரம், இடம் ஆகியவை அலுவலகம் உறுதி செய்ததும் இங்கே அறிவிக்கப்படும்.",
      "A place to discuss the needs of your neighbourhood. The next meeting’s date, time and venue will appear here once confirmed by the office.",
    ),
  },
  reports: {
    title: text("பேசியவை.\nபதிவானவை.", "Conversations.\nOn the record."),
    body: text(
      "ஒவ்வொரு சந்திப்பிலும் பேசப்பட்ட முக்கிய கோரிக்கைகள், சம்பந்தப்பட்ட துறை மற்றும் அடுத்த நடவடிக்கை ஆகியவற்றை இங்கே படிக்கலாம். உறுதி செய்யப்பட்ட சந்திப்புப் பதிவுகள் இன்னும் வெளியிடப்படவில்லை.",
      "Read the concerns raised, the department involved and the next steps from each meeting. Verified meeting reports have not yet been published.",
    ),
  },
  followup: {
    title: text(
      "கோரிக்கையிலிருந்து\nதொடர் நடவடிக்கைக்கு.",
      "From a concern\nto the next step.",
    ),
    body: text(
      "ஏற்கெனவே இணையதளத்தில் பதிவு செய்த கோரிக்கையின் நிலையை ரசீதில் உள்ள பதிவு எண் மற்றும் தனிப்பட்ட அணுகல் குறியீட்டுடன் பார்க்கலாம். சந்திப்பில் அளித்த மனுவிற்கு இணையப் பதிவு எண் மற்றும் அணுகல் குறியீடு வழங்கப்பட்டிருந்தால் அவற்றைப் பயன்படுத்துங்கள்.",
      "Track a request already submitted on this website using the reference number and private access code on its receipt. For a petition handed in at a meeting, use this only if the office has supplied a website reference and access code.",
    ),
  },
}

export type NoticeCategory = "all" | "office" | "welfare" | "public"
export type Notice = {
  id: string
  category: Exclude<NoticeCategory, "all">
  title: Bilingual
  summary: Bilingual
  body: Bilingual
}
export const noticeCategories: { id: NoticeCategory; title: Bilingual }[] = [
  { id: "all", title: text("அனைத்தும்", "All") },
  { id: "office", title: text("அலுவலகம்", "Office") },
  { id: "welfare", title: text("நலத்திட்டங்கள்", "Welfare") },
  { id: "public", title: text("பொதுத் தகவல்", "Public information") },
]
export const notices: Notice[] = [
  {
    id: "office-hours",
    category: "office",
    title: text(
      "மக்கள் தொடர்பு அலுவலகத் தகவல்கள்",
      "Constituency office information",
    ),
    summary: text(
      "நேரம், முகவரி, சந்திப்பு நடைமுறை.",
      "Office hours, address and visiting information.",
    ),
    body: text(
      "அலுவலக முகவரி, வேலை நேரம் மற்றும் நேரில் சந்திக்கும் நடைமுறை ஆகியவை அலுவலக உறுதிப்பாட்டுக்குப் பிறகு இங்கே வெளியிடப்படும். இது வடிவமைப்புக்கான மாதிரி அறிவிப்பு; தற்போது பயணத் திட்டம் அமைப்பதற்கான அதிகாரப்பூர்வ அறிவிப்பு அல்ல.",
      "The office address, opening hours and procedure for visits will be published after confirmation by the office. This is an illustrative notice, not an official announcement on which to plan a visit.",
    ),
  },
  {
    id: "welfare-documents",
    category: "welfare",
    title: text("நலத்திட்ட உதவிக்கான வழிகாட்டுதல்", "Guidance on welfare assistance"),
    summary: text(
      "தகுதி, ஆவணங்கள், விண்ணப்பிக்கும் வழி — ஒரே இடத்தில்.",
      "Eligibility, documents and application routes in one place.",
    ),
    body: text(
      "ஒவ்வொரு நலத்திட்டத்திற்கும் தகுதி மற்றும் ஆவணத் தேவைகள் மாறுபடும். அதிகாரப்பூர்வ அரசுத் தளத்தில் தற்போதைய விதிகளைச் சரிபார்க்கவும். திட்டம் சார்ந்த உறுதி செய்யப்பட்ட வழிகாட்டுதல்கள் கிடைத்ததும் இந்த மாதிரி அறிவிப்பு மாற்றப்படும்.",
      "Eligibility and required documents vary by scheme. Check current requirements on the relevant official government website. This illustrative notice will be replaced with confirmed scheme-specific guidance.",
    ),
  },
  {
    id: "local-concerns",
    category: "public",
    title: text(
      "உங்கள் பகுதியின் தேவையைப் பதிவு செய்யுங்கள்",
      "Share a concern from your neighbourhood",
    ),
    summary: text(
      "சாலை, குடிநீர், தெருவிளக்கு உள்ளிட்ட உள்ளூர் தேவைகள்.",
      "Roads, water, streetlights and other local concerns.",
    ),
    body: text(
      "இந்த இணையதளத்தின் மக்கள் குரல் படிவத்தில் உள்ளூர் கோரிக்கையைப் பதிவு செய்யலாம். கிடைக்கும் பதிவு எண்ணைப் பாதுகாத்து வைத்திருங்கள். அவசரகால உதவிக்கு இந்தப் படிவத்தை நம்ப வேண்டாம்; இது உடனடி பதில் வழங்கும் சேவை அல்ல.",
      "Use the Makkal Kural form on this website to submit a local concern and keep the reference number provided. This form does not provide an immediate response and should not be used for emergency assistance.",
    ),
  },
]

const normalize = (value: string) =>
  value.normalize("NFKC").trim().toLocaleLowerCase()
export function filterNotices(
  query: string,
  category: NoticeCategory,
): Notice[] {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  return notices.filter((notice) => {
    const haystack = normalize(
      Object.values(notice.title)
        .concat(Object.values(notice.summary), Object.values(notice.body))
        .join(" "),
    )
    return (
      (category === "all" || category === notice.category) &&
      words.every((word) => haystack.includes(word))
    )
  })
}

export function selectedNotice(
  filtered: Notice[],
  id: string,
): Notice | undefined {
  return filtered.find((notice) => notice.id === id) ?? filtered[0]
}
