import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Users2, TrendingUp, Heart } from "lucide-react";

export function SHRMSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 border-t border-border/50" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="bg-sage-light rounded-2xl p-8 md:p-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="h-6 w-6 text-primary" />
              <h3 className="text-xl md:text-2xl font-serif font-semibold text-foreground">
                For SHRM & HR Leaders
              </h3>
            </div>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              Build More Margin isn't just personal development—it's a strategic framework
              for addressing the interconnected challenges your employees face in health,
              financial wellness, and workplace stress. When your people struggle with these
              fundamentals, productivity suffers, engagement drops, and retention becomes a challenge.
            </p>

            <div className="grid sm:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <Users2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-foreground text-sm mb-1">
                    Employee Wellbeing
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Practical frameworks for sustainable health and stress management
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-foreground text-sm mb-1">
                    Productivity
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Create margin that boosts focus without burnout
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Heart className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-foreground text-sm mb-1">
                    Engagement
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Tools that employees actually use beyond the session
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

