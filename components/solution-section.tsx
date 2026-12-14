"use client"

import { Heading, Text } from "@radix-ui/themes"
import { SectionBadge } from "@/components/section-badge"

const features = [
  {
    number: "01",
    title: "Power Dialer",
    description: "Work through your call list fast, with local area codes so customers pick up. It skips bad numbers, leaves pre-recorded voicemails, and moves to the next call without you dialing a thing.",
  },
  {
    number: "02",
    title: "Prospecting",
    description: "Find the right contacts at your target companies. Get verified phone numbers and emails in seconds, pulled from 30+ data providers, so there are no spreadsheets, no manual research, and no bounced emails.",
  },
  {
    number: "03",
    title: "Sequencing",
    description: "Set up a series of follow-ups (calls, emails, and LinkedIn messages) that run on schedule. Quotes, leads, and reorders don't go quiet because someone got busy.",
  },
  {
    number: "04",
    title: "Call Recording",
    description: "Every call logged, recorded, and searchable. Coach reps on real conversations, share what's working, and never lose track of what was promised.",
  },
  {
    number: "05",
    title: "CRM Sync",
    description: "Calls, notes, and outcomes land in HubSpot or Salesforce automatically. Keep your CRM without making reps feed it, and get an accurate view of what's in the pipeline.",
  },
  {
    number: "06",
    title: "Chrome Extension",
    description: "Looking at someone on LinkedIn? One click pulls their verified phone and email. Then add them to a follow-up sequence, save them as a contact, or both. No copy-pasting.",
  },
  {
    number: "07",
    title: "AI Roleplay",
    description: "Practice the tough calls, like price pushback, \"just send me a quote,\" or \"we're happy with our distributor,\" before the real one. Get a score and a replay to share with your team.",
  },
]

export function SolutionSection() {
  return (
    <section id="solution" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      {/* Grid background — double-size boxes */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0,0,0,0.055) 1px, transparent 1px),
            radial-gradient(circle, rgba(0,0,0,0.18) 1.2px, transparent 1.2px)
          `,
          backgroundSize: '256px 128px, 256px 128px',
          backgroundPosition: '0 0, 0 0',
          WebkitMaskImage: 'linear-gradient(to bottom right, rgba(0,0,0,0.9) 10%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0) 75%)',
          maskImage: 'linear-gradient(to bottom right, rgba(0,0,0,0.9) 10%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0) 75%)',
        }}
      />
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <SectionBadge>What does it actually do?</SectionBadge>
          <Heading size="8" weight="bold" className="tracking-tight max-w-2xl">
            One place for everything your reps do to win business.
          </Heading>
          <Text size="4" color="gray" className="mt-4 max-w-2xl block leading-relaxed">
            Find contacts, call, follow up, record, and sync, all in one place.
          </Text>
          <Text size="4" color="gray" className="mt-3 max-w-2xl block leading-relaxed">
            See past conversations and recent company news so reps reach out with real context. No generic blast emails. No pile of tools.
          </Text>
        </div>

        <div className="divide-y divide-[var(--sand-5)]">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="grid grid-cols-[48px_1fr] gap-8 py-8"
            >
              <div className="pt-0.5">
                <Text size="2" weight="medium" color="gray">
                  {feature.number}
                </Text>
              </div>
              <div>
                <Heading size="5" weight="bold" className="mb-2">
                  {feature.title}
                </Heading>
                <Text size="3" color="gray" className="leading-relaxed">
                  {feature.description}
                </Text>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-12">
          <Text size="5" weight="bold" className="block text-[#1d1d1f] text-center leading-relaxed italic">
            Less admin. More conversations with the people who buy.
          </Text>
        </div>
      </div>
    </section>
  )
}
