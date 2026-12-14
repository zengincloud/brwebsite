import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function BuildingMaterialsSalesPage() {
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
            How a building materials company sells to contractors (and how it uses boilerroom to do it)
          </h1>

          <p className="text-sm text-[var(--sand-9)] mb-10">December 13, 2026 · 7 min read</p>

          {/* TODO: this is an illustrative example company, not a real customer. Replace with a real case study when we have one. */}
          <div className="space-y-5 text-base text-[var(--sand-12)] leading-relaxed">

            <p>
              Selling building materials is a relationship business. A contractor picks the supplier whose rep answers the phone, remembers the last job, and gets the quote back before the bid is due. The rep who follows up wins. The rep who forgot loses the job to the yard down the road.
            </p>
            <p>
              This post walks through how a typical regional building materials supplier finds new customers, who it sells to, and how its reps use boilerroom to keep that routine from falling apart. The company in this example is illustrative, a composite of how teams like this work, but the workflow is real.
            </p>

            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">The company</h2>
            <p>
              Picture a regional supplier of lumber, drywall, roofing, insulation, and concrete products. It has two yards, a handful of outside reps who visit job sites, and a small inside sales team that handles quotes and phone orders. Most revenue comes from repeat customers. Growth means winning new accounts in a market where every contractor already has a supplier they half-trust.
            </p>

            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Who they sell to: the ideal customer profile</h2>
            <p>
              An ideal customer profile, or ICP, is just a written description of the customers you want more of. For this supplier it looks like this:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#1d1d1f]">Residential and light commercial general contractors</strong> with 5 to 50 employees, running several jobs at once and buying materials every week.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Specialty subcontractors</strong> such as framing, roofing, drywall, and insulation crews, which buy large volumes of a narrow set of products.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Home builders and remodelers</strong> within a 60-mile delivery radius of either yard.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">The right person:</strong> the owner at smaller firms, and the purchasing manager or project manager at larger ones. These are the people who decide where the material comes from.
              </li>
            </ul>
            <p>
              The radius matters. A contractor outside the delivery area is not a customer, however big they are. Writing the ICP down keeps reps from wasting calls on accounts they can't serve.
            </p>

            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Step 1: find the right contacts</h2>
            <p>
              Before boilerroom, finding new contractors meant driving past job sites, asking around, and scrolling through permit lists. It worked, but slowly, and the notes lived in each rep's head.
            </p>
            <p>
              Prospecting just means finding the right contacts at your target companies. With boilerroom, a rep describes the customer they want, for example general contractors in the supplier's region with 10 to 50 employees, and gets back a list of companies and the people who run them, with verified phone numbers and emails. A new rep can build a call list for their territory in one sitting instead of one week.
            </p>
            <p>
              When a rep spots a contractor's name on a job-site sign or a LinkedIn profile, the Chrome extension pulls that person's contact details in one click, with no copying and pasting into a spreadsheet.
            </p>

            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Step 2: call, and book the next step on the spot</h2>
            <p>
              Contractors are hard to reach during the day. They are on a roof, in a truck, or on a slab. The supplier's reps use the built-in dialer to work through a list quickly. It skips bad numbers and moves to the next call, and reps can leave a pre-recorded voicemail so a missed call still gets a clear message.
            </p>
            <p>
              The goal of the call is small. It isn't to close a sale. It's to learn what the contractor is building, who they buy from now, and when to talk again, then book a quote, a site visit, or a callback before hanging up.
            </p>

            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Step 3: follow up so nothing goes quiet</h2>
            <p>
              This is where most suppliers lose business. A rep sends a quote, gets busy, and never checks back. Weeks later the contractor has ordered from someone else.
            </p>
            <p>
              A sequence is a set of follow-ups, calls, emails, and LinkedIn messages, scheduled in order so they happen even when the rep is slammed. A quote sequence for this supplier looks like this:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-[#1d1d1f]">Day 1:</strong> email the quote with a short note.</li>
              <li><strong className="text-[#1d1d1f]">Day 3:</strong> check-in call to see if it matches what they need.</li>
              <li><strong className="text-[#1d1d1f]">Day 5:</strong> connect on LinkedIn with a quick message.</li>
              <li><strong className="text-[#1d1d1f]">Day 8:</strong> email the product spec sheet or a delivery schedule.</li>
            </ul>
            <p>
              The follow-up list also shows each rep who to call first, so a promised callback doesn't depend on someone remembering it.
            </p>

            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Step 4: record, learn, and keep the CRM current</h2>
            <p>
              Every call is recorded and searchable. The sales manager can listen to how a rep handled a price objection, such as a contractor saying a competitor is cheaper, and share the best answer with the whole team. New reps can practice those tough calls with AI roleplay before they make the real one.
            </p>
            <p>
              Calls, notes, and outcomes sync to the supplier's CRM automatically. Reps don't spend their evenings typing up the day, and the sales manager sees an accurate pipeline without chasing anyone for updates.
            </p>

            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">What changes for the team</h2>
            <p>
              The product doesn't change how the supplier sells. It's still phone calls, quotes, and showing up. What changes is the admin around it. Reps spend less time researching and logging and more time talking to contractors. Quotes get followed up on a schedule. The manager can see what's actually happening in the territory.
            </p>
            <p>
              If you sell to contractors, builders, or anyone else in the building trades, the same approach works: write down who you want to sell to, find them, call them, and follow up every time.
            </p>

          </div>

          <div className="mt-16 rounded-2xl border border-[var(--green-6)] bg-[var(--green-1)] p-10 text-center">
            <h3 className="text-xl font-bold text-[#1d1d1f] mb-2">See how your team could run this</h3>
            <p className="text-sm text-[var(--sand-11)] mb-6 max-w-sm mx-auto leading-relaxed">
              Find contacts, call, follow up, and sync to your CRM, all in one place. Get started free today.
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
