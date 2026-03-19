import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Leaf, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

export default function ContactPage() {
  const { actor } = useActor();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setIsSubmitting(true);
    try {
      if (actor) {
        await actor.addContactMessage(form.name, form.email, form.message);
      }
      toast.success("Message sent! We'll be in touch soon.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="bg-sand py-14 text-center">
        <p className="text-xs tracking-widest uppercase text-accent font-sans mb-2">
          Get in Touch
        </p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
          Contact Us
        </h1>
        <p className="text-muted-foreground mt-3 font-sans">
          We'd love to hear from you.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
              Let's Connect
            </h2>
            <p className="text-muted-foreground font-sans leading-relaxed mb-8">
              Whether you have a question about our products, need help finding
              the right remedy, or simply want to share your wellness story —
              we're here for it.
            </p>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-green-dark flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-sans font-medium text-foreground">Email</p>
                  <p className="text-muted-foreground text-sm">
                    hello@mahekelixirs.com
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-green-dark flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-sans font-medium text-foreground">
                    Response Time
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Within 24–48 business hours
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-green-dark flex items-center justify-center flex-shrink-0">
                  <Leaf className="w-4 h-4 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-sans font-medium text-foreground">
                    Wholesale Inquiries
                  </p>
                  <p className="text-muted-foreground text-sm">
                    wholesale@mahekelixirs.com
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
              data-ocid="contact.panel"
            >
              <div>
                <Label
                  htmlFor="name"
                  className="text-xs tracking-wider uppercase font-sans text-muted-foreground"
                >
                  Name
                </Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="Your full name"
                  className="mt-1 bg-card border-border focus:border-accent"
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <Label
                  htmlFor="email"
                  className="text-xs tracking-wider uppercase font-sans text-muted-foreground"
                >
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  placeholder="your@email.com"
                  className="mt-1 bg-card border-border focus:border-accent"
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <Label
                  htmlFor="message"
                  className="text-xs tracking-wider uppercase font-sans text-muted-foreground"
                >
                  Message
                </Label>
                <Textarea
                  id="message"
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  placeholder="How can we help you?"
                  rows={5}
                  className="mt-1 bg-card border-border focus:border-accent resize-none"
                  data-ocid="contact.textarea"
                />
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-sans text-xs tracking-widest uppercase"
                data-ocid="contact.submit_button"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
