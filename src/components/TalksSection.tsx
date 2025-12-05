import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const talks = [
  {
    title: "Bending the Baseline",
    tagline: "Transform quick wins into lasting change",
    bullets: [
      "Why most improvement programs fail—and what actually works",
      "The science of baseline shifts vs. temporary spikes",
      "A practical framework for sustainable habit change",
      "Tools participants can apply immediately after the talk",
      "How to apply this to health habits, financial decisions, and stress management",
    ],
    audience: "Corporate teams, conferences, wellness events, leadership gatherings",
    format: "45–60 min keynote",
  },
  {
    title: "Build More Margin",
    tagline: "Quick wins that actually stick",
    bullets: [
      "The margin framework: health, wealth, stress, and why they're interconnected",
      "How to identify high-leverage changes that create lasting capacity",
      "Practical strategies participants can implement within 24 hours",
      "Why burnout prevention requires more than time management",
      "Building systems that support consistency without willpower",
    ],
    audience: "HR leaders, SHRM chapters, People Ops teams, corporate wellbeing programs",
    format: "45–60 min keynote or breakout",
  },
  {
    title: "Health, Wealth, Stress",
    tagline: "A 3-lane reset workshop",
    bullets: [
      "Guided assessment of current state across all three domains",
      "Identifying friction points and quick wins in each lane",
      "Building a personalized 30-day action plan",
      "Peer accountability frameworks",
    ],
    audience: "Leadership offsites, team retreats, professional development programs",
    format: "90 min – half-day workshop",
  },
];

export function TalksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="talks" className="py-20 md:py-28" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-6"
          >
            Signature Talks & Workshops
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Each session is customizable to your audience and outcomes, designed to deliver
            practical tools your audience can use immediately.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {talks.map((talk, index) => (
            <motion.div
              key={talk.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <Card className="h-full bg-card border-border/50 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <CardTitle className="font-serif text-xl">
                    {talk.title}
                  </CardTitle>
                  <p className="text-primary font-medium text-sm">
                    {talk.tagline}
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3 text-sm">
                      What Attendees Will Learn:
                    </h4>
                    <ul className="space-y-2">
                      {talk.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-border/50 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{talk.audience}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{talk.format}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center"
        >
          <Button
            size="lg"
            onClick={scrollToContact}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            Invite Me to Speak
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

