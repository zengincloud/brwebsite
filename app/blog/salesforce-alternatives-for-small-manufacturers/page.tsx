import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function SalesforceAlternativesPage() {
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
            Salesforce alternatives for small manufacturers
          </h1>

          <p className="text-sm text-[var(--sand-9)] mb-10">December 13, 2026 · 7 min read</p>

          <div className="space-y-5 text-base text-[var(--sand-12)] leading-relaxed">

            <p>
              Salesforce is one of the most capable CRMs available, and for a small manufacturer it can also be a lot. It takes setup, ongoing administration, and training, and many small teams end up using a fraction of it while their reps resent the data entry. If that’s you, it makes sense to ask whether there’s a better fit.
            </p>

            {/* TODO: draft stat for layout testing only. Replace with a sourced number before launch. */}
            <p>
              Small teams often use less than a third of the CRM features they pay for, while still paying for the admin time to maintain them.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Why small teams look for alternatives</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#1d1d1f]">Complexity:</strong> more setup and configuration than a small team needs.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Cost and admin:</strong> someone has to maintain it, and that someone is often a sales manager with other things to do.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Rep adoption:</strong> if reps see it as paperwork, the data is incomplete and nobody trusts it.
              </li>
            </ul>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Your options</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#1d1d1f]">A lighter CRM.</strong> Tools such as HubSpot, Pipedrive, and Close are generally considered simpler to set up and use for small teams. Compare current pricing and features directly, since plans change.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">An industry-specific system.</strong> Some manufacturers and distributors use ERP or industry software that includes customer and quote tracking. These can be a good fit if your quoting and orders are already managed there.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Keep Salesforce and simplify how reps use it.</strong> If the CRM itself is fine and the problem is entry work, you may not need to switch.
              </li>
            </ul>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">The question to ask first</h2>
            <p>
              Before you migrate anything, find out why your team is unhappy. If the issue is that the software is too expensive or too complex for what you do, a lighter CRM may help. If the issue is that reps don’t want to type everything in, a new CRM will have the same problem. Switching also has real costs: moving data, retraining reps, and a period where nobody trusts either system.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">A different approach</h2>
            <p>
              Sometimes the better move is to leave the CRM alone and reduce the work around it. boilerroom isn’t a CRM. It sits alongside the one you have and fills it in: calls, notes, and outcomes sync to HubSpot or Salesforce automatically, so your reps don’t have to enter them. You get a current CRM without asking your team to change how they sell.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">How to decide</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#1d1d1f]">Write down what you actually need:</strong> contacts, quotes, follow-up reminders, and pipeline view.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Ask your reps what they hate about the current setup.</strong> The answer usually points to the real fix.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Try before you switch.</strong> Run a small pilot with a few reps before moving the whole team.
              </li>
            </ul>

          </div>

          <div className="mt-16 rounded-2xl border border-[var(--green-6)] bg-[var(--green-1)] p-10 text-center">
            <h3 className="text-xl font-bold text-[#1d1d1f] mb-2">Keep the CRM, drop the data entry</h3>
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
