"use client"

import { Heading, Text, Grid } from "@radix-ui/themes"
import { SectionBadge } from "@/components/section-badge"

export function PainSection() {
  // TODO: stats on this page are unsourced draft numbers. Replace with real data before launch.
  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 bg-[var(--sand-2)]">
      <div className="max-w-5xl mx-auto">
        {/* Two hero stats */}
        <div className="relative mb-14">
          <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-px bg-[var(--sand-5)]" />
          <Grid columns={{ initial: "1", sm: "2" }} gap="9">
            <div>
              <SectionBadge>The problem</SectionBadge>
              <Heading size="8" weight="bold" className="tracking-tight mb-4">
                Reps spend more time managing ongoing projects than following up on deals.
              </Heading>
              <Heading size="9" weight="bold" className="text-[#1d1d1f] mb-2">
                40%
              </Heading>
              <Text size="3" color="gray">
                of rep time goes to admin, paperwork, and CRM entry
              </Text>
            </div>
            <div>
              <Text
                size="1"
                weight="medium"
                className="uppercase tracking-[0.08em] block mb-3 invisible"
                aria-hidden="true"
              >
                placeholder
              </Text>
              <Heading size="8" weight="bold" className="tracking-tight mb-4">
                More than
              </Heading>
              <Heading size="9" weight="bold" className="text-[#1d1d1f] mb-2">
                6 hrs
              </Heading>
              <Text size="3" color="gray">
                per week chasing quotes, leads, and callbacks across email, spreadsheets, and the CRM
              </Text>
            </div>
          </Grid>
        </div>

      </div>
    </section>
  )
}
