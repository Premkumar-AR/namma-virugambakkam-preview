import type { Language } from "@/lib/content"
import { WelfareHelpFinder } from "./WelfareHelpFinder"

/** A single, focused guide replaces the previous scroll-controlled gallery. */
export function WelfareMotionGallery({ lang }: { lang: Language }) {
  return <section className="ed-welfare" id="welfare" aria-labelledby="welfare-motion-title"><WelfareHelpFinder lang={lang} /></section>
}
