/**
 * Darim's real starting catalogue, built from the prices Nkonge confirmed
 * (Nov–Dec 2026). The owner loads it once from /admin/setup with one click.
 *
 * Loading it never overwrites anything already edited in the dashboard:
 * products are only added if a product with the same id doesn't exist yet.
 * After loading, every product can be edited or hidden from /admin/products.
 *
 * price_kes is the lowest price when an item comes in several sizes or
 * styles; the short description then gives the full price list.
 * null shows "Ask for price" on the site.
 */

export interface StarterCategory {
  id: string;
  name: string;
  description: string;
  sort_order: number;
}

export interface StarterProduct {
  id: string;
  name: string;
  category_id: string;
  price_kes: number | null;
  short_description: string;
  description: string;
  image_url: string | null;
  featured: 0 | 1;
}

export const STARTER_CATEGORIES: StarterCategory[] = [
  { id: "braids-hair", name: "Braids & Hair Extensions", description: "Genuine Darling braids, curls, crochet and ponytails.", sort_order: 1 },
  { id: "body-fragrance", name: "Perfumes", description: "Perfume gift sets, bottled perfumes and oil refills by the ml.", sort_order: 2 },
  { id: "skincare", name: "Skincare", description: "Serums, sunscreen, scrubs, soaps and soothing gels.", sort_order: 3 },
  { id: "makeup", name: "Makeup & Lashes", description: "Lips, face, eyes and lashes.", sort_order: 4 },
  { id: "haircare", name: "Haircare", description: "Shampoo and conditioner, from 250ml bottles to 5 litre jerrycans.", sort_order: 5 },
  { id: "salon-barber", name: "Salon & Barber Supplies", description: "Wool, crochet needles, neck rolls and shaving care for salons and barbershops.", sort_order: 6 },
  { id: "accessories", name: "Earrings & Accessories", description: "Earrings and key holders that make easy gifts.", sort_order: 7 },
  { id: "baby-care", name: "Kids", description: "Fun hair for kids' styles.", sort_order: 8 },
  { id: "mens-care", name: "Men's Grooming", description: "Shaving and grooming for men.", sort_order: 9 },
];

const P = "/products/";

