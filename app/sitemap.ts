import type { MetadataRoute } from "next"
import { readdirSync, statSync, existsSync } from "node:fs"
import path from "node:path"

const BASE = "https://boilerroom.ai"

// Routes to keep out of the sitemap (still reachable by direct link).
const EXCLUDE = new Set<string>([])

// Walks the app/ folder and collects every folder that contains a page file.
// Skips /api, dynamic segments like [slug], and private folders starting with _.
function collectRoutes(dir: string, route = ""): string[] {
  const routes: string[] = []
  if (["page.tsx", "page.ts", "page.jsx", "page.js"].some((f) => existsSync(path.join(dir, f)))) {
    routes.push(route)
  }
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name)
    if (!statSync(full).isDirectory()) continue
    if (name === "api" || name.startsWith("_") || name.startsWith("[")) continue
    // Route groups like (marketing) don't appear in the URL.
    const isGroup = name.startsWith("(") && name.endsWith(")")
    routes.push(...collectRoutes(full, isGroup ? route : `${route}/${name}`))
  }
  return routes
}

export default function sitemap(): MetadataRoute.Sitemap {
  return collectRoutes(path.join(process.cwd(), "app"))
    .filter((r) => !EXCLUDE.has(r))
    .sort()
    .map((r) => ({ url: `${BASE}${r}` }))
}
