import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function InsideVsOutsideSalesPage() {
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
            Inside sales vs outside sales for industrial companies
          </h1>

          <p className="text-sm text-[var(--sand-9)] mb-10">December 13, 2026 · 7 min read</p>

          <div className="space-y-5 text-base text-[var(--sand-12)] leading-relaxed">

            <p>
              Many manufacturers and distributors have two kinds of salespeople: inside reps who work from the office on the phone and email, and outside reps who travel to see customers. The split makes sense, but it often creates gaps. A customer tells one rep something and the other never hears it.
            </p>

            {/* TODO: draft stat for layout testing only. Replace with a sourced number before launch. */}
            <p>
              On many industrial teams, around 30% of dropped follow-ups happen at the handoff between an inside rep and an outside rep.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">What each role does</h2>
            <p>
              Inside sales reps handle quotes, order entry, reorders, and smaller or newer accounts. They spend most of the day on the phone and in email, and they can cover a lot of accounts.
            </p>
            <p>
              Outside sales reps handle larger or more complex accounts. They visit customer sites, build relationships in person, walk through the application, and help with technical or custom jobs. They cover fewer accounts, with more depth.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Where the work overlaps</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#1d1d1f]">Quotes:</strong> an outside rep may collect the requirements while an inside rep prepares and follows up on the quote.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Reorders:</strong> inside reps often manage repeat business, while the outside rep stays focused on growth.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">New accounts:</strong> an inside rep may do the first outreach and set the meeting, and an outside rep goes to the visit.
              </li>
            </ul>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Where it breaks down</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#1d1d1f]">Lost context:</strong> the outside rep hears a customer’s plans on a site visit, but the notes stay in their notebook.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Unclear ownership:</strong> nobody is sure who follows up on a quote the outside rep requested and the inside rep priced.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Two customer histories:</strong> each rep has their own spreadsheet or memory of what was said.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Customers call the wrong person:</strong> and have to repeat themselves.
              </li>
            </ul>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">How to make it work</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#1d1d1f]">Define who owns what.</strong> Write down which rep owns each account, who owns quote follow-up, and who handles reorders.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Keep one customer record.</strong> Every call, visit note, and quote should end up in the same place, visible to both roles.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Schedule the handoffs.</strong> When an outside rep gets back from a visit, the next steps should be assigned and dated right away.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Make notes easy.</strong> Outside reps are on the road, so a note that takes 30 seconds from a phone is more likely to be written than one that needs a laptop.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Review together.</strong> A short regular meeting with both roles keeps accounts from falling between them.
              </li>
            </ul>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Where boilerroom helps</h2>
            <p>
              boilerroom gives both roles one place to call, follow up, and keep notes, and it syncs to your CRM so the customer history stays in one record. There’s also a mobile experience for reps who are away from their desks.
            </p>

          </div>

          <div className="mt-16 rounded-2xl border border-[var(--green-6)] bg-[var(--green-1)] p-10 text-center">
            <h3 className="text-xl font-bold text-[#1d1d1f] mb-2">Give inside and outside reps one place to work</h3>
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
