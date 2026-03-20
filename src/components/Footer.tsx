import { Link } from "react-router-dom";
import { Phone, MapPin, Clock } from "lucide-react";
import { BUSINESS } from "@/lib/seo";

const Footer = () => (
  <footer className="bg-charcoal text-primary-foreground">
    <div className="container-jewel py-16 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        {/* Brand */}
        <div className="lg:col-span-1">
          <h3 className="text-2xl font-serif font-semibold text-champagne mb-4">Samruddhi Jewellers</h3>
          <p className="text-sm text-primary-foreground/70 leading-relaxed mb-6">
            Belagavi's trusted destination for exquisite gold and silver jewellery since over 16 years. 
            Visit our showroom at Khade Bazaar.
          </p>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <a href={BUSINESS.phoneLink} className="flex items-center gap-2 hover:text-champagne transition-colors">
              <Phone className="w-4 h-4 text-muted-gold" /> {BUSINESS.phone}
            </a>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 text-muted-gold flex-shrink-0" />
              <span>{BUSINESS.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-gold" /> {BUSINESS.hours}
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-semibold tracking-wider uppercase text-champagne mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-primary-foreground/70">
            {[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about" },
              { label: "Collections", href: "/collections" },
              { label: "Contact", href: "/contact" },
              { label: "Reviews", href: "/reviews" },
            ].map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="hover:text-champagne transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Collections */}
        <div>
          <h4 className="text-sm font-semibold tracking-wider uppercase text-champagne mb-4">Collections</h4>
          <ul className="space-y-2.5 text-sm text-primary-foreground/70">
            {[
              { label: "Gold Jewellery", href: "/gold-jewellery" },
              { label: "Silver Jewellery", href: "/silver-jewellery" },
              { label: "Bridal Jewellery", href: "/bridal-jewellery" },
              { label: "Wholesale", href: "/wholesale" },
            ].map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="hover:text-champagne transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Visit */}
        <div>
          <h4 className="text-sm font-semibold tracking-wider uppercase text-champagne mb-4">Visit Our Showroom</h4>
          <p className="text-sm text-primary-foreground/70 leading-relaxed mb-4">
            Located near Kalyan Jewellers in the heart of Khade Bazaar, Belagavi. 
            Walk in for a personalised jewellery experience.
          </p>
          <a
            href={BUSINESS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-champagne hover:text-warm-gold transition-colors"
          >
            Message us on WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/50">
        <p>&copy; {new Date().getFullYear()} Samruddhi Jewellers, Belagavi. All rights reserved.</p>
        <p>Gold & Silver Jewellery Showroom, Khade Bazaar, Belgaum, Karnataka</p>
      </div>
    </div>
  </footer>
);

export default Footer;
