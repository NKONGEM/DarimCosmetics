/** Puts schema.org data on the page as a hidden <script> that Google reads. Customers don't see it. */
export default function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] | null }) {
  if (!data) return null;
  // Escape "<" so text from the admin (like a product name) can never close the script tag early.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
