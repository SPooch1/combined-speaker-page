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
    <section id="framework" className="py-24 md:py-32 bg-gradient-to-b from-background to-sage-light/40" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            The Bending the Baseline Framework
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed"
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
                className="relative group"
              >
                <Card className="bg-white h-full border border-border/60 shadow-soft hover:shadow-soft-lg transition-all duration-300 transform hover:-translate-y-1 rounded-2xl overflow-hidden">
                  <CardContent className="p-8 text-center">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-sage/10 text-xs font-bold text-sage-dark tracking-widest mb-5">
                      STEP {step.number}
                    </div>
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-sage/20 to-sage/5 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <step.icon className="h-9 w-9 text-sage-dark" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold mb-4 text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-base leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-12 text-center"
          >
            Applied Across Three Domains
          </motion.h3>
          <div className="grid md:grid-cols-3 gap-8">
            {domains.map((domain, index) => (
              <motion.div
                key={domain.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className="text-center bg-white rounded-2xl p-8 shadow-soft hover:shadow-soft-lg transition-all duration-300 transform hover:-translate-y-1 border border-border/50"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sage/20 to-sage/5 flex items-center justify-center mx-auto mb-5">
                  <domain.icon className="h-7 w-7 text-sage-dark" />
                </div>
                <h4 className="font-serif font-bold text-xl text-foreground mb-3">{domain.title}</h4>
                <p className="text-base text-muted-foreground leading-relaxed">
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

