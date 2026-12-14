import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function SalesSoftwareForManufacturersPage() {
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
            Sales software for manufacturers and distributors: what to look for
          </h1>

          <p className="text-sm text-[var(--sand-9)] mb-10">December 13, 2026 · 7 min read</p>

          <div className="space-y-5 text-base text-[var(--sand-12)] leading-relaxed">

            <p>
              Search for sales software and nearly everything you find is built for software companies: teams of young reps sending hundreds of cold emails a day. If you sell parts, equipment, materials, or services to other businesses, that isn’t how your team works, and tools built that way tend to feel wrong the moment your reps use them.
            </p>

            {/* TODO: draft stat for layout testing only. Replace with a sourced number before launch. */}
            <p>
              Roughly 7 in 10 sales tools on the market were designed for software companies first, which is why so many feel wrong on a manufacturing sales floor.
            </p>
            <p>
              Here’s what to look for instead.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Why most sales tools don’t fit</h2>
            <p>
              Tools built for software sales assume a lot: short sales cycles, email as the main channel, a large pool of anonymous leads, and reps who are comfortable living in a browser. Industrial sales is often the opposite. Relationships last for years. Quotes are detailed. Customers pick up the phone. Reps split time between the office, the road, and the customer’s site.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">What to look for</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#1d1d1f]">It works the way your reps already sell.</strong> Phone calls and follow-ups should be first-class, not an afterthought bolted on to an email tool.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">It works with the CRM you already have.</strong> Replacing your CRM is a big project. A better approach is a tool that fills your CRM in for your reps, so nobody has to type the same call notes twice.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">It helps with follow-up.</strong> Quotes and leads go cold when nobody remembers to check back. Look for reminders and scheduled sequences.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">It’s simple to learn.</strong> If it takes weeks of training before a rep gets any value, many reps won’t bother.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">It works for both inside and outside reps.</strong> Inside sales and field sales should be able to see the same customer history.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Managers can see what’s happening.</strong> You should be able to see calls, follow-ups, and what’s in the pipeline without chasing people for updates.
              </li>
            </ul>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Questions to ask any vendor</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#1d1d1f]">Who is this built for?</strong> If every example is a software company, expect friction.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">What do reps have to do every day?</strong> Ask for a walkthrough of a normal day, not a feature tour.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">What happens to my CRM?</strong> It should keep working, with less manual entry.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">How long until a rep gets value?</strong> The honest answer is hours or days, not months.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">What can I try first?</strong> Look for a free start or a short pilot before you commit the whole team.
              </li>
            </ul>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Red flags</h2>
            <p>
              Be wary of tools that lead with how much automation they promise, or that want to replace your whole stack at once. Reps are quick to ignore anything that feels like extra work. The best sales software is the kind your team forgets they’re using, because it quietly saves them time.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Where boilerroom fits</h2>
            <p>
              boilerroom puts calling, follow-ups, call recording, and notes in one place, and syncs them to HubSpot or Salesforce. It helps you find the right contacts at your target companies, call them, and follow up on a schedule. We’re focused on manufacturing and industrial sales teams, and you can start free.
            </p>

          </div>

          <div className="mt-16 rounded-2xl border border-[var(--green-6)] bg-[var(--green-1)] p-10 text-center">
            <h3 className="text-xl font-bold text-[#1d1d1f] mb-2">Sales software built for manufacturing and industrial teams</h3>
            <p className="text-sm text-[var(--sand-11)] mb-6 max-w-sm mx-auto leading-relaxed">
              Calls, follow-ups, and notes in one place, synced to your CRM. Get started free today.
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
