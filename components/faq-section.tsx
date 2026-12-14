import { Heading, Text } from "@radix-ui/themes"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What makes you different from the other tools?",
    answer: "We're focused on manufacturing and industrial sales, which means we build for how your reps actually sell: phone calls, quotes, long follow-up cycles, and repeat customers. Most sales tools are built for software companies and tech startups, and it shows. boilerroom puts calling, follow-ups, and notes in one place, works with the CRM you already have, and doesn't ask your reps to learn a pile of new software.",
  },
  {
    question: "What do \"prospecting\" and \"sequencing\" mean?",
    answer: "Prospecting is finding the right contacts at the companies you want to sell to. Sequencing is a set of follow-ups (calls, emails, LinkedIn messages) scheduled in order, so no lead or quote goes quiet.",
  },
  {
    question: "Is boilerroom replacing our CRM?",
    answer: "No. Keep Salesforce, HubSpot, or whatever you use today. boilerroom sits alongside it and fills it in for your reps, so there's no extra data entry.",
  },
  {
    question: "Does this automate outreach or messaging?",
    answer: "No. Reps still sell. boilerroom handles the busywork around it: reminders, lookups, and logging.",
  },
  {
    question: "How long does setup take?",
    answer: "Fast. No heavy implementation or drawn-out onboarding.",
  },
  {
    question: "Is this rigid or customizable?",
    answer: "Workflows are standardized — messaging and ICPs are not.",
  },
  {
    question: "Who is this best for?",
    answer: "Anyone who handles customer calls, sales, and business at manufacturers, industrial suppliers, distributors, and field services companies: inside and outside reps, and the sales managers and revenue leaders who run them.",
  },
  {
    question: "Where does your contact data come from?",
    answer: "boilerroom uses waterfall enrichment across 30+ data providers and 1B+ profiles. If one provider doesn't have a prospect's email or direct dial, it automatically tries the next, so you rarely hit a dead end.",
  },
  {
    question: "Does this work with our CRM?",
    answer: "Yes. boilerroom integrates with HubSpot and Salesforce. Calls, notes, and outcomes sync to your CRM automatically, with no manual logging.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-28 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-3xl mx-auto">
        <Text
          size="1"
          weight="medium"
          className="uppercase tracking-[0.08em] text-[var(--sand-11)] block mb-3"
        >
          Common questions
        </Text>
        <Heading size="8" weight="bold" className="tracking-tight mb-12">
          Frequently Asked Questions
        </Heading>

        <Accordion type="single" collapsible className="w-full divide-y divide-[var(--sand-5)]">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-[var(--sand-5)]">
              <AccordionTrigger className="text-left text-[#1d1d1f] hover:text-[#1d1d1f] hover:no-underline font-medium">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[var(--sand-11)]">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
