import { useState, type FormEvent } from "react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScrollReveal from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PAGE_META, BUSINESS } from "@/lib/seo";
import { Phone, MapPin, Clock, Mail } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Thank you for your enquiry. We will get back to you soon.");
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <Layout>
      <SEOHead meta={PAGE_META.contact} />
      <Breadcrumbs items={[{ label: "Contact" }]} />

      <section className="py-16 md:py-24">
        <div className="container-jewel">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info */}
            <ScrollReveal>
              <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Get in Touch</p>
              <h1 className="mb-6">Contact Us</h1>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We'd love to hear from you. Whether you have a question about our collections, 
                need a bridal consultation, or want to discuss wholesale enquiries — reach out to us.
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium mb-1">Address</h3>
                    <p className="text-sm text-muted-foreground">{BUSINESS.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium mb-1">Phone</h3>
                    <a href={BUSINESS.phoneLink} className="text-sm text-muted-foreground hover:text-accent transition-colors">{BUSINESS.phone}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium mb-1">Hours</h3>
                    <p className="text-sm text-muted-foreground">{BUSINESS.hours}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <Button variant="gold" asChild>
                  <a href={BUSINESS.phoneLink}>Call Now</a>
                </Button>
                <Button variant="whatsapp" asChild>
                  <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </Button>
              </div>
            </ScrollReveal>

            {/* Form */}
            <ScrollReveal delay={120}>
              <div className="bg-card rounded p-6 md:p-8 shadow-sm border border-border">
                <h2 className="text-xl mb-6">Send Us an Enquiry</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="text-sm font-medium mb-1.5 block">Name</label>
                    <Input id="name" name="name" required placeholder="Your full name" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="text-sm font-medium mb-1.5 block">Phone</label>
                    <Input id="phone" name="phone" type="tel" required placeholder="Your phone number" />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-medium mb-1.5 block">Email (optional)</label>
                    <Input id="email" name="email" type="email" placeholder="Your email address" />
                  </div>
                  <div>
                    <label htmlFor="subject" className="text-sm font-medium mb-1.5 block">Subject</label>
                    <Input id="subject" name="subject" required placeholder="e.g. Bridal consultation, Wholesale enquiry" />
                  </div>
                  <div>
                    <label htmlFor="message" className="text-sm font-medium mb-1.5 block">Message</label>
                    <Textarea id="message" name="message" required rows={4} placeholder="Tell us how we can help you" />
                  </div>
                  <Button variant="gold" size="lg" type="submit" className="w-full" disabled={sending}>
                    {sending ? "Sending..." : "Send Enquiry"}
                  </Button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16 md:pb-24">
        <div className="container-jewel">
          <ScrollReveal>
            <div className="rounded overflow-hidden shadow-md">
              <iframe
                src={BUSINESS.mapEmbed}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Samruddhi Jewellers location map"
                className="w-full"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
