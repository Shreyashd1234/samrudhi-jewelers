import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScrollReveal from "@/components/ScrollReveal";
import CTASection from "@/components/CTASection";
import { PAGE_META } from "@/lib/seo";
import goldBangles from "@/assets/gold-bangles.jpg";
import silverCollection from "@/assets/silver-collection.jpg";
import bridalSet from "@/assets/bridal-set.jpg";
import goldEarrings from "@/assets/gold-earrings.jpg";
import goldChains from "@/assets/gold-chains.jpg";
import goldRings from "@/assets/gold-rings.jpg";

const COLLECTIONS = [
  { title: "Gold Necklaces & Sets", img: goldChains, href: "/gold-jewellery", desc: "Traditional and contemporary gold necklace designs" },
  { title: "Gold Bangles", img: goldBangles, href: "/gold-jewellery", desc: "Intricately crafted bangles for every occasion" },
  { title: "Gold Earrings", img: goldEarrings, href: "/gold-jewellery", desc: "Jhumkas, studs, and drops in fine gold" },
  { title: "Gold Rings", img: goldRings, href: "/gold-jewellery", desc: "Engagement, wedding, and everyday gold rings" },
  { title: "Silver Jewellery", img: silverCollection, href: "/silver-jewellery", desc: "Anklets, chains, and traditional silver ornaments" },
  { title: "Bridal Sets", img: bridalSet, href: "/bridal-jewellery", desc: "Complete bridal jewellery for your wedding day" },
];

const Collections = () => (
  <Layout>
    <SEOHead meta={PAGE_META.collections} />
    <Breadcrumbs items={[{ label: "Collections" }]} />

    <section className="py-16 md:py-24">
      <div className="container-jewel">
        <ScrollReveal className="text-center mb-14">
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Our Collections</p>
          <h1>Jewellery for Every Moment</h1>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            From daily wear to bridal splendour, explore our curated collections of gold and silver jewellery 
            at Samruddhi Jewellers, Khade Bazaar, Belagavi.
          </p>
          <div className="gold-divider mt-6" />
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {COLLECTIONS.map((c, i) => (
            <ScrollReveal key={c.title} delay={i * 80}>
              <Link to={c.href} className="group block">
                <div className="overflow-hidden rounded mb-4 shadow-md">
                  <img src={c.img} alt={`${c.title} at Samruddhi Jewellers`} className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <h3 className="text-lg mb-1 group-hover:text-accent transition-colors">{c.title}</h3>
                <p className="text-sm text-muted-foreground">{c.desc}</p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <CTASection dark={false} title="Can't Find What You're Looking For?" subtitle="Visit our showroom or call us — our collection is much larger in store." />
  </Layout>
);

export default Collections;
