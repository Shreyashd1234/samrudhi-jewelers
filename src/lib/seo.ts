export const BUSINESS = {
  name: "Samruddhi Jewellers",
  type: "Jewellery Showroom & Gold Jewellery Wholesaler",
  phone: "090197 25925",
  phoneLink: "tel:+919019725925",
  whatsapp: "https://wa.me/919019725925",
  address: "No. 2882/1, Near Kalyan Jewellers, Khade Bazaar, Belgaum (Belagavi) – 590001, Karnataka, India",
  city: "Belagavi",
  state: "Karnataka",
  pin: "590001",
  hours: "Opens at 9:30 AM",
  years: "16+",
  ratingGoogle: 4.8,
  reviewsGoogle: 21,
  ratingOther: 4.7,
  reviewsOther: 26,
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.2!2d74.5!3d15.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSamruddhi+Jewellers!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
};

export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
  ogTitle?: string;
  ogDescription?: string;
}

export const PAGE_META: Record<string, PageMeta> = {
  home: {
    title: "Samruddhi Jewellers | Trusted Gold & Silver Jewellers in Belagavi | Khade Bazaar",
    description: "Samruddhi Jewellers — Belagavi's trusted jewellery showroom for 16+ years. Explore gold, silver, and bridal jewellery collections at Khade Bazaar, Belgaum. Wholesale enquiries welcome.",
    canonical: "/",
  },
  about: {
    title: "About Samruddhi Jewellers | 16+ Years of Trust in Belagavi",
    description: "Learn about Samruddhi Jewellers — a family-run gold and silver jewellery showroom in Khade Bazaar, Belagavi with 16+ years of craftsmanship and trust.",
    canonical: "/about",
  },
  collections: {
    title: "Jewellery Collections | Gold, Silver & Bridal | Samruddhi Jewellers Belagavi",
    description: "Browse our curated jewellery collections — gold necklaces, bangles, earrings, silver ornaments, and bridal sets at Samruddhi Jewellers, Khade Bazaar, Belagavi.",
    canonical: "/collections",
  },
  gold: {
    title: "Gold Jewellery Collection | Necklaces, Bangles, Earrings | Samruddhi Jewellers",
    description: "Explore a wide variety of gold jewellery — necklaces, bangles, earrings, chains, and rings at Samruddhi Jewellers, Khade Bazaar, Belagavi.",
    canonical: "/gold-jewellery",
  },
  silver: {
    title: "Silver Jewellery Collection | Anklets, Chains, Ornaments | Samruddhi Jewellers",
    description: "Discover elegant silver jewellery — anklets, chains, earrings, and traditional silver ornaments at Samruddhi Jewellers, Belagavi.",
    canonical: "/silver-jewellery",
  },
  bridal: {
    title: "Bridal Jewellery Sets | Wedding Collections | Samruddhi Jewellers Belagavi",
    description: "Find the perfect bridal jewellery set for your wedding day. Traditional and contemporary bridal collections at Samruddhi Jewellers, Khade Bazaar, Belagavi.",
    canonical: "/bridal-jewellery",
  },
  wholesale: {
    title: "Wholesale Gold & Silver Jewellery | Samruddhi Jewellers Belagavi",
    description: "Wholesale gold and silver jewellery from Samruddhi Jewellers, Belagavi. Competitive pricing for retailers and bulk buyers. Contact us for trade enquiries.",
    canonical: "/wholesale",
  },
  reviews: {
    title: "Customer Reviews | Samruddhi Jewellers Belagavi | 4.8 Rating",
    description: "Read what our customers say about Samruddhi Jewellers, Belagavi. Rated 4.8 on Google with praise for craftsmanship, variety, and trustworthy service.",
    canonical: "/reviews",
  },
  contact: {
    title: "Contact Samruddhi Jewellers | Visit Our Showroom in Khade Bazaar, Belagavi",
    description: "Visit Samruddhi Jewellers at Khade Bazaar, Belagavi or call 090197 25925. Get directions, hours, and contact details for our jewellery showroom.",
    canonical: "/contact",
  },
};

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: BUSINESS.name,
    image: "",
    telephone: "+919019725925",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 2882/1, Near Kalyan Jewellers, Khade Bazaar",
      addressLocality: "Belagavi",
      addressRegion: "Karnataka",
      postalCode: "590001",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: 15.85, longitude: 74.5 },
    openingHours: "Mo-Sa 09:30-20:30",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "21",
    },
    priceRange: "$$",
  };
}
