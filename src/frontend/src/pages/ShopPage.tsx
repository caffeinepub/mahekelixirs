import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "motion/react";
import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { useProductsByCategory } from "../hooks/useQueries";

const CATEGORIES = ["All", "Herbal Teas", "Tinctures", "Wellness Elixirs"];

const FALLBACK_ALL = [
  {
    id: 1n,
    name: "Calm & Clarity Herbal Tea",
    category: "Herbal Teas",
    description: "Soothing chamomile and lavender blend.",
    price: 1899n,
    stock: 50n,
  },
  {
    id: 2n,
    name: "Ashwagandha Root Tincture",
    category: "Tinctures",
    description: "Adaptogenic support for vitality.",
    price: 2499n,
    stock: 30n,
  },
  {
    id: 3n,
    name: "Golden Milk Elixir",
    category: "Wellness Elixirs",
    description: "Warming turmeric-based elixir.",
    price: 2199n,
    stock: 40n,
  },
  {
    id: 4n,
    name: "Tulsi Holy Basil Tea",
    category: "Herbal Teas",
    description: "Sacred adaptogen for mental clarity.",
    price: 1699n,
    stock: 60n,
  },
  {
    id: 5n,
    name: "Valerian Sleep Tincture",
    category: "Tinctures",
    description: "Gentle sleep support formula.",
    price: 2299n,
    stock: 25n,
  },
  {
    id: 6n,
    name: "Immune Boost Elixir",
    category: "Wellness Elixirs",
    description: "Elderberry and echinacea daily shield.",
    price: 2599n,
    stock: 35n,
  },
  {
    id: 7n,
    name: "Peppermint Digest Tea",
    category: "Herbal Teas",
    description: "Refreshing digestive support blend.",
    price: 1599n,
    stock: 70n,
  },
  {
    id: 8n,
    name: "Milk Thistle Liver Tincture",
    category: "Tinctures",
    description: "Detox and liver wellness support.",
    price: 2699n,
    stock: 20n,
  },
  {
    id: 9n,
    name: "Energy & Focus Elixir",
    category: "Wellness Elixirs",
    description: "Ginseng and rhodiola vitality blend.",
    price: 2799n,
    stock: 28n,
  },
];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { data: products, isLoading } = useProductsByCategory(activeCategory);

  const displayProducts =
    products && products.length > 0
      ? products
      : FALLBACK_ALL.filter(
          (p) => activeCategory === "All" || p.category === activeCategory,
        );

  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <div className="bg-sand py-14 text-center">
        <p className="text-xs tracking-widest uppercase text-accent font-sans mb-2">
          Our Collection
        </p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
          Shop All Products
        </h1>
        <p className="text-muted-foreground mt-3 font-sans max-w-md mx-auto">
          Small-batch, ethically sourced botanical remedies for mind, body, and
          spirit.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Tabs */}
        <Tabs defaultValue="All" onValueChange={setActiveCategory}>
          <TabsList className="bg-sand mb-8 flex flex-wrap h-auto gap-1">
            {CATEGORIES.map((cat) => (
              <TabsTrigger
                key={cat}
                value={cat}
                className="font-sans text-xs tracking-widest uppercase data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
                data-ocid="shop.tab"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>

          {CATEGORIES.map((cat) => (
            <TabsContent key={cat} value={cat}>
              {isLoading ? (
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  data-ocid="shop.loading_state"
                >
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className="bg-card rounded-sm h-80 animate-pulse"
                    />
                  ))}
                </div>
              ) : displayProducts.length === 0 ? (
                <div className="text-center py-20" data-ocid="shop.empty_state">
                  <p className="text-muted-foreground font-sans">
                    No products found in this category.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayProducts.map((product, i) => (
                    <motion.div
                      key={product.id.toString()}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.06 }}
                    >
                      <ProductCard product={product} index={i + 1} />
                    </motion.div>
                  ))}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </main>
  );
}
