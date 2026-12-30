import { getDB } from "./db";
import { ABOUT_PAGE_TEXT, REMOVED_PRODUCT_IDS, SHOP_HOURS, SHOP_MAP_URL, STARTER_CATEGORIES, STARTER_PRODUCTS } from "./starter-catalogue";

export interface Category {
  id: string;
  name: string;
  description: string | null;
  sort_order: number;
}

export interface Product {
  id: string;
  name: string;
  category_id: string;
  price_kes: number | null;
  short_description: string | null;
  description: string | null;
  image_url: string | null;
  in_stock: number;
  featured: number;
  status: "draft" | "published";
  seo_title: string | null;
  seo_description: string | null;
}

export interface Settings {
  id: number;
  business_name: string;
  phone: string | null;
  whatsapp_number: string | null;
  email: string | null;
  address: string | null;
  hours: string | null;
  map_url: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  tiktok_url: string | null;
  announcement_text: string | null;
}

export interface PageContent {
  id: string;
  title: string;
  content: string | null;
  seo_title: string | null;
  seo_description: string | null;
}

// ── Reads (used by the public site and the admin dashboard) ───────────────

export async function getSettings(): Promise<Settings> {
  const db = getDB();
  const row = await db.prepare("SELECT * FROM settings WHERE id = 1").first<Settings>();
  if (!row) throw new Error("Site settings row is missing — run schema.sql + seed.sql.");
  return row;
}

export async function getCategories(): Promise<Category[]> {
  const db = getDB();
  const { results } = await db.prepare("SELECT * FROM categories ORDER BY sort_order").all<Category>();
  return results;
}

/** Categories that have at least one published product: what the public site shows. */
export async function getShopCategories(): Promise<Category[]> {
  const db = getDB();
  const { results } = await db
    .prepare(
      `SELECT c.* FROM categories c
       WHERE EXISTS (SELECT 1 FROM products p WHERE p.category_id = c.id AND p.status = 'published')
       ORDER BY c.sort_order`
    )
    .all<Category>();
  return results;
}

export async function getCategory(id: string): Promise<Category | null> {
  const db = getDB();
  return db.prepare("SELECT * FROM categories WHERE id = ?").bind(id).first<Category>();
}

export async function getProducts(
  opts: { status?: "draft" | "published" | "all"; categoryId?: string; featuredOnly?: boolean } = {}
): Promise<Product[]> {
  const { status = "published", categoryId, featuredOnly = false } = opts;
  const db = getDB();
  const clauses: string[] = [];
  const params: unknown[] = [];

  if (status !== "all") {
    clauses.push("status = ?");
    params.push(status);
  }
  if (categoryId) {
    clauses.push("category_id = ?");
    params.push(categoryId);
  }
  if (featuredOnly) {
    clauses.push("featured = 1");
  }

  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const { results } = await db
    .prepare(`SELECT * FROM products ${where} ORDER BY updated_at DESC`)
    .bind(...params)
    .all<Product>();
  return results;
}

export async function getProduct(id: string): Promise<Product | null> {
  const db = getDB();
  return db.prepare("SELECT * FROM products WHERE id = ?").bind(id).first<Product>();
}

export async function getPage(id: string): Promise<PageContent | null> {
  const db = getDB();
  return db.prepare("SELECT * FROM pages WHERE id = ?").bind(id).first<PageContent>();
}

export interface Message {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  is_read: number;
  created_at: string;
}

export async function getMessages(): Promise<Message[]> {
  const db = getDB();
  const { results } = await db.prepare("SELECT * FROM messages ORDER BY created_at DESC").all<Message>();
  return results;
}

export async function markMessageRead(id: number): Promise<void> {
  const db = getDB();
  await db.prepare("UPDATE messages SET is_read = 1 WHERE id = ?").bind(id).run();
}

// This one is called from the public Contact page's form, so it stays
// separate from the "admin only" writes below.
export async function createMessage(data: { name: string; email: string; phone?: string; message: string }): Promise<void> {
  const db = getDB();
  await db
    .prepare("INSERT INTO messages (name, email, phone, message) VALUES (?,?,?,?)")
    .bind(data.name, data.email, data.phone ?? null, data.message)
    .run();
}

// ── Writes (used only by the admin dashboard, which is behind Clerk login) ─

export async function upsertProduct(product: Product): Promise<void> {
  const db = getDB();
  const existing = await db.prepare("SELECT id FROM products WHERE id = ?").bind(product.id).first();
  if (existing) {
    await db
      .prepare(
        `UPDATE products SET name=?, category_id=?, price_kes=?, short_description=?, description=?,
         image_url=?, in_stock=?, featured=?, status=?, seo_title=?, seo_description=?, updated_at=datetime('now')
         WHERE id=?`
      )
      .bind(
        product.name,
        product.category_id,
        product.price_kes,
        product.short_description,
        product.description,
        product.image_url,
        product.in_stock,
        product.featured,
        product.status,
        product.seo_title,
        product.seo_description,
        product.id
      )
      .run();
  } else {
    await db
      .prepare(
        `INSERT INTO products
         (id, name, category_id, price_kes, short_description, description, image_url, in_stock, featured, status, seo_title, seo_description)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`
      )
      .bind(
        product.id,
        product.name,
        product.category_id,
        product.price_kes,
        product.short_description,
        product.description,
        product.image_url,
        product.in_stock,
        product.featured,
        product.status,
        product.seo_title,
        product.seo_description
      )
      .run();
  }
}

