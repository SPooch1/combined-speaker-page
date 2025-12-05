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
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [message, setMessage] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // HubSpot Forms API submission
      const response = await fetch(
        `https://api.hsforms.com/submissions/v3/integration/submit/${import.meta.env.VITE_HUBSPOT_PORTAL_ID}/${import.meta.env.VITE_HUBSPOT_FORM_ID}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fields: [
              {
                name: 'firstname',
                value: firstName,
              },
              {
                name: 'lastname',
                value: lastName,
              },
              {
                name: 'email',
                value: email,
              },
              {
                name: 'message',
                value: message,
              },
            ],
          }),
        }
      );

      if (response.ok) {
        alert("Thank you! I'll be in touch within 2 business days.");
        setEmail("");
        setFirstName("");
        setLastName("");
        setMessage("");
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert("Sorry, there was an error submitting the form. Please try again or email directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend
    alert("Subscribed! You'll be notified when the mini guide is released.");
    setNewsletterEmail("");
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-gradient-to-b from-background to-sage-light/30" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="bg-white p-10 rounded-2xl shadow-soft-lg border border-border/60"
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
                Check Availability
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Tell me about your event and I'll get back to you within 2
                business days.
              </p>

              <form onSubmit={handleInquiry} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder="First name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    className="bg-background h-12 border-border/60 rounded-lg"
                  />
                  <Input
                    placeholder="Last name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    className="bg-background h-12 border-border/60 rounded-lg"
                  />
                </div>
                <Input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-background h-12 border-border/60 rounded-lg"
                />
                <Textarea
                  placeholder="Tell me about your event—date, audience, goals..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  className="bg-background resize-none border-border/60 rounded-lg"
                />
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-sage-dark to-sage hover:from-sage hover:to-sage-dark text-white text-lg h-12 shadow-soft hover:shadow-lg transition-all duration-300 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Inquiry"}
                  <ArrowRight className="ml-2 h-5 w-5" />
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
              <Card className="bg-gradient-to-br from-sage-light/50 to-sage-light/20 border border-sage/20 flex-1 shadow-soft-lg rounded-2xl">
                <CardContent className="p-10 flex flex-col justify-center h-full">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sage/20 to-sage/5 flex items-center justify-center mb-6">
                    <Mail className="h-7 w-7 text-sage-dark" />
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-foreground mb-4">
                    Get the Mini Guide
                  </h3>
                  <p className="text-base text-muted-foreground mb-2 leading-relaxed">
                    Sign up to receive the "Bending the Baseline" mini guide
                    when it's released—plus occasional updates on new talks and
                    resources.
                  </p>
                  <p className="text-sm text-muted-foreground/70 mb-8">
                    (Mini guide coming soon)
                  </p>

                  <form onSubmit={handleNewsletter} className="space-y-4">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      required
                      className="bg-white h-12 border-border/60 rounded-lg"
                    />
                    <Button
                      type="submit"
                      variant="outline"
                      className="w-full border-2 border-sage-dark/30 hover:bg-sage-dark/10 hover:border-sage-dark text-sage-dark font-semibold h-12 rounded-lg"
                    >
                      <Send className="mr-2 h-5 w-5" />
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

