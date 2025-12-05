import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { User } from "lucide-react";

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 md:py-28 bg-secondary/50" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="order-2 md:order-1"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-6">
                About Me
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I teach this work because I've lived the yo-yo firsthand—chasing health goals
                  that didn't stick, managing money with short-term fixes, and trying to solve
                  stress with quick tactics that wore off.
                </p>
                <p>
                  What changed everything was shifting focus from peaks to baselines. Instead of
                  asking "How high can I go?" I started asking "What level can I maintain?" That
                  simple reframe unlocked sustainable progress across health, wealth, and stress.
                </p>
                <p>
                  Now I help organizations and individuals apply this same shift. My frameworks
                  are grounded in behavioral science, systems thinking, and real-world application.
                  I don't offer hype or transformation promises—just practical tools for lasting change.
                </p>
                <p>
                  My mission is to help people get off the improvement treadmill and build lives
                  with genuine margin.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="order-1 md:order-2 flex justify-center"
            >
              <div className="w-64 h-80 md:w-80 md:h-96 bg-muted rounded-2xl flex flex-col items-center justify-center border border-border/50">
                <div className="w-24 h-24 rounded-full bg-sage-light flex items-center justify-center mb-4">
                  <User className="h-12 w-12 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Photo placeholder
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

