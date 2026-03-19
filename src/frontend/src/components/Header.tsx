import { Badge } from "@/components/ui/badge";
import { Link, useLocation } from "@tanstack/react-router";
import { Leaf, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { totalItems, setIsOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: "/shop", label: "SHOP" },
    { to: "/about", label: "ABOUT" },
    { to: "/contact", label: "CONTACT" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-cream border-b border-sand shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
            data-ocid="nav.link"
          >
            <div className="w-9 h-9 rounded-full bg-green-dark flex items-center justify-center">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-serif text-lg md:text-xl font-semibold text-foreground tracking-tight">
              MahekElixirs
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-xs tracking-widest font-sans font-medium transition-colors hover:text-accent ${
                  location.pathname === link.to
                    ? "text-accent border-b-2 border-accent pb-0.5"
                    : "text-foreground"
                }`}
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="hidden md:flex items-center justify-center w-9 h-9 rounded-full hover:bg-sand transition-colors"
              aria-label="Search"
            >
              <Search className="w-4 h-4 text-foreground" />
            </button>
            <button
              type="button"
              className="relative flex items-center justify-center w-9 h-9 rounded-full hover:bg-sand transition-colors"
              aria-label="Cart"
              onClick={() => setIsOpen(true)}
              data-ocid="cart.open_modal_button"
            >
              <ShoppingBag className="w-5 h-5 text-foreground" />
              {totalItems > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-[10px] bg-accent text-accent-foreground border-0">
                  {totalItems}
                </Badge>
              )}
            </button>
            <button
              type="button"
              className="md:hidden flex items-center justify-center w-9 h-9"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-sand py-4 px-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm tracking-widest font-sans font-medium text-foreground hover:text-accent"
              onClick={() => setMenuOpen(false)}
              data-ocid="nav.link"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