export const STARTER_PRODUCTS: StarterProduct[] = [
  // ── Braids & hair extensions ────────────────────────────────────────────
  {
    id: "darling-braids", name: "Darling Braids (Makeba, Abuja Long & more)", category_id: "braids-hair", price_kes: 70,
    short_description: "KSh 70 to 85 a pack. Genuine Darling stock in plain colours and blends.",
    description: "Genuine Darling braids, not copies, so they're soft, easy to install and the colour holds. Makeba long and short, Abuja Long and more, in black, brown, blonde and colour blends like #1/blue, #1/350 and #1/ivory. KSh 70 to 85 a pack depending on the style. Tell us the colour and how many packs you need.",
    image_url: P + "01-darling-braids-wall.jpg", featured: 1,
  },
  {
    id: "ombre-braids", name: "Ombre Braids (long & short)", category_id: "braids-hair", price_kes: null,
    short_description: "Two-tone ombre packs in long and short lengths.",
    description: "Ombre braiding packs that fade from one colour to another, in long and short lengths. Message us for colours and today's price.",
    image_url: P + "04-ombre-braids.jpg", featured: 0,
  },
  {
    id: "darling-bonjour-curls", name: "Darling Bonjour Curls", category_id: "braids-hair", price_kes: 350,
    short_description: "Bouncy curls for a full, soft look. KSh 350 a pack.",
    description: "Darling Bonjour Curls give you soft, bouncy curls that install fast and look full. KSh 350 a pack.",
    image_url: null, featured: 0,
  },
  {
    id: "darling-zouk-bulk-long", name: "Darling Zouk Bulk Long", category_id: "braids-hair", price_kes: 280,
    short_description: "Long, soft waves for boho braids and goddess locs.",
    description: "Darling Zouk Bulk Long: long, soft waves for boho braids and goddess locs. KSh 280 a pack.",
    image_url: null, featured: 0,
  },
  {
    id: "darling-cute-curl-pony", name: "Darling Cute Curl Pony", category_id: "braids-hair", price_kes: 600,
    short_description: "Big, bouncy curls without a long install. Brown, blonde and black.",
    description: "Darling Cute Curl Pony gives you big, bouncy curls in minutes, without a long install. Available in brown, blonde and black shades. KSh 600 a pack.",
    image_url: null, featured: 0,
  },
  {
    id: "darling-italian-curls", name: "Darling Italian Curls (crochet)", category_id: "braids-hair", price_kes: 580,
    short_description: "Crochet curls that install fast and look full.",
    description: "Crochet Italian curls for big volume without the long sit. KSh 580 a pack.",
    image_url: null, featured: 0,
  },

  // ── Perfumes ────────────────────────────────────────────────────────────
  {
    id: "perfume-set-mousuf-wardi", name: "Mousuf Wardi Perfume Gift Set (2 × 50ml)", category_id: "body-fragrance", price_kes: 700,
    short_description: "Two 50ml eau de parfum bottles for KSh 700, or one for KSh 400.",
    description: "Mousuf Wardi eau de parfum: a sweet, pink floral scent. The gift box has two 50ml bottles for KSh 700. Buying just one? It's KSh 400. Come with a friend and share a set.",
    image_url: P + "07-perfume-gift-set-2pcs.jpg", featured: 1,
  },
  {
    id: "perfume-set-9pm", name: "9PM Perfume Gift Set (2 × 50ml)", category_id: "body-fragrance", price_kes: 700,
    short_description: "Two 50ml eau de parfum bottles for KSh 700, or one for KSh 400.",
    description: "9PM eau de parfum: a bold, evening scent. The gift box has two 50ml bottles for KSh 700. Buying just one? It's KSh 400. Come with a friend and share a set.",
    image_url: P + "07-perfume-9pm.jpg", featured: 1,
  },
  {
    id: "perfume-set-mousuf", name: "Mousuf Perfume Gift Set (2 × 50ml)", category_id: "body-fragrance", price_kes: null,
    short_description: "Warm eau de parfum in a two-bottle gift box.",
    description: "Mousuf eau de parfum in a two-bottle 50ml gift box. Message us for today's price.",
    image_url: P + "07-perfume-mousuf.jpg", featured: 0,
  },
  {
    id: "perfume-set-now-women", name: "NOW Women Perfume Gift Set (2 × 50ml)", category_id: "body-fragrance", price_kes: null,
    short_description: "Soft, pretty eau de parfum in a two-bottle gift box.",
    description: "NOW Women eau de parfum in a two-bottle 50ml gift box. Message us for today's price.",
    image_url: P + "07-perfume-now-women.jpg", featured: 0,
  },
  {
    id: "perfume-50ml-lord-alfares-sabaya", name: "50ml Perfumes: Lord, Alfares & Sabaya", category_id: "body-fragrance", price_kes: 350,
    short_description: "Al Rehab Lord, Al Rehab Alfares and Sabaya spray, KSh 350 each.",
    description: "Long-lasting 50ml perfumes that fit in any handbag: Al Rehab Lord, Al Rehab Alfares and Sabaya spray. KSh 350 each.",
    image_url: null, featured: 0,
  },
  {
    id: "bottled-eau-de-parfum", name: "Bottled Eau de Parfum", category_id: "body-fragrance", price_kes: 600,
    short_description: "Sweet, bold or fresh. KSh 600 a bottle.",
    description: "Long-lasting eau de parfum, KSh 600 a bottle. Tell us the vibe you like (sweet and pink, dark and bold, or fresh and blue) and we'll help you pick.",
    image_url: null, featured: 0,
  },
  {
    id: "perfume-oil-refills", name: "Perfume Oil Refills (by the ml)", category_id: "body-fragrance", price_kes: 30,
    short_description: "Oil-based perfume at KSh 30 per ml. Bottles KSh 20 to 100, or bring your own.",
    description: "Pick your scent from our oil-based range at KSh 30 per ml. Choose a bottle (KSh 20 to 100) or bring your own, and we'll fill it for you.",
    image_url: P + "02-perfume-refill-oils.jpg", featured: 0,
  },

  // ── Skincare ────────────────────────────────────────────────────────────
  {
    id: "aloe-vera-soothing-gel", name: "Aloe Vera 99% Soothing Gel", category_id: "skincare", price_kes: 200,
    short_description: "120ml KSh 200 · 160ml KSh 300 · 260ml KSh 400.",
    description: "99% aloe vera soothing gel for face, body and hair. Three sizes: 120ml KSh 200, 160ml KSh 300 and 260ml KSh 400.",
    image_url: P + "15-aloe-vera-gel.jpg", featured: 1,
  },
  {
    id: "collagen-serum", name: "Collagen Serum", category_id: "skincare", price_kes: 450,
    short_description: "For plump, smooth-looking skin.",
    description: "Collagen serum for plump, smooth-looking skin. KSh 450 a bottle.",
    image_url: null, featured: 0,
  },
  {
    id: "vitamin-c-serum", name: "Vitamin C Serum", category_id: "skincare", price_kes: 350,
    short_description: "For bright, even-looking skin.",
    description: "Vitamin C serum for a bright, even glow. KSh 350.",
    image_url: null, featured: 0,
  },
  {
    id: "dr-rashel-spf60-sun-cream", name: "Dr Rashel SPF 60 Sun Cream", category_id: "skincare", price_kes: 400,
    short_description: "Everyday sun protection.",
    description: "Dr Rashel SPF 60 sun cream for everyday protection. KSh 400.",
    image_url: null, featured: 0,
  },
  {
    id: "apricot-face-scrub", name: "Apricot Face Scrub (340g)", category_id: "skincare", price_kes: 300,
    short_description: "Buffs away dull skin.",
    description: "Apricot face scrub, 340g, to buff away dull skin. KSh 300.",
    image_url: P + "17-apricot-scrub.jpg", featured: 0,
  },
  {
    id: "turmeric-soap", name: "Turmeric Ayurvedic Soap", category_id: "skincare", price_kes: 150,
    short_description: "For an even, bright glow. KSh 150 a bar.",
    description: "Turmeric ayurvedic soap for an even, bright glow. KSh 150 a bar.",
    image_url: null, featured: 0,
  },
  {
    id: "turmeric-body-oil", name: "Turmeric Body Oil (200ml)", category_id: "skincare", price_kes: null,
    short_description: "Glow-boosting turmeric body oil.",
    description: "Turmeric body oil, 200ml. Message us for today's price.",
    image_url: P + "16-turmeric-oil.jpg", featured: 0,
  },

  // ── Makeup & lashes ─────────────────────────────────────────────────────
  {
    id: "super-shiny-plump-gloss", name: "Super Shiny Plump Lip Gloss", category_id: "makeup", price_kes: 200,
    short_description: "For a juicy, glossy pout.",
    description: "Super Shiny Plump lip gloss for that juicy pout. KSh 200.",
    image_url: P + "13-super-shiny-plump-gloss.jpg", featured: 1,
  },
  {
    id: "tinted-lip-oil", name: "Tinted Lip Oil", category_id: "makeup", price_kes: 200,
    short_description: "Pink, mint and peach. Perfect for dry lips.",
    description: "Tinted lip oils in pink, mint and peach. Glossy colour that keeps lips soft. KSh 200.",
    image_url: P + "14-lip-oils.jpg", featured: 0,
  },
  {
    id: "miss-look-magic-lip-gloss", name: "Miss Look Magic Flavoured Lip Gloss (25ml)", category_id: "makeup", price_kes: 50,
    short_description: "Flavoured gloss, KSh 50 each.",
    description: "Miss Look Magic flavoured lip gloss, 25ml. A sweet, glossy finish for everyday wear. KSh 50 each.",
    image_url: P + "18-miss-look-magic-lip-gloss.jpg", featured: 0,
  },
  {
    id: "sleek-lush-matte-lip-gloss", name: "Sleek Lush Matte Lip Gloss", category_id: "makeup", price_kes: 200,
    short_description: "Classic red, berry and deep plum.",
    description: "Sleek Lush matte lip gloss in classic red, berry and deep plum. Long-lasting colour. KSh 200 each.",
    image_url: null, featured: 0,
  },
  {
    id: "sleek-lipstick", name: "Sleek Lipstick", category_id: "makeup", price_kes: 100,
    short_description: "Everyday lipstick, KSh 100.",
    description: "Sleek lipstick, KSh 100.",
    image_url: null, featured: 0,
  },
  {
    id: "matte-sleek-foundation", name: "Matte Sleek Foundation (12ml)", category_id: "makeup", price_kes: 150,
    short_description: "Smooth, matte finish that lasts all day.",
    description: "Matte Sleek foundation for a smooth, matte finish that lasts all day. KSh 150 for a 12ml tube. Ask us to help you find your shade.",
    image_url: null, featured: 0,
  },
  {
    id: "volume-mascara", name: "Volume Mascara", category_id: "makeup", price_kes: 100,
    short_description: "Fuller lashes for KSh 100.",
    description: "Volume mascara, KSh 100. Pair it with an eye pencil for a full eye look for KSh 130.",
    image_url: null, featured: 0,
  },
  {
    id: "eye-pencil", name: "Eye Pencil", category_id: "makeup", price_kes: 30,
    short_description: "Black and brown, KSh 30.",
    description: "Eye pencils in black and brown, KSh 30 each.",
    image_url: null, featured: 0,
  },
  {
    id: "cluster-lash-kit", name: "Cluster Lash Kit (8, 9 & 10mm)", category_id: "makeup", price_kes: 350,
    short_description: "Lashes in 8, 9 and 10mm with bond and seal.",
    description: "Salon lashes at home. The cluster lash kit has 8mm, 9mm and 10mm lashes with bond and seal, everything you need for a full, fluffy set. KSh 350 a kit.",
    image_url: null, featured: 0,
  },

  // ── Haircare ────────────────────────────────────────────────────────────
  {
    id: "bamsi-shampoo", name: "Bamsi Shampoo", category_id: "haircare", price_kes: 70,
    short_description: "250ml KSh 70 · 500ml KSh 120 · 1 litre KSh 200 · 5 litres KSh 370.",
    description: "Bamsi shampoo in four sizes: 250ml KSh 70, 500ml KSh 120, 1 litre KSh 200 and a 5 litre jerrycan for KSh 370.",
    image_url: P + "12-bamsi-crystal-fresh-shampoo.jpg", featured: 0,
  },
  {
    id: "bamsi-conditioner", name: "Bamsi Conditioner", category_id: "haircare", price_kes: 100,
    short_description: "250ml KSh 100 · 500ml KSh 150 · 1 litre KSh 200 · 5 litres KSh 370.",
    description: "Bamsi conditioner in four sizes: 250ml KSh 100, 500ml KSh 150, 1 litre KSh 200 and a 5 litre jerrycan for KSh 370.",
    image_url: null, featured: 0,
  },

  {
    id: "olive-hair-oil-250ml", name: "Olive Hair Oil (250ml)", category_id: "haircare", price_kes: 250,
    short_description: "Nourishing olive oil for hair, KSh 250 for 250ml.",
    description: "Olive hair oil to moisturise and add shine to dry hair and scalp. 250ml bottle, KSh 250.",
    image_url: P + "19-olive-hair-oil-250ml.jpg", featured: 0,
  },

  // ── Salon & barber supplies ─────────────────────────────────────────────
  {
    id: "bamsi-5-litre-jerrycan", name: "Bamsi 5 Litre Jerrycan (for salons)", category_id: "salon-barber", price_kes: 370,
    short_description: "Shampoo or conditioner, KSh 370 each. Both for KSh 740.",
    description: "Bamsi shampoo or conditioner in 5 litre jerrycans, KSh 370 each, or both for KSh 740. Enough to keep your basins running through the busy season.",
    image_url: null, featured: 0,
  },
  {
    id: "robin-acrylic-wool", name: "Robin Acrylic Wool", category_id: "salon-barber", price_kes: 120,
    short_description: "Braiding wool, KSh 120.",
    description: "Robin acrylic wool for braids and threading, KSh 120.",
    image_url: null, featured: 0,
  },
  {
    id: "brazilian-wool", name: "Brazilian Wool", category_id: "salon-barber", price_kes: 80,
    short_description: "Braiding wool, KSh 80.",
    description: "Brazilian wool for braids and threading, KSh 80.",
    image_url: null, featured: 0,
  },
  {
    id: "crochet-needle", name: "Crochet Needle", category_id: "salon-barber", price_kes: 80,
    short_description: "For crochet installs, KSh 80.",
    description: "Crochet needle for crochet braids and curls, KSh 80.",
    image_url: null, featured: 0,
  },
  {
    id: "neck-rolls", name: "Barber Neck Rolls", category_id: "salon-barber", price_kes: 100,
    short_description: "KSh 100 each, or KSh 400 for a pack of 5.",
    description: "Neck rolls for barbershops and salons. KSh 100 each, or KSh 400 for a pack of 5.",
    image_url: null, featured: 0,
  },
  {
    id: "bump-patrol", name: "Bump Patrol Razor Bump Solution", category_id: "mens-care", price_kes: 500,
    short_description: "For smooth, bump-free shaves.",
    description: "Bump Patrol razor bump solution for smooth, bump-free shaves. KSh 500.",
    image_url: null, featured: 0,
  },

  // ── Earrings & accessories ──────────────────────────────────────────────
  {
    id: "earrings", name: "Earrings", category_id: "accessories", price_kes: 30,
    short_description: "Pearls, gold drops, studs and statement pairs. KSh 30 to 180.",
    description: "Gold stars, long pearl drops, gold coils, crystal cages, studs and more, from KSh 30 to 180 a pair. They go with every braid colour and make the easiest gift.",
    image_url: null, featured: 0,
  },
  {
    id: "character-key-holders", name: "Character Key Holders", category_id: "accessories", price_kes: 200,
    short_description: "Marvel, Hello Kitty, Snoopy and more. KSh 200 each.",
    description: "Character key holders (Marvel, Hello Kitty, Snoopy and more), KSh 200 each. Great for school bags and house keys.",
    image_url: null, featured: 0,
  },

  // ── Kids ────────────────────────────────────────────────────────────────
  {
    id: "kids-angels-sasha", name: "Kids Angels Collection Sasha", category_id: "baby-care", price_kes: 250,
    short_description: "Fun colours for kids' styles. KSh 250.",
    description: "Angels Collection Sasha for kids' styles, in fun colours like pink, blue and burgundy. KSh 250.",
    image_url: P + "11-kids-curls-sasha.jpg", featured: 0,
  },
  {
    id: "kids-ponytails", name: "Kids Ponytails", category_id: "baby-care", price_kes: 250,
    short_description: "Easy ponytails for little ones. KSh 250.",
    description: "Ponytails made for kids' styles, KSh 250.",
    image_url: null, featured: 0,
  },
  {
    id: "kids-temple-curls", name: "Kids Temple Curls", category_id: "baby-care", price_kes: 300,
    short_description: "Curly hair for kids' styles. KSh 300.",
    description: "Temple Curls for kids' styles, KSh 300.",
    image_url: null, featured: 0,
  },
];

