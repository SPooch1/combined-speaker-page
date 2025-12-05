import { motion } from "framer-motion";
import { ArrowRight, Play, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const credibilityPoints = [
  "Evidence-informed frameworks",
  "Practical tools participants use immediately",
  "Designed for sustainable change",
];

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-16 md:pt-24 md:pb-24 bg-gradient-to-br from-sage-light via-secondary/20 to-background overflow-hidden"
    >
      {/* Decorative gradient blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sage/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-6"
          >
            <div className="px-4 py-2 rounded-full bg-gradient-to-r from-sage/10 to-sage/5 border border-sage/20">
              <p className="text-sm font-semibold tracking-wide text-sage-dark">
                Speaker & Workshop Facilitator
              </p>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground leading-[1.1] mb-8 text-balance"
          >
            Help your people build habits that{" "}
            <span className="bg-gradient-to-r from-sage-dark to-sage bg-clip-text text-transparent">
              actually last
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground/90 mb-12 max-w-3xl mx-auto text-balance leading-relaxed font-light"
          >
            I help HR leaders, teams, and conference audiences escape the yo-yo
            cycle in health, wealth, and stress—so quick wins become lasting
            change.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection("#contact")}
              className="bg-gradient-to-r from-sage-dark to-sage hover:from-sage hover:to-sage-dark text-white text-lg px-10 py-6 h-auto shadow-soft-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 rounded-xl font-semibold"
            >
              Check Availability
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("#video")}
              className="text-lg px-10 py-6 h-auto border-2 border-foreground/15 hover:bg-sage/5 hover:border-sage/40 transition-all duration-300 rounded-xl font-semibold"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch My Ideas
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6 sm:gap-10 justify-center items-center"
          >
            {credibilityPoints.map((point, index) => (
              <div key={index} className="flex items-center gap-2.5 group">
                <div className="p-1 rounded-full bg-sage/10 group-hover:bg-sage/20 transition-colors duration-300">
                  <CheckCircle className="h-5 w-5 text-sage-dark flex-shrink-0" />
                </div>
                <span className="text-sm font-medium text-foreground/80">{point}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

