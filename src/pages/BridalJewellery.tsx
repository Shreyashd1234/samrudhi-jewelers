import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScrollReveal from "@/components/ScrollReveal";
import CTASection from "@/components/CTASection";
import { Button } from "@/components/ui/button";
import { PAGE_META, BUSINESS } from "@/lib/seo";
import bridalSet from "@/assets/bridal-set.jpg";
import heroNecklace from "@/assets/hero-necklace.jpg";

const SERVICES = [
  "Complete bridal necklace sets",
  "Matching earrings and jhumkas",
  "Bangles and bracelets for the wedding day",
  "Maang tikka and hair ornaments",
  "Personalised bridal consultation",
  "Custom design on request",
];

const BridalJewellery = () => (
  <Layout>
    <SEOHead meta={PAGE_META.bridal} />
    <Breadcrumbs items={[{ label: "Collections", href: "/collections" }, { label: "Bridal Jewellery" }]} />

    {/* Hero */}
    <section className="bg-charcoal py-20 md:py-28">
      <div className="container-jewel">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <p className="text-muted-gold text-sm font-medium tracking-[0.2em] uppercase mb-3">Bridal Collection</p>
            <h1 className="text-champagne mb-6" style={{ lineHeight: 1.1 }}>Jewellery Worthy of Your Special Day</h1>
            <p className="text-primary-foreground/70 leading-relaxed mb-6">
              Your wedding deserves jewellery that matches its grandeur. Our bridal collection at 
              Samruddhi Jewellers brings together traditional South Indian designs, North Karnataka heritage pieces, 
              and contemporary styles — all in fine gold.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="gold" size="lg" asChild>
                <a href={BUSINESS.phoneLink}>Book a Consultation</a>
              </Button>
              <Button variant="gold-outline" size="lg" asChild>
                <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
              </Button>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <div className="rounded overflow-hidden shadow-2xl">
              <img src={bridalSet} alt="Complete bridal jewellery set at Samruddhi Jewellers Belagavi" className="w-full aspect-[4/5] object-cover" loading="lazy" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <section className="py-16 md:py-24">
      <div className="container-jewel">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div className="rounded overflow-hidden shadow-md">
              <img src={heroNecklace} alt="Gold bridal necklace at Samruddhi Jewellers" className="w-full aspect-[16/10] object-cover" loading="lazy" />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 className="mb-5">What We Offer Brides</h2>
            <ul className="space-y-3">
              {SERVICES.map((s) => (
                <li key={s} className="flex items-start gap-3 text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground mt-6 leading-relaxed">
              Visit our showroom at Khade Bazaar, Belagavi for a guided, private bridal consultation. 
              We help you match pieces to your outfit, budget, and personal style.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <CTASection title="Begin Your Bridal Journey" subtitle="Call or visit us to explore our bridal collection and book a personalised consultation." />
  </Layout>
);

export default BridalJewellery;
