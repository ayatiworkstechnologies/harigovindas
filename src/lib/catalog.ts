/** Product catalogue — edit names, prices, copy, images and videos here.
 *  Videos: murukku → Special Murukku reel, madras-mixture → Mysore Mixture reel; khakhra & sev use placeholder reels until their own videos exist.
 *  NOTE: descriptions, ingredients, nutrition and reviews are placeholder copy — replace with real data. */
export type Size = {weight: string; price: number; mrp: number};
export type Review = {name: string; rating: number; date: string; text: string};
export type Product = {
  slug: string; name: string; category: string; badge: string;
  image: string; gallery: string[]; video?: string;
  sizes: Size[]; rating: number; reviewCount: number; stock: number;
  short: string; description: string; ingredients: string; shelfLife: string;
  nutrition: [string, string][]; reviews: Review[];
};

const sizes: Size[] = [
  {weight: '200 g', price: 290, mrp: 390},
  {weight: '300 g', price: 420, mrp: 560},
  {weight: '500 g', price: 680, mrp: 900},
];
const nutrition: [string, string][] = [['Energy', '530 kcal'], ['Protein', '12 g'], ['Carbohydrates', '52 g'], ['Total fat', '30 g'], ['Sodium', '780 mg']];
const reviews: Review[] = [
  {name: 'Priya R.', rating: 5, date: '12 Oct 2026', text: 'Tastes exactly like the ones we used to buy in Mysore. Fresh, crisp and not oily at all.'},
  {name: 'Arjun K.', rating: 4, date: '28 Sep 2026', text: 'Lovely crunch and well packed. Would love a bigger family pack.'},
  {name: 'Meena S.', rating: 5, date: '03 Sep 2026', text: 'Ordered for Diwali gifting — everyone asked where it was from!'},
];

export const products: Product[] = [
  {slug: 'crunchy-khakhra', video: 'reel-6.mp4', name: 'Crunchy Khakhra', category: 'Savouries', badge: 'Roasted, not fried', image: 'crunchy-khakhra-card.jpg', gallery: ['crunchy-khakhra-card.jpg', 'band-khakhra.jpg', 'package.png'], sizes, rating: 4.8, reviewCount: 126, stock: 6,
    short: 'Thin, toasty whole-wheat crisps roasted slow for the perfect snap.', description: 'Our Crunchy Khakhra is hand-rolled from whole-wheat dough, seasoned with ajwain and spices, and slow-roasted until it shatters with every bite. A light, wholesome tea-time snack made the traditional way.', ingredients: 'Whole wheat flour, edible vegetable oil, ajwain, cumin, chilli, turmeric, salt.', shelfLife: '90 days from packing. Store in a cool, dry place; keep airtight after opening.', nutrition, reviews},
  {slug: 'sev', video: 'reel-2.mp4', name: 'Sev', category: 'Savouries', badge: 'Best seller', image: 'sev-card.jpg', gallery: ['sev-card.jpg', 'band-sev.jpg', 'sav.png'], sizes, rating: 4.7, reviewCount: 98, stock: 14,
    short: 'Fine, golden gram-flour noodles with a light spice and an addictive crunch.', description: 'Pressed fresh from seasoned besan dough and fried in small batches, our Sev is fine, crisp and full of flavour — perfect on its own or sprinkled over chaat, poha and upma.', ingredients: 'Gram flour (besan), edible vegetable oil, carom seeds, chilli, turmeric, asafoetida, salt.', shelfLife: '60 days from packing. Store in a cool, dry place.', nutrition, reviews},
  {slug: 'murukku', video: 'reel-1.mp4', name: 'Murukku', category: 'Savouries', badge: 'Hand-pressed', image: 'murukku-card.jpg', gallery: ['murukku-card.jpg', 'band-murukku.jpg', 'butter-murukku-card.jpg'], sizes, rating: 4.9, reviewCount: 211, stock: 9,
    short: 'Classic spiral murukku — hand-pressed, butter-crisp and gently spiced.', description: 'A South Indian favourite, our Murukku is hand-pressed into spirals from rice and urad dal flour, enriched with butter and sesame, and fried golden for a melt-in-the-mouth crunch.', ingredients: 'Rice flour, urad dal flour, butter, edible vegetable oil, sesame, cumin, asafoetida, salt.', shelfLife: '60 days from packing. Store airtight.', nutrition, reviews},
  {slug: 'madras-mixture', video: 'reel-5.mp4', name: 'Madras Mixture', category: 'Savouries', badge: 'Family favourite', image: 'madras-mixture-card.jpg', gallery: ['madras-mixture-card.jpg', 'band-mixture.jpg', 'madras-mixture.png'], sizes, rating: 4.8, reviewCount: 154, stock: 4,
    short: 'A crunchy medley of sev, boondi, peanuts, curry leaves and spice.', description: 'Our Madras Mixture brings together crisp sev, boondi, roasted peanuts, fried gram and curry leaves, tossed in a house spice blend — the perfect partner for evening filter coffee.', ingredients: 'Gram flour, rice flakes, peanuts, roasted gram, edible vegetable oil, curry leaves, chilli, turmeric, asafoetida, salt.', shelfLife: '60 days from packing. Store airtight.', nutrition, reviews},
];

