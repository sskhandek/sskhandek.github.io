export interface WishlistItem {
  /** Stable id, e.g. 'sony-wh1000xm5' */
  id: string;
  /** Display name */
  name: string;
  /** Link to the product page */
  url: string;
  /** Optional price as displayed, e.g. '$399' */
  price?: string;
  /** Optional one-liner: size, color, why you want it, etc. */
  note?: string;
  /** Optional ISO date when added, e.g. '2026-10-06' */
  addedAt?: string;
  /** Optional path to a product image under /public, e.g. '/images/wishlist/foo.jpg' */
  image?: string;
}

/**
 * HOW TO ADD AN ITEM (takes ~30 seconds):
 *
 * 1. Open this file in the GitHub app (or github.com) and tap edit.
 * 2. Copy one of the blocks below, paste it at the top of the list,
 *    and fill in the details.
 * 3. Commit. The site rebuilds and deploys automatically in ~1 minute.
 *
 * Template:
 *
 *   {
 *     id: 'short-unique-id',
 *     name: 'Product name',
 *     url: 'https://...',
 *     price: '$99',
 *     note: 'Color/size or why you want it',
 *   },
 *
 * Newest first — friends see the top of the list first.
 */
export const wishlist: WishlistItem[] = [
  {
    id: 'deafheaven-lonely-people-with-power-vinyl',
    name: 'Deafheaven - Lonely People With Power (Vinyl)',
    url: 'https://www.target.com/p/-/-/A-1001888815',
    price: '$30.87',
    note: '2xLP, Roadrunner Records, released March 28, 2025. Follow-up to Infinite Granite.',
    addedAt: '2026-12-08',
    image: '/images/wishlist/deafheaven-lonely-people-with-power.jpg',
  },
  {
    id: 'manon-sills-gedda-rudel-abc-1974',
    name: "Massenet's Manon, Beverly Sills (Manon), Nicolai Gedda (Des Grieux), with Gerard Souzay, Gabriel Bacquier, New Philharmonia Orchestra / Julius Rudel (4xLP stereo box set, ABC Records ABC/ATS-20007/4, US 1974)",
    url: 'https://www.discogs.com/shop/item/2681747277',
    price: '$10.75',
    note: 'The classic stereo Manon, Sills at her peak in the 1970 recording. Seller sydsbooknvinyl, VG+ media / VG sleeve, booklet included; $2.25 + $8.50 shipping.',
    addedAt: '2026-10-31',
    image: '/images/wishlist/manon-sills.jpg',
  },
  {
    id: 'kleiber-beethoven-7-original-source',
    name: 'Beethoven Symphony No. 7, Carlos Kleiber / Vienna Philharmonic (Original Source LP)',
    url: 'https://elusivedisc.com/carlos-kleiber-beethoven-symphony-no-7-the-original-source-series-180g-lp/',
    price: '$39.99',
    note: 'Second Edition, non-numbered, 180g, 100% pure analogue. The Kleiber 7th, not the Karajan version.',
    addedAt: '2026-10-28',
    image: '/images/wishlist/kleiber.jpg',
  },
  {
    id: 'valkyries-mitchell-ness-hat',
    name: 'Golden State Valkyries Mitchell & Ness Cream/Pink Pro Adjustable Hat',
    url: 'https://wnbastore.nba.com/golden-state-valkyries/unisex-golden-state-valkyries-mitchell-and-ness-cream-pink-pro-adjustable-hat/t-24302696+p-357725317543179+z-9-2855006690',
    price: '$37.99',
    note: 'Unisex, one size fits most, snap closure. 25% off site-wide with code SWISH.',
    image: '/images/wishlist/valkyries-hat.jpg',
  },
  {
    id: 'olympus-xa2',
    name: 'Olympus XA2 film camera',
    url: 'https://brooklynfilmcamera.com/collections/cameras/products/olympus-xa2',
    price: '$340',
    note: "Heather's pick for a starter film camera. Bench-tested; optional A11 flash $90.",
    image: '/images/wishlist/xa2.jpg',
  },
  {
    id: 'bose-wired-anc-earbuds',
    name: 'Bose wired ANC earbuds',
    url: 'https://www.bose.com/p/earbuds/bose-noise-cancelling-wired-earbuds/NCWEARB-HEADPHONEIN.html',
    price: '$99',
    note: 'USB-C wired with ANC. Ships Oct 15, 2026.',
    image: '/images/wishlist/bose.jpg',
  },
  {
    id: 'herman-miller-aeron',
    name: 'Herman Miller Aeron',
    url: 'https://store.hermanmiller.com/office-chairs-aeron/aeron-chair/100102649.html?lang=en_US&sku=100102649',
    note: 'Likely size C.',
    image: '/images/wishlist/aeron.jpg',
  },
  {
    id: 'heirloom-sourdough-sofia',
    name: 'Heirloom Sourdough starter "Sofia"',
    url: 'https://heirloomsourdough.com/products/1-oz-active-liquid',
    price: '$14.99, free US shipping',
    note: '100+ year-old San Francisco family sourdough starter, started in 1916 and passed down through four generations. Live liquid-active starter with feeding and care instructions and a beginner-friendly recipe.',
    image: '/images/wishlist/sourdough-sofia.jpg',
  },
  {
    id: 'matic-robot-vacuum',
    name: 'Matic robot vacuum',
    url: 'https://maticrobots.com/product',
    price: '$1,495',
    note: 'Robot vacuum + mop with on-device processing.',
    image: '/images/wishlist/matic.webp',
  },
];
