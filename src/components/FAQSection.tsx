import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What topics do you cover?",
    answer:
      "I focus on sustainable change in health, wealth, and stress management. My core framework—Bending the Baseline—helps audiences move beyond quick wins to lasting transformation. For corporate and HR audiences, I also offer Build More Margin, which ties these principles to employee wellbeing and productivity.",
  },
  {
    question: "What formats do you offer?",
    answer:
      "I offer keynote presentations (45–60 minutes), breakout sessions, and interactive workshops (90 minutes to half-day). Virtual sessions are also available with the same level of engagement and interaction.",
  },
  {
    question: "What audience sizes work best?",
    answer:
      "I've worked with groups ranging from intimate leadership teams of 15-20 to larger conference audiences of several hundred. The content adapts well to different sizes—smaller groups allow for more interaction, while larger audiences benefit from the keynote format.",
  },
  {
    question: "Can you customize content for our audience?",
    answer:
      "Absolutely. Every session is tailored to your audience. I research your organization, incorporate relevant examples, and align content with your specific goals. You'll receive a pre-event consultation to ensure the right fit.",
  },
  {
    question: "Do you travel for events?",
    answer:
      "Yes, I'm available for in-person events anywhere in the continental United States and happy to travel. Virtual presentations are also available for teams that prefer remote delivery.",
  },
  {
    question: "What is your pricing?",
    answer:
      "Pricing is available upon request and depends on the format, customization, and travel requirements. I'm happy to discuss budget parameters during our initial conversation.",
  },
  {
    question: "What's your policy on recording sessions?",
    answer:
      "Recording policies are flexible and determined on a case-by-case basis. Some organizations prefer to record for internal training purposes, which we can accommodate with prior agreement.",
  },
  {
    question: "What materials do participants receive?",
    answer:
      "Attendees receive practical takeaway guides and frameworks they can apply immediately. For workshops, participants leave with personalized action plans. Digital resources can be provided for ongoing reference.",
  },
];

export function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" className="py-20 md:py-28" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about working together.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

