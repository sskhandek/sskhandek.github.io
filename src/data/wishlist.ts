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
    id: 'beats-360',
    name: 'Beats 360 Over-Ear Headphones',
    url: 'https://www.beatsbydre.com/headphones/beats-360',
    price: '$250 on sale',
    note: 'I tried these on in the store and found them really comfortable.',
    addedAt: '2026-12-29',
  },
  {
    id: 'garmin-hrm-600',
    name: 'Garmin HRM 600 Heart Rate Monitor',
    url: 'https://www.rei.com/product/C01128/garmin-hrm-600-heart-rate-monitor',
    price: '$170',
    note: 'Rechargeable chest strap for my Forerunner 970.',
    addedAt: '2026-12-23',
    image: '/images/wishlist/garmin-hrm-600.jpg',
  },
  {
    id: 'arcteryx-atom-sl-hoody-dark-jade',
    name: "Arc'teryx Atom SL Hoody (Men's)",
    url: 'https://arcteryx.com/us/en/shop/mens/atom-sl-hoody-9560?colour=6919',
    price: '$280',
    note: 'Dark Jade only',
    addedAt: '2026-12-23',
    image: '/images/wishlist/atom-sl-dark-jade.jpg',
  },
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
    id: 'valkyries-mitchell-ness-hat',
    name: 'Golden State Valkyries Mitchell & Ness Cream/Pink Pro Adjustable Hat',
    url: 'https://wnbastore.nba.com/golden-state-valkyries/unisex-golden-state-valkyries-mitchell-and-ness-cream-pink-pro-adjustable-hat/t-24302696+p-357725317543179+z-9-2855006690',
    price: '$37.99',
    note: 'Unisex, one size fits most, snap closure. 25% off site-wide with code SWISH.',
    image: '/images/wishlist/valkyries-hat.jpg',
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

export const received = ['Olympus XA2 film camera'];
