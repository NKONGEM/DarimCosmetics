import type { Settings } from "./data";
import { SHOP_FACEBOOK_URL } from "./starter-catalogue";

/** The demo Instagram link from the original sample data: never shown, since it isn't Darim's. */
const PLACEHOLDER_INSTAGRAM = "https://instagram.com/darimluxe";

export function socialLinks(s: Settings): { label: string; href: string }[] {
  const links: { label: string; href: string }[] = [];
  links.push({ label: "Facebook", href: s.facebook_url || SHOP_FACEBOOK_URL });
  if (s.instagram_url && s.instagram_url !== PLACEHOLDER_INSTAGRAM) links.push({ label: "Instagram", href: s.instagram_url });
  if (s.tiktok_url) links.push({ label: "TikTok", href: s.tiktok_url });
  return links;
}
