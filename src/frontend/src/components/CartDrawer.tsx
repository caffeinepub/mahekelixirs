import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    removeFromCart,
    updateQuantity,
    totalPrice,
    clearCart,
  } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent
        className="w-full sm:max-w-md flex flex-col bg-cream"
        data-ocid="cart.sheet"
      >
        <SheetHeader>
          <SheetTitle className="font-serif text-xl text-foreground flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            Your Cart
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div
            className="flex-1 flex flex-col items-center justify-center gap-4"
            data-ocid="cart.empty_state"
          >
            <ShoppingBag className="w-16 h-16 text-muted-foreground opacity-30" />
            <p className="text-muted-foreground font-sans text-sm">
              Your cart is empty
            </p>
            <Button
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
              onClick={() => setIsOpen(false)}
              asChild
            >
              <Link to="/shop" data-ocid="cart.secondary_button">
                Continue Shopping
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {items.map((item, idx) => (
                <div
                  key={item.product.id.toString()}
                  className="flex gap-3"
                  data-ocid={`cart.item.${idx + 1}`}
                >
                  <div
                    className="w-16 h-16 rounded-sm flex-shrink-0"
                    style={{
                      background: getCategoryGradient(item.product.category),
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-sans font-medium text-sm text-foreground truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {item.product.category}
                    </p>
                    <p className="text-sm font-semibold text-accent mt-1">
                      ${(Number(item.product.price) / 100).toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="w-6 h-6 rounded-full border border-border flex items-center justify-center hover:bg-sand transition-colors"
                        data-ocid={`cart.toggle.${idx + 1}`}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="w-6 h-6 rounded-full border border-border flex items-center justify-center hover:bg-sand transition-colors"
                        data-ocid={`cart.toggle.${idx + 1}`}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors p-1"
                    data-ocid={`cart.delete_button.${idx + 1}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <Separator />

            <div className="pt-4 space-y-3">
              <div className="flex justify-between font-sans text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold text-foreground">
                  ${(totalPrice / 100).toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Shipping calculated at checkout
              </p>
              <Button
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-sans text-xs tracking-widest uppercase"
                data-ocid="cart.primary_button"
              >
                Proceed to Checkout
              </Button>
              <Button
                variant="ghost"
                className="w-full text-xs text-muted-foreground"
                onClick={clearCart}
                data-ocid="cart.delete_button"
              >
                Clear Cart
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function getCategoryGradient(category: string) {
  const map: Record<string, string> = {
    "Herbal Teas": "linear-gradient(135deg, #4a7c59, #8bc34a)",
    Tinctures: "linear-gradient(135deg, #6d4c41, #a1887f)",
    "Wellness Elixirs": "linear-gradient(135deg, #2e7d32, #558b2f)",
  };
  return map[category] ?? "linear-gradient(135deg, #4a7c59, #8bc34a)";
}
