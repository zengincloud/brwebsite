import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { getLastUpdatedDate } from "@/lib/last-updated"

// Renders per-request so "last updated" reflects the current week's Sunday
// instead of being frozen at build time.
export const dynamic = "force-dynamic"

const posts = [
  {
    slug: "how-to-follow-up-on-a-quote",
    category: "Playbook",
    title: "How to follow up on a quote so it doesn’t go cold",
    excerpt:
      "Most quotes don’t get rejected. They get forgotten. Here’s a simple follow-up routine for manufacturing and industrial sales reps, with what to say at each step.",
    readTime: "6 min read",
  },
  {
    slug: "sales-software-for-manufacturers-and-distributors",
    category: "Guide",
    title: "Sales software for manufacturers and distributors: what to look for",
    excerpt:
      "Most sales tools are built for software startups. Here’s a plain-language guide to what manufacturers and distributors should actually look for.",
    readTime: "7 min read",
  },
  {
    slug: "how-to-get-sales-reps-to-use-the-crm",
    category: "Guide",
    title: "How to get your sales reps to actually use the CRM",
    excerpt:
      "If your reps avoid the CRM, the problem usually isn’t discipline. Here’s why it happens and how to fix it without nagging.",
    readTime: "7 min read",
  },
  {
    slug: "inside-sales-vs-outside-sales-for-industrial-companies",
    category: "Guide",
    title: "Inside sales vs outside sales for industrial companies",
    excerpt:
      "Most industrial sales teams run both inside and outside reps. Here’s what each role does, where the handoffs break, and how to make them work together.",
    readTime: "7 min read",
  },
  {
    slug: "how-to-cold-call-plant-managers-and-purchasing-managers",
    category: "Playbook",
    title: "How to cold call plant managers and purchasing managers",
    excerpt:
      "Industrial buyers are busy, skeptical, and rarely at a desk. Here’s how to prepare, what to say, and how to leave a voicemail that gets a callback.",
    readTime: "8 min read",
  },
  {
    slug: "salesforce-alternatives-for-small-manufacturers",
    category: "Comparison",
    title: "Salesforce alternatives for small manufacturers",
    excerpt:
      "Salesforce is powerful, but it can be heavy for a small industrial sales team. Here are your options, and why you may not need to replace it at all.",
    readTime: "7 min read",
  },
  {
    slug: "how-a-building-materials-company-sells",
    category: "Playbook",
    title: "How a building materials company sells to contractors (and how it uses boilerroom to do it)",
    excerpt:
      "Who the ideal customer is, how reps find them, and how calls and follow-ups keep quotes from going cold, walked through for a regional building materials supplier.",
    readTime: "7 min read",
  },
  {
    slug: "how-to-sell-to-manufacturers",
    category: "Playbook",
    title: "How to sell to manufacturers: a playbook for outbound reps",
    excerpt:
      "Most manufacturers are small, phone-first, and spread across the plant and the front office. Here's who to call, when, and what to say.",
    readTime: "7 min read",
  },
  {
    slug: "build-your-own-boilerroom-stack-cost",
    category: "Comparison",
    title: "What it costs to rebuild boilerroom from separate tools",
    excerpt:
      "No single competitor covers data, dialer, sequences, and AI call notes. Here's what stitching it together from Apollo, Close, and others actually costs.",
    readTime: "6 min read",
  },
  {
    slug: "smb-vs-mid-market-vs-enterprise-sales",
    category: "Guide",
    title: "SMB vs mid-market vs enterprise sales: what actually changes",
    excerpt:
      "Selling to a 15-person agency and a Fortune 500 bank are not the same job. Here's how deal size, cycle length, and stakeholders change across segments.",
    readTime: "8 min read",
  },
  {
    slug: "how-to-get-your-first-sdr-job",
    category: "Career",
    title: "How to get your first SDR job",
    excerpt:
      "The skills the role tests are exactly the skills you should use to get the job. Here's how to outbound your way into your first sales development role.",
    readTime: "9 min read",
  },
  {
    slug: "the-power-of-boilerroom",
    category: "Product",
    title: "The power of boilerroom: what an AI-native sales platform actually looks like",
    excerpt:
      "There's a fundamental difference between a tool that uses AI as a feature and a platform architected around AI from day one. Here's what the latter actually looks like.",
    readTime: "7 min read",
  },
  {
    slug: "boilerroom-vs-outreach",
    category: "Comparison",
    title: "boilerroom vs Outreach: Which sales platform is right for your team?",
    excerpt:
      "Outreach has been the gold standard for a decade. Here's why AI-native teams are making the switch — and what you actually get when you do.",
    readTime: "8 min read",
  },
  {
    slug: "how-to-make-your-first-cold-call",
    category: "Playbook",
    title: "How to make your first cold call (and make it feel warm)",
    excerpt:
      "With the right preparation, a cold call doesn't have to feel cold. Here's how to research a prospect, build a hypothesis, and open a conversation that lands.",
    readTime: "9 min read",
  },
  {
    slug: "sales-tools-with-built-in-dialer",
    category: "Comparison",
    title: "Sales tools with a built-in dialer: what's actually worth using in 2026",
    excerpt:
      "A click-to-call button is not a power dialer. Here's a clear-eyed breakdown of which sales platforms actually include a real dialer — and how they differ.",
    readTime: "7 min read",
  },
  {
    slug: "outreach-alternatives-for-small-sales-teams",
    category: "Comparison",
    title: "Outreach alternatives for small sales teams",
    excerpt:
      "Outreach was built for enterprise orgs with dedicated RevOps and six-week implementation timelines. Here's what actually works for smaller, faster-moving teams.",
    readTime: "8 min read",
  },
  {
    slug: "apollo-alternatives",
    category: "Comparison",
    title: "Apollo alternatives: the best options for B2B sales teams in 2026",
    excerpt:
      "Apollo is one of the most commonly used — and most commonly outgrown — tools in B2B sales. Here's a straight assessment of what to switch to and why.",
    readTime: "9 min read",
  },
  {
    slug: "what-is-gtm",
    category: "Guide",
    title: "What is GTM? A plain-English guide to go-to-market strategy",
    excerpt:
      "GTM gets used in a lot of ways. Here's a clear breakdown of what go-to-market strategy actually means, its core components, and what makes it work.",
    readTime: "7 min read",
  },
  {
    slug: "best-free-b2b-prospecting-tools",
    category: "Guide",
    title: "Best free B2B prospecting tools in 2026",
    excerpt:
      "Not every team has budget for a full data stack. Here's a clear-eyed look at the best free B2B prospecting tools available, what each one does well, and where each one runs out of road.",
    readTime: "8 min read",
  },
  {
    slug: "best-alternatives-to-apollo",
    category: "Comparison",
    title: "8 best alternatives to Apollo in 2025",
    excerpt:
      "Apollo put prospecting and sequencing under one roof. But as teams scale, the gaps become obvious. Here are the eight best alternatives — and why boilerroom tops the list.",
    readTime: "10 min read",
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white relative">
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 40% at 50% 0%, var(--green-3) 0%, transparent 70%)",
        }}
      />
      <Header />

      <main className="pt-24">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-4 h-2 rounded-full bg-[var(--green-9)]" />
            <span className="text-sm font-medium text-[var(--green-10)] uppercase tracking-widest">Blog</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-[#1d1d1f] mb-5 leading-tight">
            Sales insights<br />from the team
          </h1>
          <p className="text-lg text-[var(--sand-11)] max-w-xl mx-auto leading-relaxed">
            Tactics, frameworks, and real-world outbound strategies from the boilerroom team and top sales practitioners.
          </p>
        </section>

        <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pb-32 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col rounded-2xl border border-[var(--sand-5)] bg-white p-5 hover:border-[var(--green-7)] hover:shadow-md transition-all"
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-3">
                <span className="text-xs font-semibold text-[var(--green-10)] uppercase tracking-widest">
                  {post.category}
                </span>
                <span className="text-xs text-[var(--sand-8)]">·</span>
                <span className="text-xs text-[var(--sand-9)]">Updated {getLastUpdatedDate(i)}</span>
                <span className="text-xs text-[var(--sand-8)]">·</span>
                <span className="text-xs text-[var(--sand-9)]">{post.readTime}</span>
              </div>
              <h2 className="text-base font-bold text-[#1d1d1f] mb-2 leading-snug group-hover:text-[var(--green-10)] transition-colors">
                {post.title}
              </h2>
              <p className="text-sm text-[var(--sand-11)] leading-relaxed flex-1 line-clamp-5">{post.excerpt}</p>
              <div className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-[var(--green-10)]">
                Read post
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  )
}
