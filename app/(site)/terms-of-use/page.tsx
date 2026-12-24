import type { Metadata } from "next";
import LegalPage, { contactLine, type LegalSection } from "@/components/LegalPage";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms of Use | Darim Luxe Cosmetics",
  description: "The rules for using the Darim Luxe Cosmetics website.",
};

export default async function TermsOfUsePage() {
  const s = await getSettings();
  const name = s.business_name || "Darim Luxe Cosmetics";

  const sections: LegalSection[] = [
    {
      heading: "About this website",
      paragraphs: [
        `This website, darimcosmetics.co.ke, is owned and run by ${name}, a beauty shop in Kaptembwa, Nakuru, Kenya. By using the website you agree to these Terms of Use. If you do not agree, please do not use the website.`,
        "Buying from us is covered by our Terms & Conditions, and the way we handle your information is covered by our Privacy Policy. Both form part of these Terms of Use.",
      ],
    },
    {
      heading: "Who can use the website",
      paragraphs: [
        "You can browse the website at any age. To place an order or send us your details you must be 18 or older, or have the permission of a parent or guardian.",
      ],
    },
    {
      heading: "Using the website properly",
      paragraphs: ["When you use this website you agree not to:"],
      bullets: [
        "break any law, or use the website for fraud or to mislead anyone;",
        "send false information, or pretend to be someone else, when you contact us or order;",
        "send spam, abusive or offensive messages through our contact form;",
        "try to hack, overload or disrupt the website, or get into areas you are not allowed to, such as the admin area;",
        "copy or scrape the website's content or data using automated tools.",
      ],
    },
    {
      heading: "Our content",
      paragraphs: [
        `The text, photos, videos, logo and design of this website belong to ${name} or are used with permission. You may view and share links to our pages, but you may not copy, sell or reuse our photos or content for commercial purposes without our written permission.`,
        "Brand names and logos of the products we sell belong to their owners. Showing them on our website does not mean those brands endorse us.",
      ],
    },
    {
      heading: "Product information",
      paragraphs: [
        "We work to keep product details, prices and stock up to date, but mistakes can happen. Information on the website is for general guidance and is not medical or dermatological advice. If you have a skin or scalp condition, please speak to a qualified professional before using a new product.",
      ],
    },
    {
      heading: "Links to other websites and apps",
      paragraphs: [
        "Our website links to WhatsApp, Facebook, Instagram, TikTok and maps. Those services are run by other companies and have their own terms and privacy policies. We are not responsible for their content or how they handle your information.",
        "This website is not part of, sponsored by or endorsed by Meta Platforms, Inc. (Facebook, Instagram, WhatsApp) or TikTok. Facebook and Instagram are trademarks of Meta Platforms, Inc.",
      ],
    },
    {
      heading: "Availability",
      paragraphs: [
        "We try to keep the website running at all times, but we cannot promise that it will always be available or free of errors. We may change, pause or remove any part of the website at any time.",
      ],
    },
    {
      heading: "Limitation of liability",
      paragraphs: [
        "To the extent allowed by Kenyan law, we are not liable for any loss caused by the website being unavailable, by errors on it, or by your use of other websites linked from it. Nothing in these terms limits your rights as a consumer under the Consumer Protection Act, 2012.",
      ],
    },
    {
      heading: "Changes to these terms",
      paragraphs: [
        "We may update these Terms of Use from time to time. The date at the top of this page shows when they were last changed. Using the website after a change means you accept the updated terms.",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: ["These Terms of Use are governed by the laws of Kenya, and the courts of Kenya have jurisdiction."],
    },
    {
      heading: "Contact us",
      paragraphs: [contactLine(s)],
    },
  ];

  return (
    <LegalPage
      title="Terms of Use"
      intro={`These terms explain the rules for using the ${name} website.`}
      sections={sections}
    />
  );
}
