import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

export function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend
    alert("Thank you! I'll be in touch within 2 business days.");
    setEmail("");
    setName("");
    setMessage("");
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend
    alert("Subscribed! You'll be notified when the mini guide is released.");
    setNewsletterEmail("");
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-secondary/50" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
                Check Availability
              </h2>
              <p className="text-muted-foreground mb-8">
                Tell me about your event and I'll get back to you within 2
                business days.
              </p>

              <form onSubmit={handleInquiry} className="space-y-4">
                <Input
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="bg-background"
                />
                <Input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-background"
                />
                <Textarea
                  placeholder="Tell me about your event—date, audience, goals..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={4}
                  className="bg-background resize-none"
                />
                <Button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  Send Inquiry
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </motion.div>

            {/* Newsletter Signup */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col"
            >
              <Card className="bg-background border-border/50 flex-1">
                <CardContent className="p-8 flex flex-col justify-center h-full">
                  <div className="w-14 h-14 rounded-full bg-sage-light flex items-center justify-center mb-6">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-foreground mb-4">
                    Get the Mini Guide
                  </h3>
                  <p className="text-muted-foreground mb-2">
                    Sign up to receive the "Bending the Baseline" mini guide
                    when it's released—plus occasional updates on new talks and
                    resources.
                  </p>
                  <p className="text-xs text-muted-foreground/70 mb-6">
                    (Mini guide coming soon)
                  </p>

                  <form onSubmit={handleNewsletter} className="space-y-3">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      required
                      className="bg-secondary/50"
                    />
                    <Button
                      type="submit"
                      variant="outline"
                      className="w-full border-primary/30 hover:bg-primary/5 text-foreground"
                    >
                      <Send className="mr-2 h-4 w-4" />
                      Subscribe
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

