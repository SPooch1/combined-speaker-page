import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MessageSquare, PhoneCall, CalendarCheck } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Inquiry",
    description: "Share your event details, audience, and goals. I'll respond promptly to confirm initial fit.",
  },
  {
    icon: PhoneCall,
    title: "15-min Fit Call",
    description: "We'll connect to discuss your specific needs and how I can best serve your audience.",
  },
  {
    icon: CalendarCheck,
    title: "Confirm & Customize",
    description: "Finalize format, outcomes, and logistics. I'll customize the content to match your objectives.",
  },
];

export function BookingProcess() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-serif font-semibold text-foreground mb-2">
            How Booking Works
          </h2>
          <p className="text-muted-foreground">
            A simple, straightforward process.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 + index * 0.15 }}
                className="flex-1 flex flex-col items-center text-center"
              >
                <div className="relative">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-semibold flex items-center justify-center">
                    {index + 1}
                  </div>
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground max-w-[200px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

