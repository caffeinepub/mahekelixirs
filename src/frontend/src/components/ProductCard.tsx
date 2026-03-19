import { Button } from "@/components/ui/button";
import { ShoppingBag, Star } from "lucide-react";
import type { Product } from "../backend.d";
import { useCart } from "../context/CartContext";

const PRODUCT_IMAGES: Record<string, string> = {
  "Herbal Teas": "/assets/generated/product-herbal-tea.dim_600x600.jpg",
  Tinctures: "/assets/generated/product-tincture.dim_600x600.jpg",
  "Wellness Elixirs": "/assets/generated/product-elixir.dim_600x600.jpg",
};

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 1 }: ProductCardProps) {
  const { addToCart } = useCart();
  const imgSrc =
    PRODUCT_IMAGES[product.category] ?? PRODUCT_IMAGES["Herbal Teas"];
  const price = (Number(product.price) / 100).toFixed(2);
  const rating = 4.5 + (Number(product.id) % 5) * 0.1;

  return (
    <div
      className="bg-card rounded-sm overflow-hidden group border border-border"
      data-ocid={`products.item.${index}`}
    >
      <div className="relative overflow-hidden aspect-square">
        <img
          src={imgSrc}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider font-sans mb-1">
          {product.category}
        </p>
        <h3 className="font-serif text-base font-semibold text-foreground mb-2 leading-snug">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mb-3">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              className={`w-3 h-3 ${s <= Math.floor(rating) ? "fill-accent text-accent" : "text-border"}`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">
            ({rating.toFixed(1)})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-serif text-lg font-semibold text-foreground">
            ${price}
          </span>
          <Button
            size="sm"
            className="bg-accent text-accent-foreground hover:bg-accent/90 text-xs tracking-widest uppercase font-sans"
            onClick={() => addToCart(product)}
            data-ocid={`products.primary_button.${index}`}
          >
            <ShoppingBag className="w-3 h-3 mr-1" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
