import { Link } from "@tanstack/react-router";
import { Leaf } from "lucide-react";
import { SiFacebook, SiInstagram, SiPinterest } from "react-icons/si";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer className="bg-green-dark text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                <Leaf className="w-4 h-4 text-accent-foreground" />
              </div>
              <span className="font-serif text-lg font-semibold">
                MahekElixirs
              </span>
            </div>
            <p className="text-sm opacity-75 leading-relaxed">
              Handcrafted herbal remedies rooted in ancient wisdom, made for
              modern living.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href="https://instagram.com"
                className="opacity-70 hover:opacity-100 transition-opacity"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                className="opacity-70 hover:opacity-100 transition-opacity"
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
              <a
                href="https://pinterest.com"
                className="opacity-70 hover:opacity-100 transition-opacity"
                aria-label="Pinterest"
                target="_blank"
                rel="noreferrer"
              >
                <SiPinterest className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-sans text-xs tracking-widest uppercase mb-4 opacity-60">
              Shop
            </h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link
                  to="/shop"
                  className="hover:opacity-100 transition-opacity"
                  data-ocid="nav.link"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/shop"
                  className="hover:opacity-100"
                  data-ocid="nav.link"
                >
                  Herbal Teas
                </Link>
              </li>
              <li>
                <Link
                  to="/shop"
                  className="hover:opacity-100"
                  data-ocid="nav.link"
                >
                  Tinctures
                </Link>
              </li>
              <li>
                <Link
                  to="/shop"
                  className="hover:opacity-100"
                  data-ocid="nav.link"
                >
                  Wellness Elixirs
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-sans text-xs tracking-widest uppercase mb-4 opacity-60">
              Company
            </h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link
                  to="/about"
                  className="hover:opacity-100 transition-opacity"
                  data-ocid="nav.link"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:opacity-100 transition-opacity"
                  data-ocid="nav.link"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:opacity-100"
                  data-ocid="nav.link"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:opacity-100"
                  data-ocid="nav.link"
                >
                  Sustainability
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-xs tracking-widest uppercase mb-4 opacity-60">
              Contact
            </h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>hello@mahekelixirs.com</li>
              <li>Mon–Fri, 9am–5pm</li>
              <li>Free shipping over $50</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-2 text-xs opacity-60">
          <p>
            © {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              className="underline hover:opacity-100"
              target="_blank"
              rel="noreferrer"
            >
              caffeine.ai
            </a>
          </p>
          <p>MahekElixirs — Rooted in Nature, Crafted with Care</p>
        </div>
      </div>
    </footer>
  );
}
