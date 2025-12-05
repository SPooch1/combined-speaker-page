import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, RefreshCw, TrendingUp, Activity, DollarSign, Brain } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    icon: Target,
    number: "01",
    title: "Find Your Baseline",
    description:
      "Identify where you really are—not where you think you should be. This honest assessment reveals the patterns that keep pulling you back.",
  },
  {
    icon: RefreshCw,
    number: "02",
    title: "Remove Friction First",
    description:
      "Before adding new habits, eliminate what's working against you. Small systemic changes create disproportionate results.",
  },
  {
    icon: TrendingUp,
    number: "03",
    title: "Lock It In",
    description:
      "Transform new behaviors into your new normal. This is where quick wins become lasting change—your baseline bends upward.",
  },
];

const domains = [
  {
    icon: Activity,
    title: "Health",
    description: "Build sustainable energy through consistent habits, not extreme measures.",
  },
  {
    icon: DollarSign,
    title: "Wealth",
    description: "Create financial margin through small, strategic decisions that compound.",
  },
  {
    icon: Brain,
    title: "Stress",
    description: "Build capacity to handle pressure through better systems, not more willpower.",
  },
];

export function FrameworkSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="framework" className="py-20 md:py-28 bg-sage-light" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-6"
          >
            The Bending the Baseline Framework
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            A practical approach to making change stick—across health, wealth, and stress.
          </motion.p>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                className="relative"
              >
                <Card className="bg-background h-full">
                  <CardContent className="p-8 text-center">
                    <div className="text-xs font-semibold text-primary tracking-widest mb-4">
                      {step.number}
                    </div>
                    <div className="w-16 h-16 rounded-full bg-sage-light border-2 border-primary/20 flex items-center justify-center mx-auto mb-6">
                      <step.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold mb-4">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-2xl font-serif font-semibold text-foreground mb-8 text-center"
          >
            Applied Across Three Domains
          </motion.h3>
          <div className="grid md:grid-cols-3 gap-6">
            {domains.map((domain, index) => (
              <motion.div
                key={domain.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-full bg-background border-2 border-primary/20 flex items-center justify-center mx-auto mb-4">
                  <domain.icon className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">{domain.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {domain.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

