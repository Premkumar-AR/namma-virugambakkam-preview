import { BusFront, GraduationCap, HeartPulse, Scissors } from "lucide-react"

export type Language = "ta" | "en"
export type Bilingual = { ta: string; en: string }
export const text = (ta: string, en: string): Bilingual => ({ ta, en })

export const welfare = [
  {
    id: "women", label: text("மகளிர் நலன்", "Women & families"), kicker: "WOMEN & FAMILIES", icon: BusFront, photo: "women",
    description: text("குடும்பங்களுக்கான நலத்திட்டத் தகவல்கள்", "Welfare information for women and families."),
    detail: text("மகளிர் மற்றும் குடும்ப நலத் திட்டங்களின் பயன்கள், தகுதிகள் மற்றும் விண்ணப்பிக்கும் வழிமுறைகளை அறிய உதவும் பகுதி.", "Information on benefits, eligibility and application guidance for women and families."),
  },
  {
    id: "education", label: text("கல்வி & இளைஞர் நலன்", "Education & youth"), kicker: "EDUCATION & YOUTH", icon: GraduationCap, photo: "education",
    description: text("கல்வி உதவிகள் மற்றும் வாய்ப்புகள்", "Student support and opportunities."),
    detail: text("கல்வி உதவிகள், மாணவர் வாய்ப்புகள் மற்றும் இளைஞர் நலத் திட்டங்கள் குறித்த வழிகாட்டுதல்.", "Guidance on educational support, student opportunities and youth welfare initiatives."),
  },
  {
    id: "health", label: text("மருத்துவம் & சமூக நலன்", "Health & social welfare"), kicker: "HEALTH & SOCIAL WELFARE", icon: HeartPulse, photo: "health",
    description: text("மருத்துவம் மற்றும் சமூக நல வழிகாட்டுதல்", "Health and social welfare guidance."),
    detail: text("மருத்துவ உதவி மற்றும் சமூக நலத் திட்டங்களுக்கான தகுதிகள், ஆவணங்கள் மற்றும் அணுகும் வழிமுறைகள் குறித்த தகவல்கள்.", "Information on health support, social welfare, required documents and how to access assistance."),
  },
  {
    id: "livelihood", label: text("வாழ்வாதார உதவிகள்", "Livelihood support"), kicker: "LIVELIHOOD SUPPORT", icon: Scissors, photo: "livelihood",
    description: text("சுயதொழில் மற்றும் வாழ்வாதார வழிகாட்டுதல்", "Self-employment and livelihood guidance."),
    detail: text("சுயதொழில், திறன் மேம்பாடு மற்றும் வாழ்வாதார உதவிகளுக்கான வழிகாட்டுதல்.", "Guidance on self-employment, skill development and livelihood support."),
  },
]

export const issues = [
  { id: "roads", label: text("சாலை & போக்குவரத்து", "Roads & traffic") },
  { id: "water", label: text("குடிநீர்", "Drinking water") },
  { id: "drainage", label: text("வடிகால் & கழிவுநீர்", "Drainage & sewage") },
  { id: "sanitation", label: text("குப்பை & சுகாதாரம்", "Waste & sanitation") },
  { id: "lighting", label: text("தெருவிளக்குகள்", "Street lights") },
  { id: "other", label: text("இதர பிரச்சனைகள்", "Other concerns") },
  { id: "welfare", label: text("நலத்திட்ட உதவி", "Welfare assistance") },
  { id: "safety", label: text("பொதுமக்கள் பாதுகாப்பு", "Public safety") },
]

export const formPreviewNotice = text(
  "வடிவமைப்பு முன்னோட்டம் · புகார் பதிவு, கருத்து அனுப்புதல் மற்றும் புகார் நிலை சேவைகள் இங்கே செயல்படாது. தனிப்பட்ட தகவல்களை உள்ளிட வேண்டாம்.",
  "Design preview · Complaint submission, feedback and tracking are unavailable here. Please do not enter personal information.",
)
