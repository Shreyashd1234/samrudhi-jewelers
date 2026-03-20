import { useEffect } from "react";
import type { PageMeta } from "@/lib/seo";

interface SEOHeadProps {
  meta: PageMeta;
  schema?: object;
}

const SEOHead = ({ meta, schema }: SEOHeadProps) => {
  useEffect(() => {
    document.title = meta.title;

    const setMeta = (name: string, content: string, attr = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", meta.description);
    setMeta("og:title", meta.ogTitle || meta.title, "property");
    setMeta("og:description", meta.ogDescription || meta.description, "property");
    setMeta("og:type", "website", "property");

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `https://samruddhijewellers.com${meta.canonical}`);

    // Schema
    if (schema) {
      let scriptEl = document.getElementById("ld-json-schema");
      if (!scriptEl) {
        scriptEl = document.createElement("script");
        scriptEl.id = "ld-json-schema";
        scriptEl.setAttribute("type", "application/ld+json");
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(schema);
    }
  }, [meta, schema]);

  return null;
};

export default SEOHead;
