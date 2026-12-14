import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

function Cite({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-2 decoration-[var(--sand-8)] hover:text-[#1d1d1f] transition-colors"
    >
      {children}
    </a>
  )
}

export default function HowToSellToManufacturersPage() {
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
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--sand-10)] hover:text-[#1d1d1f] transition-colors mb-10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to blog
          </Link>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1d1d1f] mb-4 leading-tight">
            How to sell to manufacturers: a playbook for outbound reps
          </h1>

          <p className="text-sm text-[var(--sand-9)] mb-10">December 13, 2026 · 7 min read</p>

          <div className="space-y-5 text-base text-[var(--sand-12)] leading-relaxed">

            <p>
              Manufacturers are one of the most rewarding markets in B2B and one of the most mishandled. Reps arrive with a SaaS-style playbook, send a polished email to a plant manager who&apos;s on the floor, and conclude that manufacturers &quot;don&apos;t respond.&quot; They respond fine. They just don&apos;t respond to the way most outbound is done.
            </p>
            <p>
              This post covers who you&apos;re actually selling to, how the buying process tends to work, and how to adjust your outreach to fit it. The market facts come from published sources, which are linked at the bottom. The tactical advice is practitioner guidance rather than research, and I&apos;ve tried to keep the two clearly separate.
            </p>

            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">The market is mostly small shops</h2>
            <p>
              It&apos;s easy to picture manufacturing as a handful of giant factories. The data says otherwise. According to the <Cite href="https://nam.org/mfgdata/facts-about-manufacturing-expanded/">National Association of Manufacturers</Cite>, there were 239,265 manufacturing firms in the US in 2022, and all but 4,177 of them had fewer than 500 employees. NAM also reports that 93.1% have fewer than 100 employees. In other words, the typical manufacturer is a small, often owner-led business, not a Fortune 500 plant.
            </p>
            <p>
              That&apos;s good news for outbound. A smaller company usually means fewer layers between you and the person who can say yes. It also means the buyer wears several hats: the person who runs production might also approve purchases and talk to vendors. If you&apos;re deciding how to segment your list, our post on <Link href="/blog/smb-vs-mid-market-vs-enterprise-sales" className="underline underline-offset-2 decoration-[var(--sand-8)] hover:text-[#1d1d1f] transition-colors">SMB vs mid-market vs enterprise sales</Link> explains how the motion changes as the company grows.
            </p>
            <p>
              Size matters for volume too. The same NAM page reports about 12.7 million manufacturing employees as of November 2026 and 9.7% of US value-added output in Q2, so the market is large as well as fragmented.
            </p>

            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Know who&apos;s in the buying group</h2>
            <p>
              Even at a small manufacturer, a purchase rarely depends on one person. At larger ones it can involve many. Gartner <Cite href="https://www.gartner.com/en/newsroom/press-releases/2025-05-07-gartner-sales-survey-finds-74-percent-of-b2b-buyer-teams-demonstrate-unhealthy-conflict-during-the-decision-process">reports</Cite> that B2B buying groups range from five to 16 people across as many as four functions. That figure covers B2B in general, not manufacturing specifically, but the pattern holds on the plant floor: the people who use your product, the people who pay for it, and the people who can veto it are often different.
            </p>
            <p>
              In practice, you&apos;ll typically be dealing with some mix of these roles:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong className="text-[#1d1d1f]">Operations or plant management</strong> care about throughput, uptime, and not disrupting production.</li>
              <li><strong className="text-[#1d1d1f]">Engineering and quality</strong> care about specs, tolerances, certifications, and repeatability.</li>
              <li><strong className="text-[#1d1d1f]">Maintenance</strong> cares about whether it&apos;s serviceable and what happens when it breaks.</li>
              <li><strong className="text-[#1d1d1f]">Purchasing and finance</strong> care about price, terms, and total cost.</li>
              <li><strong className="text-[#1d1d1f]">Owners and executives</strong> care about margin, risk, and whether you&apos;ll still be around in five years.</li>
            </ul>
            <p>
              The same message won&apos;t work on all of them, so lead with the concern of whoever you&apos;re talking to. This also supports multi-threading: Gong <Cite href="https://www.gong.io/win-rates">says</Cite> it wins 58% of the deals where it has at least four contacts involved. That&apos;s one company&apos;s number from its own pipeline, not a manufacturing benchmark, but it&apos;s a strong argument for never relying on a single contact.
            </p>

            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Adjust how you reach them</h2>
            <p>
              The points below are practitioner advice rather than published research, so treat them as a starting point and test them against your own results.
            </p>
            <p>
              <strong className="text-[#1d1d1f]">Lead with the phone.</strong> Many people in manufacturing spend their days on the floor, not in an inbox. A call can reach them in a way an email sequence often doesn&apos;t. Email still has a role, but as a follow-up to a call, not the opener.
            </p>
            <p>
              <strong className="text-[#1d1d1f]">Mind the shift schedule.</strong> A call at 10am may land in the middle of production. Early morning, around shift changes, and late in the day tend to be easier to reach people, and it&apos;s worth asking at the front desk when the person is usually available.
            </p>
            <p>
              <strong className="text-[#1d1d1f]">Talk about their problem, not your product.</strong> Plant people can smell a generic pitch immediately. Reference something specific: a new line, a recent expansion, a hiring push, or a problem common to their process. A short, specific opener beats a polished, generic one.
            </p>
            <p>
              <strong className="text-[#1d1d1f]">Respect the risk they carry.</strong> A bad vendor decision can stop a line, ruin a batch, or miss a delivery. Buyers are rightly cautious. Proof matters more than polish: references from similar plants, clear specs, and a low-risk way to start, such as a trial or small first order.
            </p>
            <p>
              <strong className="text-[#1d1d1f]">Plan around budget timing.</strong> Capital purchases are often decided during annual planning, which means the best time to start a conversation can be months before the money is spent. Ask when budgets get set and work backward from there.
            </p>
            <p>
              <strong className="text-[#1d1d1f]">Be ready for the gatekeeper.</strong> Small manufacturers often have one person answering the phone who also knows everyone. Be polite, be specific about why you&apos;re calling, and ask who handles the topic instead of asking to be put through to a title.
            </p>

            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Where tooling fits</h2>
            <p>
              A phone-heavy motion needs the basics to be solid: accurate numbers for the people on the floor (not just the front office), a dialer that gets you through more calls in the windows when people are reachable, and notes that capture who is involved at each account so you can multi-thread. That&apos;s exactly the gap a platform like boilerroom is built to close: data, dialer, sequences, and AI call notes in one place, so reps spend their time talking to buyers instead of stitching together tools.
            </p>

            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">The short version</h2>
            <p>
              Most manufacturers are small, practical, and cautious. Call them, speak to their specific situation, bring proof, and involve more than one person in the account. Do that consistently and you&apos;ll find the market is far more responsive than its reputation suggests.
            </p>

            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Sources</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--sand-11)]">
              <li>
                National Association of Manufacturers — <Cite href="https://nam.org/mfgdata/facts-about-manufacturing-expanded/">Facts About Manufacturing</Cite> (firm counts from 2022 Census data; employment and output from late 2026 releases)
              </li>
              <li>
                Gartner — <Cite href="https://www.gartner.com/en/newsroom/press-releases/2025-05-07-gartner-sales-survey-finds-74-percent-of-b2b-buyer-teams-demonstrate-unhealthy-conflict-during-the-decision-process">Sales survey on B2B buyer teams</Cite> (buying groups of five to 16 people, May 2025)
              </li>
              <li>
                Gong — <Cite href="https://www.gong.io/win-rates">Win rates</Cite> (58% of deals won with at least four contacts involved)
              </li>
            </ul>

          </div>

          <div className="mt-16 rounded-2xl border border-[var(--green-6)] bg-[var(--green-1)] p-10 text-center">
            <h3 className="text-xl font-bold text-[#1d1d1f] mb-2">Built for manufacturing and industrial sales teams</h3>
            <p className="text-sm text-[var(--sand-11)] mb-6 max-w-sm mx-auto leading-relaxed">
              Find the right plants, reach the right people, and book more meetings — all in one platform.
            </p>
            <Link
              href="https://app.boilerroom.ai/signup"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--green-9)] text-white text-sm font-semibold hover:bg-[var(--green-10)] transition-colors"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </article>
      </main>

      <Footer />
    </div>
  )
}
