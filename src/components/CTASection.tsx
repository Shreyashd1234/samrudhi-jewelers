import { Button } from "@/components/ui/button";
import { BUSINESS } from "@/lib/seo";
import ScrollReveal from "./ScrollReveal";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  dark?: boolean;
}

const CTASection = ({
  title = "Visit Our Showroom Today",
  subtitle = "Experience our exquisite jewellery collections in person. Our team at Khade Bazaar, Belagavi is ready to help you find the perfect piece.",
  dark = true,
}: CTASectionProps) => (
  <section className={dark ? "bg-charcoal text-primary-foreground py-20 md:py-24" : "bg-secondary py-20 md:py-24"}>
    <div className="container-jewel text-center max-w-2xl mx-auto">
      <ScrollReveal>
        <h2 className={`text-balance mb-4 ${dark ? "text-champagne" : ""}`}>{title}</h2>
        <p className={`text-base leading-relaxed mb-8 ${dark ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button variant="gold" size="lg" asChild>
            <a href={BUSINESS.phoneLink}>Call {BUSINESS.phone}</a>
          </Button>
          <Button variant={dark ? "gold-outline" : "outline"} size="lg" asChild>
            <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp Us
            </a>
          </Button>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default CTASection;
