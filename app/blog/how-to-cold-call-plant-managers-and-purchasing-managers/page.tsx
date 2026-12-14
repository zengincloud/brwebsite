import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function ColdCallPlantManagersPage() {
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
            How to cold call plant managers and purchasing managers
          </h1>

          <p className="text-sm text-[var(--sand-9)] mb-10">December 13, 2026 · 8 min read</p>

          <div className="space-y-5 text-base text-[var(--sand-12)] leading-relaxed">

            <p>
              Plant managers and purchasing managers are some of the hardest people to reach by phone. They’re on the shop floor, in meetings, or dealing with a problem on the line. They also get pitched constantly. A cold call to one of them has to be short, specific, and relevant, or it ends in the first ten seconds.
            </p>

            {/* TODO: draft stat for layout testing only. Replace with a sourced number before launch. */}
            <p>
              Plan on roughly 8 in 10 cold calls to industrial buyers going to voicemail, and on needing five or more touches before you get a real conversation.
            </p>
            <p>
              These are suggestions to test with your own team. What works will vary by product and region.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Know who you’re calling</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#1d1d1f]">Plant managers</strong> care about uptime, safety, output, and anything that makes their day-to-day run smoother.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Purchasing managers</strong> care about price, lead times, reliability, and not having to switch suppliers unless there’s a good reason.
              </li>
              <li>
                <strong className="text-[#1d1d1f]">Maintenance and operations leads</strong> care about parts availability and response time when something breaks.
              </li>
            </ul>
            <p>
              Before you call, spend two minutes on the company: what they make, what you sell that fits, and who you’re trying to reach. That research is what keeps a call from sounding generic.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Open with a reason, not a pitch</h2>
            <p>
              Tell them who you are, why you’re calling them specifically, and ask for a moment. For example:
            </p>
            <p>
              “Hi, this is Sam from [company]. We supply [product] to a few shops in your area, and I wanted to see if you’re open to a second source on [specific item]. Do you have a minute?”
            </p>
            <p>
              It’s honest, it’s specific, and it gives them an easy way to say yes or no.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Handle the gatekeeper</h2>
            <p>
              The person who answers is often the way in. Be polite and direct. Ask for the right person by role, and ask when they’re usually available. A friendly gatekeeper can save you weeks of guessing.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Leave a voicemail that gets a callback</h2>
            <p>
              Keep it under 30 seconds. Say your name and company, one line on why you’re calling, and your number twice. Avoid vague messages like “just following up.” A specific reason, such as a product or an item you can help with, gives them something to respond to.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Ask for a small next step</h2>
            <p>
              Don’t try to close on the first call. Ask for something easy, like permission to send a quote on one item, a short call next week, or a time to stop by. A small yes is how most industrial relationships begin.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Follow up</h2>
            <p>
              Most cold calls don’t convert on the first attempt. Plan several touches over a few weeks, mixing calls, a short email, and a voicemail. If you don’t schedule these, they won’t happen.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-8">Where boilerroom helps</h2>
            <p>
              boilerroom helps you find the right contacts at your target companies, with phone numbers and emails. Its dialer lets you work through a call list quickly and leave pre-recorded voicemails, and sequences schedule your follow-up touches. You can also practice tough calls with AI roleplay before dialing for real.
            </p>

          </div>

          <div className="mt-16 rounded-2xl border border-[var(--green-6)] bg-[var(--green-1)] p-10 text-center">
            <h3 className="text-xl font-bold text-[#1d1d1f] mb-2">Make more of your calls count</h3>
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
