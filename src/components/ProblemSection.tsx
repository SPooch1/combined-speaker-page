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
    <section className="py-24 md:py-32 bg-gradient-to-b from-sage-light/30 to-background" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            The quick-win trap
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed"
          >
            Your team starts strong. They commit to the new health plan, the budgeting app,
            the stress management workshop. Results come fast. Then life happens. The gains fade.
            Motivation drops. And everyone's back where they started—often feeling worse than before.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {issues.map((issue, index) => (
            <motion.div
              key={issue.area}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="text-center bg-white rounded-2xl p-8 shadow-soft hover:shadow-soft-lg transition-all duration-300 transform hover:-translate-y-1 border border-border/50"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sage/20 to-sage/5 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                <issue.icon className="h-7 w-7 text-sage-dark" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-foreground">
                {issue.area}
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed">{issue.problem}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

