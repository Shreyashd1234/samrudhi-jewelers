import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScrollReveal from "@/components/ScrollReveal";
import CTASection from "@/components/CTASection";
import { PAGE_META } from "@/lib/seo";
import goldBangles from "@/assets/gold-bangles.jpg";
import goldEarrings from "@/assets/gold-earrings.jpg";
import goldChains from "@/assets/gold-chains.jpg";
import goldRings from "@/assets/gold-rings.jpg";
import heroNecklace from "@/assets/hero-necklace.jpg";

const ITEMS = [
  { title: "Necklaces & Sets", img: heroNecklace, desc: "Traditional chokers, long chains, bridal sets, and layered necklaces in hallmarked gold." },
  { title: "Bangles & Bracelets", img: goldBangles, desc: "Intricately carved bangles, kadas, and modern bracelets suited for daily wear and special occasions." },
  { title: "Earrings & Jhumkas", img: goldEarrings, desc: "Jhumkas, chandbalis, studs, and drops — from statement pieces to subtle everyday designs." },
  { title: "Chains & Mangalsutra", img: goldChains, desc: "Fine gold chains, mangalsutras, and pendant sets in varying weights and designs." },
  { title: "Rings", img: goldRings, desc: "Wedding bands, engagement rings, and everyday gold rings in classic and contemporary styles." },
];

const FAQ = [
  { q: "Do you sell hallmarked gold jewellery?", a: "Yes, all our gold jewellery comes with proper hallmarking and certification for your assurance." },
  { q: "Can I place custom gold jewellery orders?", a: "Absolutely. Visit our showroom to discuss custom designs with our team. We can craft pieces to your specifications." },
  { q: "What gold purity do you offer?", a: "We offer jewellery in 22K and 18K gold. Our staff can guide you on the best purity for your needs." },
];

const GoldJewellery = () => (
  <Layout>
    <SEOHead meta={PAGE_META.gold} />
    <Breadcrumbs items={[{ label: "Collections", href: "/collections" }, { label: "Gold Jewellery" }]} />

    <section className="py-16 md:py-24">
      <div className="container-jewel">
        <ScrollReveal className="text-center mb-14">
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Gold Collection</p>
          <h1>Gold Jewellery</h1>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Explore our extensive range of gold jewellery — from traditional Karnataka designs to contemporary styles, 
            all crafted with precision and available at Samruddhi Jewellers, Belagavi.
          </p>
          <div className="gold-divider mt-6" />
        </ScrollReveal>

        <div className="space-y-16">
          {ITEMS.map((item, i) => (
            <ScrollReveal key={item.title}>
              <div className={`grid lg:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}>
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="rounded overflow-hidden shadow-md">
                    <img src={item.img} alt={`${item.title} at Samruddhi Jewellers Belagavi`} className="w-full aspect-[4/3] object-cover" loading="lazy" />
                  </div>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="text-2xl mb-3">{item.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* FAQ */}
    <section className="bg-secondary py-16 md:py-24">
      <div className="container-jewel max-w-3xl">
        <ScrollReveal className="text-center mb-10">
          <h2>Frequently Asked Questions</h2>
          <div className="gold-divider mt-4" />
        </ScrollReveal>
        <div className="space-y-6">
          {FAQ.map((f, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div className="bg-background rounded p-6 shadow-sm">
                <h3 className="text-lg mb-2">{f.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
  </Layout>
);

export default GoldJewellery;
