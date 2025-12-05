import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Wallet, Brain } from "lucide-react";

const issues = [
  {
    icon: Heart,
    area: "Health",
    problem: "Diets work for weeks, then fade. Energy dips. Old patterns return.",
  },
  {
    icon: Wallet,
    area: "Wealth",
    problem: "Budgets feel great at first—then life happens and savings stall.",
  },
  {
    icon: Brain,
    area: "Stress",
    problem: "Meditation apps get abandoned. Overwhelm creeps back in.",
  },
];

export function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-28 bg-secondary/50" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-6"
          >
            The quick-win trap
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            Your team starts strong. They commit to the new health plan, the budgeting app,
            the stress management workshop. Results come fast. Then life happens. The gains fade.
            Motivation drops. And everyone's back where they started—often feeling worse than before.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {issues.map((issue, index) => (
            <motion.div
              key={issue.area}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-full bg-sage-light flex items-center justify-center mx-auto mb-4">
                <issue.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">
                {issue.area}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{issue.problem}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

