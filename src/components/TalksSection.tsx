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
    <section id="talks" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Signature Talks & Workshops
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed"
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
              <Card className="h-full bg-white border border-border/60 hover:shadow-soft-lg transition-all duration-300 transform hover:-translate-y-1 rounded-2xl overflow-hidden">
                <CardHeader className="pb-4 bg-gradient-to-br from-sage-light/40 to-transparent">
                  <CardTitle className="font-serif text-2xl font-bold text-foreground">
                    {talk.title}
                  </CardTitle>
                  <p className="text-sage-dark font-semibold text-base mt-2">
                    {talk.tagline}
                  </p>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div>
                    <h4 className="font-bold text-foreground mb-4 text-sm uppercase tracking-wide">
                      What Attendees Will Learn:
                    </h4>
                    <ul className="space-y-3">
                      {talk.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground flex items-start gap-3 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-sage-dark mt-2 flex-shrink-0" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-border/60 space-y-3">
                    <div className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Users className="h-5 w-5 text-sage-dark flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{talk.audience}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm font-semibold text-foreground">
                      <Clock className="h-5 w-5 text-sage-dark flex-shrink-0" />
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
          className="text-center mt-12"
        >
          <Button
            size="lg"
            onClick={scrollToContact}
            className="bg-gradient-to-r from-sage-dark to-sage hover:from-sage hover:to-sage-dark text-white text-lg px-10 py-6 h-auto shadow-soft-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 rounded-xl font-semibold"
          >
            Invite Me to Speak
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

