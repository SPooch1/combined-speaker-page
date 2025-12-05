import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2 } from "lucide-react";

const outcomes = [
  "Clear next steps participants can apply within 24 hours",
  "A shared language for sustainable habit change across your team",
  "Reduced overwhelm through practical prioritization frameworks",
  "Increased awareness of the forces that make change stick or fade",
  "Actionable strategies that don't require heroic willpower",
  "A shift from short-term motivation to long-term systems thinking",
];

export function OutcomesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-28" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-6">
              What Your Team Will Gain
            </h2>
            <p className="text-lg text-muted-foreground">
              Realistic outcomes you can expect from every session—not just inspiration, but tangible value.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {outcomes.map((outcome, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 + index * 0.08 }}
                className="flex items-start gap-3 p-4 bg-card rounded-lg border border-border/50"
              >
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">{outcome}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

