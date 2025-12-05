import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Play, Bell } from "lucide-react";

export function VideoSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="video" className="py-20 md:py-28" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-6"
          >
            See the Ideas in Action
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            A short overview of my core concepts and speaking style.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="aspect-video bg-secondary rounded-2xl flex flex-col items-center justify-center border border-border/50">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <Play className="h-8 w-8 text-primary ml-1" />
            </div>
            <p className="text-lg font-serif font-medium text-foreground mb-2">
              Video Coming Soon
            </p>
            <p className="text-sm text-muted-foreground max-w-md text-center px-4">
              A short overview of my top concepts is on the way. Check back soon
              or subscribe below to be notified when it's ready.
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 mt-6 text-sm text-muted-foreground">
            <Bell className="h-4 w-4" />
            <span>Subscribe below to get notified when the video is live</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

