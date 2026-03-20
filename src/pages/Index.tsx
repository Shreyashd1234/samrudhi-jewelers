import { Link } from "react-router-dom";
import { Phone, Star, Clock, MapPin, Shield, Gem, Heart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import ScrollReveal from "@/components/ScrollReveal";
import CTASection from "@/components/CTASection";
import { PAGE_META, BUSINESS, getLocalBusinessSchema } from "@/lib/seo";

import heroImg from "@/assets/hero-necklace.jpg";
import goldBangles from "@/assets/gold-bangles.jpg";
import silverCollection from "@/assets/silver-collection.jpg";
import bridalSet from "@/assets/bridal-set.jpg";
import goldEarrings from "@/assets/gold-earrings.jpg";
import showroom from "@/assets/showroom.jpg";
import goldChains from "@/assets/gold-chains.jpg";
import goldRings from "@/assets/gold-rings.jpg";

const CATEGORIES = [
  { title: "Gold Jewellery", img: goldBangles, href: "/gold-jewellery", desc: "Necklaces, bangles, earrings, chains and more" },
  { title: "Silver Jewellery", img: silverCollection, href: "/silver-jewellery", desc: "Anklets, ornaments, and traditional silverwork" },
  { title: "Bridal Collections", img: bridalSet, href: "/bridal-jewellery", desc: "Complete bridal sets for your special day" },
];

const TRUST_POINTS = [
  { icon: Shield, label: "16+ Years of Trust" },
  { icon: Star, label: "4.8 Google Rating" },
  { icon: Gem, label: "Quality Craftsmanship" },
  { icon: Users, label: "Wholesale Welcome" },
];

const WHY_CHOOSE = [
  { icon: Clock, title: "16+ Years of Legacy", desc: "Over a decade and a half of serving families in Belagavi with genuine jewellery and honest pricing." },
  { icon: Gem, title: "Exquisite Craftsmanship", desc: "Every piece in our collection reflects meticulous artistry and attention to traditional and contemporary design." },
  { icon: Heart, title: "Personalised Service", desc: "We take time to understand your needs, whether for a wedding, festival, or everyday elegance." },
  { icon: Users, title: "Wholesale Partnerships", desc: "Retailers and bulk buyers trust us for competitive pricing, consistent quality, and reliable supply." },
];

const REVIEWS_PREVIEW = [
  { text: "Amazing collection of gold jewellery. The craftsmanship is truly exquisite. Highly recommended for anyone in Belagavi.", rating: 5 },
  { text: "Beautiful and rare designs that you won't find elsewhere. The staff is sincere and trustworthy. A gem in Khade Bazaar.", rating: 5 },
  { text: "Great variety of gold and silver items. Good service and fair pricing. Our family has been coming here for years.", rating: 5 },
];

const GALLERY = [
  { img: goldEarrings, alt: "Gold jhumka earrings at Samruddhi Jewellers Belagavi" },
  { img: goldChains, alt: "Gold chains and necklaces collection" },
  { img: goldRings, alt: "Gold rings collection at Samruddhi Jewellers" },
  { img: bridalSet, alt: "Bridal jewellery set in gold" },
];

const Index = () => (
  <Layout>
    <SEOHead meta={PAGE_META.home} schema={getLocalBusinessSchema()} />

    {/* Hero */}
    <section className="relative bg-charcoal overflow-hidden">
      <div className="container-jewel relative z-10 py-20 md:py-28 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="animate-reveal-up">
            <p className="text-muted-gold text-sm font-medium tracking-[0.2em] uppercase mb-4">
              Trusted Since 16+ Years
            </p>
            <h1 className="text-primary-foreground text-balance mb-6" style={{ lineHeight: 1.1 }}>
              Timeless Jewellery, Trusted Craftsmanship
            </h1>
            <p className="text-primary-foreground/70 text-lg leading-relaxed max-w-lg mb-8">
              Discover exquisite gold and silver collections at Samruddhi Jewellers — Belagavi's cherished jewellery showroom in the heart of Khade Bazaar.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="gold" size="xl" asChild>
                <Link to="/collections">Explore Collections</Link>
              </Button>
              <Button variant="gold-outline" size="xl" asChild>
                <a href={BUSINESS.phoneLink}>
                  <Phone className="w-4 h-4" /> Call Now
                </a>
              </Button>
            </div>
          </div>
          <div className="animate-reveal-up delay-200 relative">
            <div className="rounded overflow-hidden shadow-2xl">
              <img
                src={heroImg}
                alt="Exquisite gold necklace set at Samruddhi Jewellers, Belagavi"
                className="w-full h-auto object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Trust Bar */}
    <section className="bg-secondary border-b border-border">
      <div className="container-jewel py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {TRUST_POINTS.map((t, i) => (
            <ScrollReveal key={i} delay={i * 80} className="flex items-center gap-3 justify-center">
              <t.icon className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-sm font-medium text-foreground">{t.label}</span>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Categories */}
    <section className="py-20 md:py-28">
      <div className="container-jewel">
        <ScrollReveal className="text-center mb-14">
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Our Collections</p>
          <h2 className="text-balance">Crafted for Every Occasion</h2>
          <div className="gold-divider mt-4" />
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {CATEGORIES.map((cat, i) => (
            <ScrollReveal key={cat.title} delay={i * 100}>
              <Link to={cat.href} className="group block">
                <div className="overflow-hidden rounded mb-4 shadow-md">
                  <img
                    src={cat.img}
                    alt={`${cat.title} at Samruddhi Jewellers Belagavi`}
                    className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl mb-1 group-hover:text-accent transition-colors">{cat.title}</h3>
                <p className="text-sm text-muted-foreground">{cat.desc}</p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* About Preview */}
    <section className="bg-secondary py-20 md:py-28">
      <div className="container-jewel">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div className="rounded overflow-hidden shadow-lg">
              <img
                src={showroom}
                alt="Samruddhi Jewellers showroom interior, Khade Bazaar Belagavi"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">About Us</p>
            <h2 className="mb-5">A Legacy of Trust in Belagavi</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For over 16 years, Samruddhi Jewellers has been a trusted name in Khade Bazaar, Belagavi. 
              What began as a commitment to quality gold jewellery has grown into a comprehensive showroom 
              offering gold, silver, and bridal collections that families return to generation after generation.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Our reputation is built on transparency, craftsmanship, and a personal touch that larger chains 
              cannot replicate. Every customer is treated like family.
            </p>
            <Button variant="gold-outline" asChild>
              <Link to="/about">Learn More About Us</Link>
            </Button>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-20 md:py-28">
      <div className="container-jewel">
        <ScrollReveal className="text-center mb-14">
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Why Samruddhi</p>
          <h2 className="text-balance">Why Families Choose Us</h2>
          <div className="gold-divider mt-4" />
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 80}>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Bridal Highlight */}
    <section className="relative bg-charcoal overflow-hidden py-20 md:py-28">
      <div className="container-jewel">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal delay={80}>
            <p className="text-muted-gold text-sm font-medium tracking-[0.2em] uppercase mb-3">Bridal Collections</p>
            <h2 className="text-champagne mb-5">Jewellery for Your Most Precious Day</h2>
            <p className="text-primary-foreground/70 leading-relaxed mb-6">
              From traditional bridal sets to contemporary wedding jewellery, our bridal collection 
              is curated to make every bride feel extraordinary. Visit our showroom for a personalised 
              consultation and find the set that tells your story.
            </p>
            <Button variant="gold" size="lg" asChild>
              <Link to="/bridal-jewellery">View Bridal Collection</Link>
            </Button>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="rounded overflow-hidden shadow-2xl">
              <img
                src={bridalSet}
                alt="Bridal gold jewellery set at Samruddhi Jewellers"
                className="w-full aspect-[4/5] object-cover"
                loading="lazy"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* Gallery */}
    <section className="py-20 md:py-28">
      <div className="container-jewel">
        <ScrollReveal className="text-center mb-14">
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Showcase</p>
          <h2 className="text-balance">From Our Collection</h2>
          <div className="gold-divider mt-4" />
        </ScrollReveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {GALLERY.map((item, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div className="overflow-hidden rounded shadow-md group">
                <img
                  src={item.img}
                  alt={item.alt}
                  className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal className="text-center mt-10">
          <Button variant="gold-outline" size="lg" asChild>
            <Link to="/collections">View All Collections</Link>
          </Button>
        </ScrollReveal>
      </div>
    </section>

    {/* Reviews Preview */}
    <section className="bg-secondary py-20 md:py-28">
      <div className="container-jewel">
        <ScrollReveal className="text-center mb-14">
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Testimonials</p>
          <h2 className="text-balance">What Our Customers Say</h2>
          <div className="gold-divider mt-4" />
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {REVIEWS_PREVIEW.map((review, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="bg-background rounded p-6 shadow-sm h-full flex flex-col">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed flex-1 italic">"{review.text}"</p>
                <p className="text-xs text-muted-foreground mt-4">— Verified Customer</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal className="text-center mt-10">
          <Button variant="gold-outline" asChild>
            <Link to="/reviews">Read All Reviews</Link>
          </Button>
        </ScrollReveal>
      </div>
    </section>

    {/* Map / Location */}
    <section className="py-20 md:py-28">
      <div className="container-jewel">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <ScrollReveal>
            <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Find Us</p>
            <h2 className="mb-5">Visit Our Showroom</h2>
            <div className="space-y-4 text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <p>{BUSINESS.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a href={BUSINESS.phoneLink} className="hover:text-accent transition-colors">{BUSINESS.phone}</a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                <p>{BUSINESS.hours}</p>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button variant="gold" asChild>
                <a href="https://maps.google.com/?q=Samruddhi+Jewellers+Belagavi" target="_blank" rel="noopener noreferrer">
                  Get Directions
                </a>
              </Button>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <div className="rounded overflow-hidden shadow-md bg-muted aspect-video flex items-center justify-center">
              <iframe
                src={BUSINESS.mapEmbed}
                width="100%"
                height="100%"
                className="w-full h-full min-h-[300px]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Samruddhi Jewellers location on Google Maps"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <CTASection />
  </Layout>
);

export default Index;
