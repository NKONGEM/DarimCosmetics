import { STARTER_CATEGORIES, STARTER_PRODUCTS } from "@/lib/starter-catalogue";
import { runStarterSetup } from "./actions";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ done?: string }> };

export default async function SetupPage({ searchParams }: Props) {
  const { done } = await searchParams;
  const categoryName = (id: string) => STARTER_CATEGORIES.find((c) => c.id === id)?.name ?? id;

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-serif mb-1">Load your real products</h1>
      <p className="text-brand-black/60 mb-6 text-sm">
        One click adds the {STARTER_PRODUCTS.length} products below with your prices and photos, hides the
        [SAMPLE] demo products, fills in the About page and adds your shop&rsquo;s map pin. Anything you
        have already edited stays as it is. You can change or hide any product afterwards under Products.
      </p>

      {done !== undefined ? (
        <div className="bg-green-50 border border-green-200 text-green-800 rounded p-4 mb-8 text-sm">
          Done. {done} new product{done === "1" ? "" : "s"} added. Open your shop to see them.
        </div>
      ) : (
        <form action={runStarterSetup} className="mb-8">
          <button
            type="submit"
            className="bg-brand-gold text-white text-xs uppercase tracking-widest font-semibold px-6 py-3 rounded hover:opacity-90"
          >
            Load my products now
          </button>
        </form>
      )}

      <div className="bg-white border border-brand-cream-dark rounded">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-brand-cream-dark">
              <th className="p-3">Product</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Photo</th>
            </tr>
          </thead>
          <tbody>
            {STARTER_PRODUCTS.map((p) => (
              <tr key={p.id} className="border-b border-brand-cream-dark last:border-0 align-top">
                <td className="p-3">
                  <div className="font-medium">{p.name}</div>
                  <div className="text-brand-black/60">{p.short_description}</div>
                </td>
                <td className="p-3">{categoryName(p.category_id)}</td>
                <td className="p-3 whitespace-nowrap">{p.price_kes ? `KSh ${p.price_kes}` : "Ask for price"}</td>
                <td className="p-3">{p.image_url ? "Yes" : "Not yet"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
