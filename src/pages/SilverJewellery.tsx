import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScrollReveal from "@/components/ScrollReveal";
import CTASection from "@/components/CTASection";
import { PAGE_META } from "@/lib/seo";
import silverCollection from "@/assets/silver-collection.jpg";

const FAQ = [
  { q: "What types of silver jewellery do you offer?", a: "We offer anklets, chains, earrings, necklaces, bangles, toe rings, and traditional silver ornaments." },
  { q: "Is your silver jewellery pure?", a: "Yes, we carry 925 sterling silver and traditional silver pieces. Each item is verified for purity." },
  { q: "Do you offer silver gift items?", a: "Yes, we have silver puja items, coins, and gifting sets suitable for festivals and occasions." },
];

const SilverJewellery = () => (
  <Layout>
    <SEOHead meta={PAGE_META.silver} />
    <Breadcrumbs items={[{ label: "Collections", href: "/collections" }, { label: "Silver Jewellery" }]} />

    <section className="py-16 md:py-24">
      <div className="container-jewel">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Silver Collection</p>
            <h1 className="mb-6">Silver Jewellery</h1>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Silver jewellery holds a special place in Indian tradition. At Samruddhi Jewellers, 
                our silver collection features anklets, chains, earrings, bangles, and ornate traditional pieces 
                that are both elegant and affordable.
              </p>
              <p>
                Whether you are looking for everyday silver ornaments or special puja items and festival gifts, 
                our Belagavi showroom has a wide selection to choose from.
              </p>
              <p>
                We source our silver pieces from trusted artisans and verify purity to ensure you receive 
                genuine quality every time you visit Samruddhi Jewellers at Khade Bazaar.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <div className="rounded overflow-hidden shadow-lg">
              <img src={silverCollection} alt="Silver jewellery collection at Samruddhi Jewellers Belagavi" className="w-full aspect-[4/5] object-cover" loading="lazy" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <section className="bg-secondary py-16 md:py-24">
      <div className="container-jewel max-w-3xl">
        <ScrollReveal className="text-center mb-10">
          <h2>Silver Jewellery FAQs</h2>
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

export default SilverJewellery;
