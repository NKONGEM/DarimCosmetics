import Link from "next/link";

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export const LEGAL_LAST_UPDATED = "24 December 2026";

export const LEGAL_LINKS = [
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/terms-of-use", label: "Terms of Use" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];

export default function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <section className="px-6 py-16 text-center bg-brand-cream">
        <h1 className="text-3xl">{title}</h1>
        <p className="mt-3 text-sm text-ink-500">Last updated: {LEGAL_LAST_UPDATED}</p>
      </section>
      <article className="px-6 py-14 max-w-3xl mx-auto text-brand-black/85 leading-relaxed">
        <p className="mb-8">{intro}</p>
        {sections.map((s, i) => (
          <section key={s.heading} className="mb-8">
            <h2 className="text-xl text-brand-black mb-3">
              {i + 1}. {s.heading}
            </h2>
            {s.paragraphs?.map((p, j) => (
              <p key={j} className="mb-3">
                {p}
              </p>
            ))}
            {s.bullets && (
              <ul className="list-disc pl-6 space-y-1.5 mb-3">
                {s.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <nav className="mt-12 pt-6 border-t border-ink-100 flex flex-wrap gap-6 text-sm">
          {LEGAL_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-gold-600 hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
      </article>
    </>
  );
}

/** "Call 07..., WhatsApp ..., email ..." built from whatever the admin has filled in. */
export function contactLine(s: {
  phone: string | null;
  whatsapp_number: string | null;
  email: string | null;
  address: string | null;
}): string {
  const parts: string[] = [];
  if (s.whatsapp_number) parts.push(`WhatsApp +${s.whatsapp_number.replace(/^\+/, "")}`);
  if (s.phone) parts.push(`phone ${s.phone}`);
  if (s.email) parts.push(`email ${s.email}`);
  const how = parts.length ? parts.join(", ") : "the details on our Contact page";
  const where = s.address ? ` You can also visit us at ${s.address}.` : "";
  return `You can reach us by ${how}, or through the form on our Contact page.${where}`;
}