export const getProduct = (slug: string) => products.find(p => p.slug === slug);
export const inr = (n: number) => `Rs.${n.toFixed(2)}`;

/** Gift boxes — placeholder names, contents and prices; replace with real gifting range. */
export type Gift = {slug: string; name: string; occasion: string[]; image: string; price: number; mrp: number; contents: string[]; tag?: string; rating: number};
export const occasions = ['Diwali', 'Wedding', 'Corporate', 'Birthday', 'Thank you'] as const;
export const gifts: Gift[] = [
  {slug: 'royal-mysore-hamper', name: 'Royal Mysore Hamper', occasion: ['Diwali', 'Wedding'], image: 'gift-snack-basket.webp', price: 1490, mrp: 1890, tag: 'Best seller', rating: 4.9, contents: ['Mysore Pak 250 g', 'Murukku 200 g', 'Madras Mixture 200 g', 'Crunchy Khakhra 200 g']},
  {slug: 'savoury-trio', name: 'Savoury Trio Box', occasion: ['Birthday', 'Thank you', 'Corporate'], image: 'gift-peacock-box.webp', price: 790, mrp: 990, rating: 4.7, contents: ['Sev 200 g', 'Murukku 200 g', 'Madras Mixture 200 g']},
  {slug: 'festive-sweet-box', name: 'Festive Sweet Box', occasion: ['Diwali', 'Wedding', 'Birthday'], image: 'gift-sweet-box.webp', price: 990, mrp: 1250, tag: 'Festive', rating: 4.8, contents: ['Mysore Pak 250 g', 'Kaju Katli 250 g']},
  {slug: 'corporate-classic', name: 'Corporate Classic', occasion: ['Corporate', 'Thank you'], image: 'gift-lotus-box.webp', price: 690, mrp: 850, tag: 'Bulk pricing', rating: 4.6, contents: ['Crunchy Khakhra 200 g', 'Sev 200 g', 'Branded gift sleeve']},
  {slug: 'tea-time-tin', name: 'Tea-time Tin', occasion: ['Thank you', 'Birthday'], image: 'gift-tin-basket.webp', price: 590, mrp: 720, rating: 4.7, contents: ['Butter Murukku 200 g', 'Madras Mixture 200 g']},
  {slug: 'grand-celebration', name: 'Grand Celebration Hamper', occasion: ['Wedding', 'Diwali', 'Corporate'], image: 'gift-palace-tray.webp', price: 2490, mrp: 2990, tag: 'Premium', rating: 5, contents: ['Mysore Pak 500 g', 'Kaju Katli 250 g', 'Murukku 300 g', 'Sev 300 g', 'Madras Mixture 300 g', 'Handwritten note']},
];
