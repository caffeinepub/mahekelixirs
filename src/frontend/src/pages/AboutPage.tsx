import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Heart, Leaf, Sprout } from "lucide-react";
import { motion } from "motion/react";

const values = [
  {
    icon: Leaf,
    title: "100% Natural",
    desc: "Every ingredient is sourced from certified organic farms and sustainable wildcrafters.",
  },
  {
    icon: Heart,
    title: "Crafted with Care",
    desc: "Small-batch production ensures quality, freshness, and attention to every detail.",
  },
  {
    icon: Sprout,
    title: "Sustainably Made",
    desc: "We support regenerative agriculture and use eco-friendly packaging throughout.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="bg-sand py-14 text-center">
        <p className="text-xs tracking-widest uppercase text-accent font-sans mb-2">
          Who We Are
        </p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
          About MahekElixirs
        </h1>
      </div>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <img
              src="/assets/generated/about-story.dim_800x600.jpg"
              alt="Our Story"
              className="w-full rounded-sm object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="text-xs tracking-widest uppercase text-accent font-sans mb-3">
              Our Origin
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
              Rooted in Ancient Wisdom
            </h2>
            <p className="text-muted-foreground font-sans leading-relaxed mb-4">
              MahekElixirs was founded with one guiding belief: that nature
              provides everything we need to thrive. Drawing on centuries of
              Ayurvedic and Western herbalism traditions, our founder Mahek
              began formulating her first blends in a small kitchen, guided by
              her grandmother's recipes.
            </p>
            <p className="text-muted-foreground font-sans leading-relaxed mb-4">
              Today, MahekElixirs is a small but passionate team of herbalists,
              farmers, and wellness advocates. Every product we create is a love
              letter to the plant world — an invitation to slow down and
              reconnect with nature's rhythms.
            </p>
            <p className="text-muted-foreground font-sans leading-relaxed">
              We believe wellness should be accessible, honest, and deeply
              nourishing. That's why we never cut corners — on ingredients, on
              sourcing, or on the care that goes into every bottle and tin.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-sand py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Our Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-8 rounded-sm border border-border text-center"
                data-ocid={`about.card.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-full bg-green-dark flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {v.title}
                </h3>
                <p className="text-muted-foreground font-sans text-sm leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
            Ready to Begin Your Wellness Journey?
          </h2>
          <p className="text-muted-foreground font-sans mb-8">
            Browse our full collection and find the perfect botanical remedy for
            you.
          </p>
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-sans text-xs tracking-widest uppercase px-10"
            asChild
          >
            <Link to="/shop" data-ocid="about.primary_button">
              Shop Now
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
