import { Heading, Text, Grid, Card } from "@radix-ui/themes"
import { SectionBadge } from "@/components/section-badge"

// TODO: unsourced draft numbers. Replace with real customer data before launch.
const metrics = [
  { value: "40%", label: "Less time on admin, data entry, and switching between tools" },
  { value: "2×", label: "More time talking to customers, not prepping to talk to them" },
  { value: "1.5×", label: "More accounts covered per rep, same headcount" },
  { value: "30%", label: "Fewer quotes and leads going cold" },
]

export function ProofSection() {
  return (
    <section id="proof" className="py-28 px-4 sm:px-6 lg:px-8 bg-[var(--sand-2)]">
      <div className="max-w-5xl mx-auto">
        <div className="pb-12">
          <SectionBadge>What changes for your team?</SectionBadge>
          <Heading size="8" weight="bold" className="tracking-tight">
            Reps spend their day with customers, not in software.
          </Heading>
        </div>

        <Grid columns={{ initial: "1", sm: "2", lg: "4" }} gap="5" className="mb-16">
          {metrics.map((metric) => (
            <Card key={metric.label} size="3">
              <Heading size="8" weight="bold" className="mb-2">
                {metric.value}
              </Heading>
              <Text size="2" color="gray">
                {metric.label}
              </Text>
            </Card>
          ))}
        </Grid>

        <div className="max-w-3xl">
          <blockquote className="pl-6 border-l-4 border-[var(--green-9)]">
            <Text size="4" className="text-[#1d1d1f] block mb-3 leading-relaxed">
              {/* TODO: sample quote for layout only. Replace with a real, approved customer quote before launch. */}
              &ldquo;My reps stopped losing track of quotes. They make their calls, the follow-ups happen, and I can see where every deal stands without chasing anyone.&rdquo; — Sales Manager, Midwest Industrial Supply
            </Text>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
