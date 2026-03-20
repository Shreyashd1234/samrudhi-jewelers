import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScrollReveal from "@/components/ScrollReveal";
import CTASection from "@/components/CTASection";
import { Button } from "@/components/ui/button";
import { PAGE_META, BUSINESS } from "@/lib/seo";
import { Users, TrendingUp, ShieldCheck, Package } from "lucide-react";

const BENEFITS = [
  { icon: TrendingUp, title: "Competitive Pricing", desc: "Wholesale rates for bulk orders with transparent billing and no hidden costs." },
  { icon: ShieldCheck, title: "Certified Quality", desc: "All gold and silver pieces come with proper hallmarking and purity certificates." },
  { icon: Package, title: "Reliable Supply", desc: "Consistent inventory and timely delivery for retailers across Karnataka and beyond." },
  { icon: Users, title: "Dedicated Support", desc: "A single point of contact for all your trade enquiries and repeat orders." },
];

const Wholesale = () => (
  <Layout>
    <SEOHead meta={PAGE_META.wholesale} />
    <Breadcrumbs items={[{ label: "Wholesale" }]} />

    <section className="py-16 md:py-24">
      <div className="container-jewel max-w-3xl">
        <ScrollReveal className="text-center">
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Trade Enquiries</p>
          <h1 className="mb-6">Wholesale Gold & Silver Jewellery</h1>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Samruddhi Jewellers welcomes wholesale enquiries from retailers, resellers, and trade buyers. 
            With over 16 years in the jewellery business and a reputation built on trust, 
            we are a reliable wholesale partner for gold and silver jewellery in Karnataka.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Whether you need bulk gold necklaces, bangles, earrings, silver ornaments, or bridal sets, 
            our wholesale division offers competitive pricing without compromising on quality or craftsmanship.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="gold" size="lg" asChild>
              <a href={BUSINESS.phoneLink}>Call for Trade Enquiries</a>
            </Button>
            <Button variant="whatsapp" size="lg" asChild>
              <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>

    <section className="bg-secondary py-16 md:py-24">
      <div className="container-jewel">
        <ScrollReveal className="text-center mb-14">
          <h2>Why Partner With Us</h2>
          <div className="gold-divider mt-4" />
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {BENEFITS.map((b, i) => (
            <ScrollReveal key={b.title} delay={i * 80}>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center mx-auto mb-4">
                  <b.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <CTASection title="Start a Wholesale Conversation" subtitle="Contact us to discuss bulk pricing, available collections, and partnership opportunities." />
  </Layout>
);

export default Wholesale;
