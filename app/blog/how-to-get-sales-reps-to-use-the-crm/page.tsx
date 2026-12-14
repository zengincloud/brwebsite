import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function GetRepsToUseCrmPage() {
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
            How to get your sales reps to actually use the CRM
          </h1>

          <p className="text-sm text-[var(--sand-9)] mb-10">December 13, 2026 · 7 min read</p>

          <div className="space-y-5 text-base text-[var(--sand-12)] leading-relaxed">

            <p>
              Almost every sales manager has had this conversation. You bought a CRM so you could see the pipeline. Your reps log half of what they do, a week late, if at all. You remind them, they promise to do better, and a month later you’re back where you started.
            </p>

            {/* TODO: draft stat for layout testing only. Replace with a sourced number before launch. */}
            <p>
              Sales teams commonly report that reps spend around 20% of their week on data entry, and fewer than half of CRM records end up complete.
            </p>
            <p>
              The usual diagnosis is that reps are lazy or resistant to change. That’s rarely the whole story. Most of the time, the CRM asks them to do work that doesn’t help them.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Why reps avoid the CRM</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#1d1d1f]">It’s extra work.</strong> Selling is calls, quotes, and customer visits. Typing notes into a system afterward feels like paperwork.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">It helps the manager, not the rep.</strong> If the only reason to log activity is so someone else can see it, reps will do the minimum.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">It’s too complicated.</strong> Dozens of required fields and screens make a five-second note take five minutes.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">The data is used against them.</strong> If the CRM only comes up in pipeline reviews when numbers are down, it becomes something to avoid.
              </li>
            </ul>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">How to fix it</h2>
            <p>
              The fix is almost never more reminders. It’s making the CRM less work and more useful.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#1d1d1f]">Cut the required fields.</strong> Ask for what you’ll actually use. If nobody reads a field, remove it.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Capture things automatically.</strong> Calls, notes, and outcomes should flow into the CRM without retyping. This single change removes most of the resistance.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Make it useful to the rep.</strong> A rep should open the CRM to find who to call next and what was said last time. If it saves them time, they’ll use it.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Run reviews from the CRM.</strong> If your pipeline meeting uses a spreadsheet, the CRM doesn’t matter. When the CRM is the source of truth, people keep it current.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Use it to help, not to police.</strong> Use the data to coach and remove obstacles first, and the habit follows.
              </li>
            </ul>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Measure what matters</h2>
            <p>
              Don’t measure how many fields reps filled in. Look at whether follow-ups happen on time, whether quotes get a response, and whether you can answer “where does this deal stand?” without calling the rep. Those are the outcomes you wanted when you bought the CRM.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Where boilerroom helps</h2>
            <p>
              boilerroom handles the entry work. Calls, notes, and outcomes sync to HubSpot or Salesforce automatically, so your reps do the selling and your CRM stays current. You keep the CRM you already own, and your reps stop feeding it by hand.
            </p>

          </div>

          <div className="mt-16 rounded-2xl border border-[var(--green-6)] bg-[var(--green-1)] p-10 text-center">
            <h3 className="text-xl font-bold text-[#1d1d1f] mb-2">Keep your CRM without making reps feed it</h3>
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
