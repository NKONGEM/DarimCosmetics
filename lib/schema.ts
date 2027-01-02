// Schema.org structured data ("schema") for Google and AI assistants.
// Everything here is built from the same admin data the pages show,
// so the hidden labels always match what customers see. Nothing is added
// that the site doesn't hold (no ratings, reviews or made-up details).

import type { Category, Product, Settings } from "./data";
import { socialLinks } from "./social";

export const SITE_URL = "https://darimcosmetics.co.ke";
const STORE_ID = `${SITE_URL}/#store`;
const WEBSITE_ID = `${SITE_URL}/#website`;

type Json = Record<string, unknown>;

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DAY_PREFIX: Record<string, number> = { mon: 0, tue: 1, wed: 2, thu: 3, fri: 4, sat: 5, sun: 6 };

function absoluteUrl(url: string): string {
  return url.startsWith("http") ? url : `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

/** "0142611421" or "254142611421" → "+254142611421". Returns null if it doesn't look like a number. */
export function kenyanPhone(raw: string | null): string | null {
  const digits = (raw || "").replace(/[^0-9]/g, "");
  if (digits.length < 9) return null;
  if (digits.startsWith("254")) return `+${digits}`;
  if (digits.startsWith("0")) return `+254${digits.slice(1)}`;
  return `+254${digits}`;
}

function to24h(h: string, m: string | undefined, ampm: string | undefined): string | null {
  let hour = Number(h);
  const minute = Number(m ?? "0");
  if (Number.isNaN(hour) || hour > 23 || minute > 59) return null;
  const p = (ampm || "").toLowerCase();
  if (p === "pm" && hour < 12) hour += 12;
  if (p === "am" && hour === 12) hour = 0;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

/**
 * Reads opening hours written in plain words, like "Mon–Sat 9:00 AM – 6:00 PM"
 * or "Mon-Fri 9am-6pm, Sat 10am-4pm". Anything it can't read is left out
 * rather than guessed.
 */
export function parseOpeningHours(text: string | null): Json[] {
  if (!text) return [];
  const specs: Json[] = [];
  const dash = "\\s*[-–—to]+\\s*";
  const time = "(\\d{1,2})(?::(\\d{2}))?\\s*(am|pm)?";
  const re = new RegExp(`([A-Za-z]{3})[a-z]*(?:${dash}([A-Za-z]{3})[a-z]*)?[,:\\s]+${time}${dash}${time}`, "gi");
  for (const m of text.matchAll(re)) {
    const start = DAY_PREFIX[m[1].toLowerCase()];
    const end = m[2] ? DAY_PREFIX[m[2].toLowerCase()] : start;
    if (start === undefined || end === undefined || end < start) continue;
    const opens = to24h(m[3], m[4], m[5] || m[8]);
    const closes = to24h(m[6], m[7], m[8]);
    if (!opens || !closes) continue;
    specs.push({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAYS.slice(start, end + 1),
      opens,
      closes,
    });
  }
  return specs;
}

/** Pulls "lat,lng" out of a Google Maps link, if it has one. */
function geoFromMapUrl(url: string | null): Json | undefined {
  const m = (url || "").match(/(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/);
  if (!m) return undefined;
  return { "@type": "GeoCoordinates", latitude: Number(m[1]), longitude: Number(m[2]) };
}

function postalAddress(address: string | null): Json {
  // The admin address may be just "Nakuru, Kenya": only keep a street line if there's more than that.
  const street = (address || "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s && !/^(nakuru|kenya)$/i.test(s))
    .join(", ");
  return {
    "@type": "PostalAddress",
    ...(street ? { streetAddress: street } : {}),
    addressLocality: "Nakuru",
    addressCountry: "KE",
  };
}

/** The shop itself: name, location, hours, phone and social pages. Used on the home and contact pages. */
export function storeSchema(s: Settings): Json {
  const phone = kenyanPhone(s.phone) || kenyanPhone(s.whatsapp_number);
  const hours = parseOpeningHours(s.hours);
  const geo = geoFromMapUrl(s.map_url);
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": STORE_ID,
    name: s.business_name,
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    logo: `${SITE_URL}/icon`,
    description:
      "Family-run beauty shop in Nakuru selling genuine Darling braids, perfumes, skincare, haircare and makeup. Order on WhatsApp for delivery in Nakuru and surrounding areas.",
    ...(phone ? { telephone: phone } : {}),
    ...(s.email ? { email: s.email } : {}),
    address: postalAddress(s.address),
    ...(geo ? { geo } : {}),
    ...(s.map_url ? { hasMap: s.map_url } : {}),
    ...(hours.length ? { openingHoursSpecification: hours } : {}),
    areaServed: { "@type": "City", name: "Nakuru" },
    currenciesAccepted: "KES",
    sameAs: socialLinks(s).map((l) => l.href),
  };
}

/** Tells Google the site's name, so it can show "Darim Luxe Cosmetics" instead of the web address. */
export function websiteSchema(s: Settings): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: s.business_name,
    url: SITE_URL,
    publisher: { "@id": STORE_ID },
  };
}

/**
 * One product, with its price in KSh. Returns null for products with no price
 * ("Ask for price"): Google needs a price for product results, and we won't invent one.
 */
export function productSchema(p: Product, s: Settings): Json | null {
  if (!p.price_kes) return null;
  const url = `${SITE_URL}/shop/${p.category_id}/${p.id}`;
  const description = p.description || p.short_description;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: p.name,
    url,
    sku: p.id,
    ...(p.image_url ? { image: [absoluteUrl(p.image_url)] } : {}),
    ...(description ? { description } : {}),
    offers: {
      "@type": "Offer",
      url,
      price: p.price_kes,
      priceCurrency: "KES",
      availability: p.in_stock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: s.business_name, url: SITE_URL },
    },
  };
}

/** The "Home › Shop › Category › Product" trail Google can show above a result. */
export function breadcrumbSchema(category: Pick<Category, "id" | "name">, product?: Pick<Product, "id" | "name">): Json {
  const items = [
    { name: "Home", url: SITE_URL },
    { name: "Shop", url: `${SITE_URL}/shop` },
    { name: category.name, url: `${SITE_URL}/shop/${category.id}` },
    ...(product ? [{ name: product.name, url: `${SITE_URL}/shop/${category.id}/${product.id}` }] : []),
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}
