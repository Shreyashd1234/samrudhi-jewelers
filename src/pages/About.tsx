import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScrollReveal from "@/components/ScrollReveal";
import CTASection from "@/components/CTASection";
import { PAGE_META } from "@/lib/seo";
import { Shield, Gem, Heart, Users } from "lucide-react";
import showroom from "@/assets/showroom.jpg";

const VALUES = [
  { icon: Shield, title: "Transparency", desc: "Honest pricing with clear billing. No hidden charges, no inflated making costs." },
  { icon: Gem, title: "Craftsmanship", desc: "Each piece is selected or crafted with exacting standards of quality and finish." },
  { icon: Heart, title: "Personal Care", desc: "We treat every customer like family and offer guided, unhurried consultations." },
  { icon: Users, title: "Community Trust", desc: "Generations of Belagavi families have chosen us for their most important occasions." },
];

const About = () => (
  <Layout>
    <SEOHead meta={PAGE_META.about} />
    <Breadcrumbs items={[{ label: "About" }]} />

    <section className="py-16 md:py-24">
      <div className="container-jewel">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Our Story</p>
            <h1 className="mb-6">A Legacy Built on Trust</h1>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Samruddhi Jewellers was founded over 16 years ago in the bustling lanes of Khade Bazaar, Belagavi, 
                with a single mission: to offer families jewellery they could trust — in quality, in design, and in value.
              </p>
              <p>
                What started as a modest gold jewellery shop has grown into one of Belagavi's most respected 
                jewellery showrooms, known for an extensive range of gold and silver ornaments, bridal collections, 
                and wholesale partnerships across Karnataka.
              </p>
              <p>
                Our showroom, located near Kalyan Jewellers in the heart of Khade Bazaar, welcomes customers 
                from across Belgaum district and beyond. We believe that buying jewellery should be an experience 
                marked by trust, comfort, and delight — never pressure.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <div className="rounded overflow-hidden shadow-lg">
              <img src={showroom} alt="Inside Samruddhi Jewellers showroom, Khade Bazaar Belagavi" className="w-full h-auto object-cover" loading="lazy" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <section className="bg-secondary py-16 md:py-24">
      <div className="container-jewel">
        <ScrollReveal className="text-center mb-14">
          <h2 className="text-balance">What We Stand For</h2>
          <div className="gold-divider mt-4" />
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {VALUES.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 80}>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <CTASection title="Experience Jewellery the Samruddhi Way" subtitle="Visit our showroom at Khade Bazaar, Belagavi. We'd love to welcome you." />
  </Layout>
);

export default About;
