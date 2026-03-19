import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import ProductCard from "../components/ProductCard";
import { useAllProducts } from "../hooks/useQueries";

const FALLBACK_PRODUCTS = [
  {
    id: 1n,
    name: "Calm & Clarity Herbal Tea",
    category: "Herbal Teas",
    description: "A soothing blend of chamomile, lavender, and lemon balm.",
    price: 1899n,
    stock: 50n,
  },
  {
    id: 2n,
    name: "Ashwagandha Root Tincture",
    category: "Tinctures",
    description: "Adaptogenic support for stress relief and vitality.",
    price: 2499n,
    stock: 30n,
  },
  {
    id: 3n,
    name: "Golden Milk Elixir",
    category: "Wellness Elixirs",
    description: "Turmeric-based warming elixir with black pepper and ginger.",
    price: 2199n,
    stock: 40n,
  },
];

export default function HomePage() {
  const { data: products, isLoading } = useAllProducts();
  const [email, setEmail] = useState("");

  const featuredProducts = (
    products && products.length > 0 ? products : FALLBACK_PRODUCTS
  ).slice(0, 3);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("You've joined our community!");
    setEmail("");
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-herbal.dim_1400x700.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-xl"
          >
            <p className="text-xs tracking-widest uppercase text-white/80 font-sans mb-4">
              Pure · Natural · Handcrafted
            </p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              Nature's Healing, <span className="italic">Bottled</span> for You
            </h1>
            <p className="text-white/85 font-sans text-base md:text-lg mb-8 leading-relaxed">
              Discover our collection of premium herbal teas, tinctures, and
              wellness elixirs — crafted from the finest botanicals.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-sans text-xs tracking-widest uppercase px-8"
                asChild
              >
                <Link to="/shop" data-ocid="hero.primary_button">
                  Shop Our Collection
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 font-sans text-xs tracking-widest uppercase px-8"
                asChild
              >
                <Link to="/about" data-ocid="hero.secondary_button">
                  Our Story <ChevronRight className="ml-1 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-widest uppercase text-accent font-sans mb-2">
            Featured Collection
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
            Curated for Wellness
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto font-sans">
            Each product is thoughtfully sourced from sustainable farms and
            crafted in small batches.
          </p>
        </motion.div>

        {isLoading ? (
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            data-ocid="products.loading_state"
          >
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-card rounded-sm h-80 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {featuredProducts.map((product, i) => (
              <motion.div
                key={product.id.toString()}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <ProductCard product={product} index={i + 1} />
              </motion.div>
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <Button
            variant="outline"
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-sans text-xs tracking-widest uppercase"
            asChild
          >
            <Link to="/shop" data-ocid="products.secondary_button">
              View All Products <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-sand py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="rounded-sm overflow-hidden"
            >
              <img
                src="/assets/generated/about-story.dim_800x600.jpg"
                alt="Our Story"
                className="w-full h-80 md:h-96 object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <p className="text-xs tracking-widest uppercase text-accent font-sans mb-2">
                About Us
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-5">
                Our Story
              </h2>
              <p className="text-muted-foreground font-sans leading-relaxed mb-4">
                MahekElixirs was born from a deep respect for the plant world
                and traditional herbalism. Our founder, inspired by generations
                of herbal wisdom, set out to make premium botanical remedies
                accessible to everyone.
              </p>
              <p className="text-muted-foreground font-sans leading-relaxed mb-8">
                Every blend is handcrafted in small batches using ethically
                sourced, organic herbs — honoring both the plant and the people
                who use them.
              </p>
              <Button
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-sans text-xs tracking-widest uppercase"
                asChild
              >
                <Link to="/about" data-ocid="about.primary_button">
                  Learn More
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
            Explore by Category
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto font-sans">
            Find the perfect herbal companion for your wellness journey.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              label: "Herbal Teas",
              img: "/assets/generated/category-teas.dim_600x400.jpg",
              desc: "Soothing botanical blends",
            },
            {
              label: "Tinctures",
              img: "/assets/generated/category-tinctures.dim_600x400.jpg",
              desc: "Concentrated plant extracts",
            },
            {
              label: "Wellness Elixirs",
              img: "/assets/generated/category-elixirs.dim_600x400.jpg",
              desc: "Daily vitality boosters",
            },
          ].map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative rounded-sm overflow-hidden group cursor-pointer"
              data-ocid={`categories.card.${i + 1}`}
            >
              <img
                src={cat.img}
                alt={cat.label}
                className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="font-sans text-xs tracking-widest uppercase text-white font-semibold mb-1">
                  {cat.label}
                </h3>
                <p className="text-white/70 text-xs font-sans">{cat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonial + Newsletter */}
      <section className="bg-sand py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Testimonial */}
            <div>
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="font-serif text-xl md:text-2xl text-foreground italic leading-relaxed mb-6">
                "MahekElixirs completely transformed my wellness routine. The
                Ashwagandha tincture has been a game-changer for my stress
                levels."
              </blockquote>
              <p className="font-sans text-sm text-muted-foreground">
                — Priya S., Verified Customer
              </p>
            </div>

            {/* Newsletter */}
            <div>
              <p className="text-xs tracking-widest uppercase text-accent font-sans mb-2">
                Newsletter
              </p>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-3">
                Join Our Community
              </h3>
              <p className="text-muted-foreground font-sans mb-6 text-sm leading-relaxed">
                Subscribe for herbal wisdom, seasonal recipes, and exclusive
                offers.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-cream border-border focus:border-accent flex-1"
                  data-ocid="newsletter.input"
                />
                <Button
                  type="submit"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-sans text-xs tracking-widest uppercase px-6"
                  data-ocid="newsletter.submit_button"
                >
                  Sign Up
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
