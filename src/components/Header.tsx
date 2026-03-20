import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BUSINESS } from "@/lib/seo";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Collections", href: "/collections" },
  { label: "Gold", href: "/gold-jewellery" },
  { label: "Silver", href: "/silver-jewellery" },
  { label: "Bridal", href: "/bridal-jewellery" },
  { label: "Wholesale", href: "/wholesale" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      {/* Top bar */}
      <div className="bg-charcoal text-primary-foreground text-xs py-1.5">
        <div className="container-jewel flex items-center justify-between">
          <span className="hidden sm:inline">{BUSINESS.address}</span>
          <span className="sm:hidden">Khade Bazaar, Belagavi</span>
          <a href={BUSINESS.phoneLink} className="flex items-center gap-1 hover:text-champagne transition-colors">
            <Phone className="w-3 h-3" />
            {BUSINESS.phone}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-jewel">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex flex-col leading-none">
            <span className="font-serif text-xl md:text-2xl font-semibold text-foreground tracking-tight">
              Samruddhi
            </span>
            <span className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-muted-foreground font-medium">
              Jewellers
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`px-3 py-2 text-sm font-medium transition-colors hover:text-accent ${
                  pathname === item.href ? "text-accent" : "text-foreground/80"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="gold" size="sm" asChild className="hidden md:inline-flex">
              <a href={BUSINESS.phoneLink}>Call Now</a>
            </Button>
            <button
              className="lg:hidden p-2 text-foreground"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="lg:hidden border-t border-border bg-background animate-fade-in">
          <nav className="container-jewel py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMenuOpen(false)}
                className={`px-3 py-2.5 text-sm font-medium rounded transition-colors ${
                  pathname === item.href ? "text-accent bg-secondary" : "text-foreground/80 hover:bg-secondary"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-3 border-t border-border mt-2">
              <Button variant="gold" size="sm" asChild className="flex-1">
                <a href={BUSINESS.phoneLink}>Call Now</a>
              </Button>
              <Button variant="whatsapp" size="sm" asChild className="flex-1">
                <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
