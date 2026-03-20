import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScrollReveal from "@/components/ScrollReveal";
import CTASection from "@/components/CTASection";
import { PAGE_META } from "@/lib/seo";
import { Star } from "lucide-react";

const REVIEWS = [
  { text: "Amazing collection of gold jewellery. The variety is unmatched in Belagavi. We found exactly what we were looking for — a complete bridal set with matching earrings.", rating: 5 },
  { text: "Exquisite craftsmanship on every piece. You can see the attention to detail in their necklaces and bangles. The staff took time to explain each design.", rating: 5 },
  { text: "Beautiful and rare designs that we haven't seen at any other showroom. Sincere and trustworthy service. We've been coming here for three generations now.", rating: 5 },
  { text: "Good service and fair pricing. The silver collection is impressive — anklets, chains, everything is well-curated. Will visit again for our daughter's wedding.", rating: 5 },
  { text: "Wonderful variety of gold items. From lightweight daily-wear pieces to heavy bridal sets, they have it all. A trusted name in Khade Bazaar.", rating: 5 },
  { text: "The wholesale experience here is excellent. Competitive pricing, consistent quality, and the team is very professional. Recommended for retailers.", rating: 4 },
  { text: "Bought silver puja items and gifting sets for Diwali. Great quality and reasonable prices. The showroom is well-maintained and comfortable.", rating: 5 },
  { text: "Visited for the first time based on a friend's recommendation. Was not disappointed. The gold earrings collection is stunning. Staff was patient and helpful.", rating: 5 },
];

const Reviews = () => (
  <Layout>
    <SEOHead meta={PAGE_META.reviews} />
    <Breadcrumbs items={[{ label: "Reviews" }]} />

    <section className="py-16 md:py-24">
      <div className="container-jewel">
        <ScrollReveal className="text-center mb-14">
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Customer Voices</p>
          <h1>What Our Customers Say</h1>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Rated 4.8 on Google with praise for craftsmanship, variety, and honest service. 
            Here's what real customers share about their experience at Samruddhi Jewellers.
          </p>
          <div className="gold-divider mt-6" />

          <div className="flex items-center justify-center gap-8 mt-8">
            <div className="text-center">
              <p className="font-serif text-3xl font-semibold text-foreground">4.8</p>
              <div className="flex gap-0.5 justify-center my-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">Google (21 reviews)</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-3xl font-semibold text-foreground">4.7</p>
              <div className="flex gap-0.5 justify-center my-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < 5 ? "fill-accent text-accent" : "text-muted"}`} />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">26 ratings</p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {REVIEWS.map((r, i) => (
            <ScrollReveal key={i} delay={i * 60}>
              <div className="bg-card rounded p-6 shadow-sm h-full flex flex-col border border-border">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className={`w-4 h-4 ${j < r.rating ? "fill-accent text-accent" : "text-muted"}`} />
                  ))}
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed flex-1 italic">"{r.text}"</p>
                <p className="text-xs text-muted-foreground mt-4">— Verified Customer</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <CTASection dark={false} title="Experience It Yourself" subtitle="Visit Samruddhi Jewellers at Khade Bazaar, Belagavi and see why our customers keep coming back." />
  </Layout>
);

export default Reviews;
