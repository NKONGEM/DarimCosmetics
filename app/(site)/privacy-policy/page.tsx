import type { Metadata } from "next";
import LegalPage, { contactLine, type LegalSection } from "@/components/LegalPage";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy | Darim Luxe Cosmetics",
  description:
    "How Darim Luxe Cosmetics collects, uses and protects your personal information, including data from our website and adverts.",
};

export default async function PrivacyPolicyPage() {
  const s = await getSettings();
  const name = s.business_name || "Darim Luxe Cosmetics";

  const sections: LegalSection[] = [
    {
      heading: "Who we are",
      paragraphs: [
        `${name} is a beauty shop in Kaptembwa, Nakuru, Kenya, and runs the website darimcosmetics.co.ke. We are responsible for the personal information described in this policy, and we handle it in line with the Kenya Data Protection Act, 2019.`,
      ],
    },
    {
      heading: "Information we collect",
      paragraphs: ["We only collect what we need to serve you:"],
      bullets: [
        "Details you give us: your name, phone number, email address, delivery location and your message, when you use our contact form, order, or message us on WhatsApp, Facebook, Instagram or TikTok.",
        "Order details: what you bought, how much you paid, and your M-Pesa transaction message as proof of payment. We never see or store your M-Pesa PIN.",
        "Website usage information: your device and browser type, the pages you visit and how you arrived on our site, collected through cookies and similar tools (see section 5).",
        "Information from advertising platforms: if you respond to one of our adverts, for example through a Facebook or Instagram lead form, we receive the details you chose to submit in that form.",
      ],
    },
    {
      heading: "How we use your information",
      bullets: [
        "to confirm, deliver and support your orders;",
        "to reply to your questions and messages;",
        "to tell you about new stock and offers, only if you have agreed to hear from us (you can opt out at any time);",
        "to understand which products and adverts work, and to improve our website;",
        "to show relevant adverts to people who have visited our website or engaged with our pages;",
        "to keep records required by law, such as sales and tax records, and to prevent fraud.",
      ],
    },
    {
      heading: "Who we share it with",
      paragraphs: [
        "We do not sell your personal information. We share it only with:",
      ],
      bullets: [
        "delivery riders and couriers, who receive your name, phone number and delivery location to deliver your order;",
        "Safaricom M-Pesa, when you make a payment;",
        "the companies that host and run our website and messages, such as Cloudflare;",
        "advertising and analytics partners, such as Meta (Facebook and Instagram), TikTok and Google, as described in section 5;",
        "the authorities, when the law requires it.",
      ],
    },
    {
      heading: "Cookies, Meta Pixel and advertising",
      paragraphs: [
        "Our website uses, or may use, cookies and similar tools such as the Meta Pixel, the TikTok Pixel and Google Analytics. These tools collect information such as the pages you view, the products you look at and the actions you take on our site. Meta, TikTok and Google may use this information, together with information they already hold, to measure our adverts and to show you adverts on their platforms.",
        "You can control this by blocking or deleting cookies in your browser settings, by changing your ad preferences in your Facebook or Instagram settings (Settings > Accounts Center > Ad preferences), or at www.youronlinechoices.eu and optout.aboutads.info. Blocking cookies will not stop the website from working.",
      ],
    },
    {
      heading: "How long we keep it",
      paragraphs: [
        "We keep messages and order details for as long as we need them to serve you, and sales records for as long as Kenyan tax law requires (usually 5 years). After that we delete them or make them anonymous.",
      ],
    },
    {
      heading: "How we protect it",
      paragraphs: [
        "Our website runs over a secure (HTTPS) connection, and only the shop owner and authorised staff can see customer messages and orders. No method is 100% secure, but we take reasonable steps to protect your information from loss, misuse and unauthorised access.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: ["Under the Data Protection Act, 2019, you have the right to:"],
      bullets: [
        "know what personal information we hold about you and get a copy of it;",
        "ask us to correct information that is wrong;",
        "ask us to delete your information;",
        "object to, or stop, marketing messages and the use of your information for advertising;",
        "complain to the Office of the Data Protection Commissioner (www.odpc.go.ke).",
      ],
    },
    {
      heading: "How to delete your data",
      paragraphs: [
        "To ask us to delete the personal information we hold about you, including information we received through Facebook, Instagram or a lead form, send us a message with the subject \"Delete my data\" and the name and phone number you used with us. We will confirm and delete it within 30 days, except records we must keep by law.",
      ],
    },
    {
      heading: "Children",
      paragraphs: [
        "Our website and adverts are meant for adults. We do not knowingly collect personal information from children under 18. Kids' products are sold to their parents or guardians.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "We may update this policy from time to time. The date at the top of this page shows when it was last changed.",
      ],
    },
    {
      heading: "Contact us",
      paragraphs: [contactLine(s)],
    },
  ];

  return (
    <LegalPage
      title="Privacy Policy"
      intro={`This policy explains what personal information ${name} collects, why we collect it, who we share it with and the choices you have.`}
      sections={sections}
    />
  );
}