export async function deleteProduct(id: string): Promise<void> {
  const db = getDB();
  await db.prepare("DELETE FROM products WHERE id = ?").bind(id).run();
}

export async function updatePage(id: string, data: Partial<PageContent>): Promise<void> {
  const db = getDB();
  await db
    .prepare(
      `UPDATE pages SET title=?, content=?, seo_title=?, seo_description=?, updated_at=datetime('now') WHERE id=?`
    )
    .bind(data.title, data.content, data.seo_title, data.seo_description, id)
    .run();
}

export async function updateSettings(data: Partial<Settings>): Promise<void> {
  const db = getDB();
  await db
    .prepare(
      `UPDATE settings SET business_name=?, phone=?, whatsapp_number=?, email=?, address=?, hours=?,
       map_url=?, instagram_url=?, facebook_url=?, tiktok_url=?, announcement_text=? WHERE id=1`
    )
    .bind(
      data.business_name,
      data.phone,
      data.whatsapp_number,
      data.email,
      data.address,
      data.hours,
      data.map_url,
      data.instagram_url,
      data.facebook_url,
      data.tiktok_url,
      data.announcement_text
    )
    .run();
}

/**
 * One-click setup from /admin/setup. Safe to run more than once:
 * - categories get their new names and order (new ones are added),
 * - starter products are added only if they don't exist yet (edits are kept),
 *   and a price is filled in only where the product still says "Ask for price",
 * - the [SAMPLE] demo products are hidden (set to draft, not deleted),
 * - the About text, map link and opening hours are filled in only if they're still placeholders.
 * Returns how many new products were added.
 */
export async function loadStarterCatalogue(): Promise<number> {
  const db = getDB();
  const before = await db.prepare("SELECT COUNT(*) AS n FROM products").first<{ n: number }>();

  const statements = [
    ...STARTER_CATEGORIES.map((c) =>
      db
        .prepare(
          `INSERT INTO categories (id, name, description, sort_order) VALUES (?,?,?,?)
           ON CONFLICT(id) DO UPDATE SET name=excluded.name, description=excluded.description, sort_order=excluded.sort_order`
        )
        .bind(c.id, c.name, c.description, c.sort_order)
    ),
    ...STARTER_PRODUCTS.map((p) =>
      db
        .prepare(
          `INSERT OR IGNORE INTO products
           (id, name, category_id, price_kes, short_description, description, image_url, in_stock, featured, status, seo_title, seo_description)
           VALUES (?,?,?,?,?,?,?,1,?,'published',?,?)`
        )
        .bind(
          p.id,
          p.name,
          p.category_id,
          p.price_kes,
          p.short_description,
          p.description,
          p.image_url,
          p.featured,
          `${p.name} | Darim Luxe Cosmetics, Nakuru`,
          p.short_description
        )
    ),
    // Fill in prices confirmed after the first load, only where the site still says "Ask for price".
    ...STARTER_PRODUCTS.filter((p) => p.price_kes !== null).map((p) =>
      db
        .prepare(
          `UPDATE products SET price_kes=?, short_description=?, description=?, seo_description=?, updated_at=datetime('now')
           WHERE id=? AND price_kes IS NULL`
        )
        .bind(p.price_kes, p.short_description, p.description, p.short_description, p.id)
    ),
    ...REMOVED_PRODUCT_IDS.map((id) =>
      db.prepare(`UPDATE products SET status='draft', featured=0, updated_at=datetime('now') WHERE id=?`).bind(id)
    ),
    db.prepare(`UPDATE products SET status='draft', featured=0, updated_at=datetime('now') WHERE name LIKE '%[SAMPLE]%'`),
    db
      .prepare(
        `UPDATE pages SET content=?, seo_description=?, updated_at=datetime('now')
         WHERE id='about' AND (content IS NULL OR content LIKE 'PLACEHOLDER%')`
      )
      .bind(
        ABOUT_PAGE_TEXT,
        "Darim Luxe Cosmetics is a family-run beauty shop in Nakuru, opened in 2025 by Dorcas and Munene. Genuine Darling braids, perfumes, skincare and makeup. Order on WhatsApp."
      ),
    db
      .prepare(`UPDATE settings SET hours=? WHERE id=1 AND (hours IS NULL OR hours='' OR hours LIKE '%Sun 11%')`)
      .bind(SHOP_HOURS),
    db
      .prepare(`UPDATE settings SET map_url=? WHERE id=1 AND (map_url IS NULL OR map_url='' OR map_url='https://maps.google.com')`)
      .bind(SHOP_MAP_URL),
  ];
  await db.batch(statements);

  const after = await db.prepare("SELECT COUNT(*) AS n FROM products").first<{ n: number }>();
  return (after?.n ?? 0) - (before?.n ?? 0);
}
