import type { MetadataRoute } from "next"

const BASE = "https://boilerroom.ai"

const pages = [
  "",
  "/about",
  "/pricing",
  "/demo",
  "/case-studies",
  "/playbooks",
  "/find",
  "/dial",
  "/sequence",
  "/mobile",
  "/careers",
  "/resources",
  "/resources/cold-call-practice",
  "/resources/outbound-calculator",
  "/blog",
]

// Blog posts.
const posts = [
  "apollo-alternatives",
  "best-alternatives-to-apollo",
  "best-free-b2b-prospecting-tools",
  "boilerroom-vs-outreach",
  "build-your-own-boilerroom-stack-cost",
  "how-a-building-materials-company-sells",
  "how-to-get-your-first-sdr-job",
  "how-to-make-your-first-cold-call",
  "how-to-sell-to-manufacturers",
  "outreach-alternatives-for-small-sales-teams",
  "sales-tools-with-built-in-dialer",
  "smb-vs-mid-market-vs-enterprise-sales",
  "the-power-of-boilerroom",
  "what-is-gtm",
]

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...posts.map((s) => `/blog/${s}`)].map((path) => ({
    url: `${BASE}${path}`,
  }))
}
