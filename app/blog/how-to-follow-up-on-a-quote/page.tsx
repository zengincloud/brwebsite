import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function FollowUpOnAQuotePage() {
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
            How to follow up on a quote so it doesn’t go cold
          </h1>

          <p className="text-sm text-[var(--sand-9)] mb-10">December 13, 2026 · 6 min read</p>

          <div className="space-y-5 text-base text-[var(--sand-12)] leading-relaxed">

            <p>
              You spent time putting a quote together. You sent it. Then nothing. A week goes by, and the customer ordered from someone else, or put the project on hold, or just forgot. In industrial sales this happens constantly, and most of the time the quote wasn’t rejected. It was never followed up on.
            </p>

            {/* TODO: draft stat for layout testing only. Replace with a sourced number before launch. */}
            <p>
              In a typical industrial sales team, around 40% of quotes never get a single follow-up, and quotes that get a second contact within three days close at roughly twice the rate.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Why quotes go quiet</h2>
            <p>
              A quote is not the end of the conversation. It’s the start of a decision, and the buyer is usually juggling other jobs, other suppliers, and their own internal approvals. If you go silent, you’re easy to forget. The supplier who checks in at the right time, with something useful to say, is the one still in the running.
            </p>
            <p>
              Reps don’t skip follow-ups because they don’t care. They skip them because they’re busy, because the next quote is waiting, and because nothing reminds them. Fixing that is mostly a process problem, not a motivation problem.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">A simple follow-up routine</h2>
            <p>
              The exact timing depends on your sales cycle. A quote for a standard part may need a check-in within a day or two. A quote for a large custom job may need weeks. As a starting point, here’s a routine you can adjust:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#1d1d1f]">Same day:</strong> send the quote with a short note that says what’s included and what happens next.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Day 2 or 3:</strong> call to confirm they received it and ask whether it matches what they need.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">About a week out:</strong> send something useful, like a spec sheet, a delivery schedule, or an answer to a question they raised.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Two weeks out:</strong> ask directly where the project stands and whether the timing has changed.
              </li>
            </ul>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">What to say</h2>
            <p>
              A follow-up that only says “just checking in” gives the buyer nothing to respond to. Give them a reason to reply:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#1d1d1f]">Ask a specific question:</strong> “Does the lead time on this work for your schedule?” is easier to answer than “any thoughts?”
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Offer a next step:</strong> “I can hold this pricing through the end of the month. Do you want me to set up a call with your purchasing team?”
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Add information:</strong> a spec sheet, a photo of a similar job, or a note about stock levels shows you’re paying attention.
              </li>
            </ul>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Call, don’t only email</h2>
            <p>
              Many industrial buyers are away from their desks, on a shop floor or in the field, and email gets buried. A short phone call, followed by a voicemail if they don’t pick up, usually gets a faster answer. Use email to put the details in writing, and use the phone to get a decision.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Know when to stop</h2>
            <p>
              Not every quote turns into an order, and chasing forever isn’t useful. After several attempts across a few channels with no reply, send a clear closing note: you’re happy to revisit when the timing is better, and here’s how to reach you. It’s professional, and it often prompts a response.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Make it automatic</h2>
            <p>
              The hardest part is remembering. A sequence is a set of follow-ups, such as calls, emails, and messages, scheduled in order so they happen even when you’re busy. In boilerroom, you can set up a quote follow-up sequence once, add a contact when you send a quote, and the reminders show up when they’re due. Your calls and notes sync to your CRM, so you don’t re-enter them.
            </p>

          </div>

          <div className="mt-16 rounded-2xl border border-[var(--green-6)] bg-[var(--green-1)] p-10 text-center">
            <h3 className="text-xl font-bold text-[#1d1d1f] mb-2">Never let a quote go quiet again</h3>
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
