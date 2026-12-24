import type { Metadata } from "next";
import LegalPage, { contactLine, type LegalSection } from "@/components/LegalPage";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms & Conditions | Darim Luxe Cosmetics",
  description:
    "Terms and conditions for buying from Darim Luxe Cosmetics in Nakuru: orders, prices, payment, delivery, returns and refunds.",
};

export default async function TermsAndConditionsPage() {
  const s = await getSettings();
  const name = s.business_name || "Darim Luxe Cosmetics";

  const sections: LegalSection[] = [
    {
      heading: "Who we are",
      paragraphs: [
        `${name} ("we", "us", "our") is a beauty shop based in Kaptembwa, Nakuru, Kenya. We sell braids and hair extensions, perfumes and perfume oils, skincare, haircare, makeup and accessories in our shop and through this website, WhatsApp and our social media pages.`,
        "These Terms and Conditions apply to every order you place with us, whether in the shop, on this website, on WhatsApp, or through Facebook, Instagram or TikTok. By placing an order you agree to them.",
      ],
    },
    {
      heading: "Products and descriptions",
      paragraphs: [
        "We sell genuine products from the brands we stock. We describe and photograph each product as accurately as we can, but colours on screen can differ slightly from the real item, and packaging may change when a supplier updates it.",
        "Cosmetics can affect people differently. Please read the label, check the ingredients for anything you are allergic to, and do a small patch test before using a new skincare, haircare or fragrance product. Stop using a product and seek medical advice if it causes irritation.",
      ],
    },
    {
      heading: "Prices",
      paragraphs: [
        "All prices are in Kenya Shillings (KES) and include any applicable taxes. Delivery charges are not included in product prices and will be confirmed before you pay.",
        "Prices and stock can change without notice. If we have shown a wrong price by mistake, we will tell you before you pay and you can choose to go ahead at the correct price or cancel.",
      ],
    },
    {
      heading: "Placing an order",
      paragraphs: [
        "You can order in our shop, by WhatsApp or phone, or through this website. An order is confirmed only when we reply to confirm the items, the total price including delivery, and the delivery details.",
        "We may decline or cancel an order if an item is out of stock, if a price was shown in error, or if we cannot reach you to confirm delivery. If you have already paid for an order we cancel, we will refund you in full.",
      ],
    },
    {
      heading: "Payment",
      paragraphs: [
        "We accept M-Pesa and cash. For delivery orders we may ask you to pay in full before dispatch, or we may agree payment on delivery. We will confirm the payment option for your order before it is sent.",
        "Only pay to the M-Pesa till, paybill or number that we give you directly. We will never ask for your M-Pesa PIN or any password.",
      ],
    },
    {
      heading: "Delivery and collection",
      paragraphs: [
        "We deliver within Nakuru and surrounding areas, and can send orders to other towns through a courier or matatu parcel service. We will confirm the delivery cost and expected delivery time when we confirm your order.",
        "Delivery times are estimates. We are not responsible for delays caused by couriers, weather, road conditions or other events outside our control, but we will keep you updated.",
        "Please check your parcel when you receive it. If anything is missing, damaged or wrong, tell us within 48 hours of delivery so that we can put it right.",
        "You are also welcome to collect your order from our shop during opening hours.",
      ],
    },
    {
      heading: "Returns and exchanges",
      paragraphs: [
        "Because many of our products are used on the skin and hair, we can only accept returns of items that are unopened, unused, and in their original sealed packaging. You can return or exchange such an item within 7 days of receiving it, with proof of purchase (an M-Pesa message or receipt).",
        "For hygiene and safety reasons, we cannot accept returns of:",
      ],
      bullets: [
        "opened or used skincare, haircare, makeup or lip products;",
        "perfume oils and refills that have been dispensed for you, and perfumes with a broken seal;",
        "braids and hair extensions whose pack has been opened;",
        "earrings and other pierced jewellery, for hygiene reasons;",
        "items bought on clearance or marked as final sale.",
      ],
    },
    {
      heading: "Damaged, faulty or wrong items",
      paragraphs: [
        "If you receive an item that is damaged, faulty, expired or not what you ordered, tell us within 48 hours of delivery and send a photo. We will replace it or refund you in full, including the delivery charge for that item. Your rights under the Consumer Protection Act, 2012 are not affected by this policy.",
      ],
    },
    {
      heading: "Refunds",
      paragraphs: [
        "Once we accept a return, or agree that an item was damaged or wrong, we will refund you to the M-Pesa number you paid from, or in cash at the shop, within 7 days. Delivery charges are refunded only when the item was damaged, faulty or wrong, or when we cancelled the order.",
      ],
    },
    {
      heading: "Promotions and adverts",
      paragraphs: [
        "Offers that we run in our shop, on this website or in adverts on Facebook, Instagram, TikTok or other platforms are valid only for the period and the items shown, and while stocks last. We may end an offer early if stock runs out.",
        "This website and our adverts are not sponsored, endorsed or administered by, or associated with, Meta (Facebook and Instagram) or TikTok.",
      ],
    },
    {
      heading: "Our liability",
      paragraphs: [
        "We are responsible for the products we sell being as described and of satisfactory quality. We are not responsible for reactions caused by an allergy to a listed ingredient, by using a product in a way not shown on its label, or by not doing a patch test. Nothing in these terms limits any liability that cannot be limited under Kenyan law.",
      ],
    },
    {
      heading: "Your personal information",
      paragraphs: [
        "We use your name, phone number and delivery details only to process and deliver your order and to keep in touch with you about it. Our Privacy Policy explains how we handle your information.",
      ],
    },
    {
      heading: "Changes to these terms",
      paragraphs: [
        "We may update these terms from time to time. The version on this page on the day you place your order is the one that applies to that order.",
      ],
    },
    {
      heading: "Governing law and disputes",
      paragraphs: [
        "These terms are governed by the laws of Kenya. If you are unhappy, please contact us first and we will do our best to resolve it quickly. If we cannot agree, the dispute may be taken to the courts of Kenya.",
      ],
    },
    {
      heading: "Contact us",
      paragraphs: [contactLine(s)],
    },
  ];

  return (
    <LegalPage
      title="Terms & Conditions"
      intro={`Please read these terms before you buy from ${name}. They explain how ordering, payment, delivery, returns and refunds work.`}
      sections={sections}
    />
  );
}
