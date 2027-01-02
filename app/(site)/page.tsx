import Link from "next/link";
import { getShopCategories, getSettings } from "@/lib/data";
import CategoryCard from "@/components/CategoryCard";
import JsonLd from "@/components/JsonLd";
import { storeSchema, websiteSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, settings] = await Promise.all([getShopCategories(), getSettings()]);

  return (
    <>
      <JsonLd data={[websiteSchema(settings), storeSchema(settings)]} />
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-16 md:pt-24 md:pb-16 text-center">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-[56px] leading-[1.05] text-brand-black mb-6">
          Braids, perfumes and beauty, all in one Nakuru shop.
        </h1>
        <p className="text-ink-500 text-lg leading-relaxed max-w-xl mx-auto mb-8">
          {settings.business_name} stocks genuine Darling braids, perfume gift sets and refills,
          skincare and makeup at fair prices. Order on WhatsApp for delivery in Nakuru and nearby
          areas, or visit the shop.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center bg-gold-500 text-brand-black text-sm font-semibold px-8 py-4 rounded shadow-sm hover:bg-gold-600 transition-colors"
          >
            Shop the Collection
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center border border-ink-500 text-brand-black text-sm font-semibold px-8 py-4 rounded hover:bg-black/5 transition-colors"
          >
            Visit Our Shop
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-serif text-3xl md:text-[32px] text-brand-black mb-3">Shop by category</h2>
          <p className="text-ink-500">
            From braid day to date night: hair, scent, skin and makeup in one place.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {categories.map((c) => (
            <CategoryCard key={c.id} category={c} />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24 grid md:grid-cols-2 gap-14 items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/products/01-darling-braids-wall.jpg"
          alt="The Darling braids wall at Darim Luxe Cosmetics in Nakuru"
          className="h-[420px] w-full object-cover rounded-md"
        />
        <div>
          <h2 className="font-serif text-3xl md:text-[32px] text-brand-black mb-4">
            Not sure where to start?
          </h2>
          <p className="text-ink-500 leading-relaxed mb-7">
            Tell us the look you want, your budget or the colour you&rsquo;re after, and we&rsquo;ll
            help you pick the right braids, scent or skincare. Message us on WhatsApp or ask in the shop.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-gold-500 text-brand-black text-sm font-semibold px-8 py-4 rounded shadow-sm hover:bg-gold-600 transition-colors"
          >
            Ask Us for Advice
          </Link>
        </div>
      </section>

      <div className="bg-cream-200 py-10 px-6 text-center">
        <p className="text-ink-300 text-xs uppercase tracking-[0.14em] mb-5">
          Brands we&rsquo;re proud to stock
        </p>
        <div className="flex flex-wrap justify-center gap-9 text-sm text-ink-500">
          <span>Darling</span>
          <span>Bamsi</span>
          <span>Dr Rashel</span>
          <span>Al Rehab</span>
          <span>Movit</span>
          <span>Olive Sheen</span>
        </div>
      </div>

      <section className="px-6 py-24 text-center">
        <h2 className="font-serif text-3xl md:text-[32px] text-brand-black mb-4">
          Two ways to shop with us
        </h2>
        <p className="text-ink-500 max-w-lg mx-auto mb-8 leading-relaxed">
          Order on WhatsApp for delivery in Nakuru and the surrounding areas, or come see and test
          products in person at our Nakuru shop. We&rsquo;re happy to help either way.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center bg-gold-500 text-brand-black text-sm font-semibold px-8 py-4 rounded shadow-sm hover:bg-gold-600 transition-colors"
          >
            Shop Online
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-brand-black text-white text-sm font-semibold px-8 py-4 rounded hover:bg-ink-700 transition-colors"
          >
            Get Directions to Our Store
          </Link>
        </div>
      </section>
    </>
  );
}
