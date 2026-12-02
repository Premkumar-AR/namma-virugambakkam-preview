export const siteName = "Namma Virugambakkam"
export const siteUrl = new URL(process.env.SITE_URL || "https://premkumar-ar.github.io/namma-virugambakkam-preview/")
export const indexable = process.env.SITE_INDEXABLE === "true"
export const canonical = (lang: "ta" | "en") => new URL(lang === "en" ? "en/" : "./", siteUrl.href.endsWith("/") ? siteUrl : `${siteUrl}/`).href
