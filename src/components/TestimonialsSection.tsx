import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Quote, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const placeholderTestimonials = [
  {
    quote: "[Placeholder: Testimonial coming soon]",
    name: "Name",
    role: "Title, Company",
  },
  {
    quote: "[Placeholder: Testimonial coming soon]",
    name: "Name",
    role: "Title, Company",
  },
  {
    quote: "[Placeholder: Testimonial coming soon]",
    name: "Name",
    role: "Title, Company",
  },
];

export function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-sage-light/40 to-background" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Testimonials
          </h2>
          <p className="text-lg text-muted-foreground">Coming soon</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {placeholderTestimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            >
              <Card className="h-full bg-white border border-border/60 shadow-soft hover:shadow-soft-lg transition-all duration-300 rounded-2xl">
                <CardContent className="p-8">
                  <div className="mb-6">
                    <Quote className="h-10 w-10 text-sage/30" />
                  </div>
                  <p className="text-muted-foreground italic mb-8 text-base leading-relaxed">
                    {testimonial.quote}
                  </p>
                  <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sage/20 to-sage/5 flex items-center justify-center flex-shrink-0">
                      <User className="h-6 w-6 text-sage-dark" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground text-base">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

