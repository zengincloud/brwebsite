import { Heading, Text, Grid, Card } from "@radix-ui/themes"
import { SectionBadge } from "@/components/section-badge"

const metrics = [
  { value: "[XX]%", label: "Less time on admin, data entry, and switching between tools [placeholder]" },
  { value: "[X]×", label: "More time talking to customers, not prepping to talk to them [placeholder]" },
  { value: "[X]×", label: "More accounts covered per rep, same headcount [placeholder]" },
  { value: "[XX]%", label: "Fewer quotes and leads going cold [placeholder]" },
]

export function ProofSection() {
  return (
    <section id="proof" className="py-28 px-4 sm:px-6 lg:px-8 bg-[var(--sand-2)]">
      <div className="max-w-5xl mx-auto">
        <SectionBadge>What changes for your team?</SectionBadge>
        <Heading size="8" weight="bold" className="tracking-tight mb-14">
          Reps spend their day with customers, not in software.
        </Heading>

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
              &ldquo;[Customer quote goes here: a sales manager or owner at a manufacturer, distributor, or field services company.]&rdquo; — [Name], [Title], [Company]
            </Text>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