export const ABOUT_PAGE_TEXT = `We're Dorcas and Munene, a family-run cosmetics shop in Nakuru, and we opened our doors in 2025.

We started this business out of a genuine love for skincare and beauty, and a belief that good products shouldn't be complicated or overpriced. We kept seeing people struggle to find cosmetics that actually suited their skin and their budget, so we decided to create a shop where customers can find honest products, trusted brands and real advice.

As a family business, we treat every customer like a neighbour, not just a sale. Whether you're building your first skincare routine or looking for a trusted everyday product, we're here to help you find what works for you.

In the shop you'll find genuine Darling braids (Makeba, Abuja Long, ombre, curls and crochet styles), perfume gift sets and oil refills at KSh 30 per ml, skincare and makeup favourites, and supplies for salons and barbershops.

To order, tap "Order on WhatsApp" on any product and we'll confirm price, stock and delivery with you. We deliver in Nakuru and the surrounding areas, or visit us Monday to Saturday, 9 AM to 6 PM.`;

/** Opening hours confirmed by Nkonge (30 Dec 2026). */
export const SHOP_HOURS = "Mon–Sat 9:00 AM – 6:00 PM";

/** Google Maps pin for the shop, from the location Nkonge shared. */
export const SHOP_MAP_URL = "https://www.google.com/maps/search/?api=1&query=-0.2975025,36.0525398";
