export function makeSlug(name) {
  return name.toLowerCase().replace(/['\u2019]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const COLOR_MAP = {
  Charcoal: '#4a4a4a', Camel: '#c19a6b', Ivory: '#fffff0', Pearl: '#f0ead6',
  Onyx: '#353839', Slate: '#708090', Cream: '#fffdd0', Black: '#0e0e0e',
  Taupe: '#b5a891', Stone: '#928c87', Navy: '#0b1641', White: '#ffffff',
  Sky: '#87ceeb', Stripe: '#e8e0d0', Forest: '#228b22', Oat: '#f4e6c4',
  Cognac: '#9b4a0a', Sand: '#c2b280', Ochre: '#cc7722', Sage: '#8fbc8b',
  Grey: '#808080',
};

export const PRODUCTS = [
  { id: 'w1', name: 'Oversized Wool Coat', price: 890, category: 'women', subcat: 'outerwear', colors: ['Charcoal', 'Camel', 'Ivory'], sizes: ['XS','S','M','L','XL'], featured: true,
    images: ['https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&q=80','https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=1200&q=80','https://images.unsplash.com/photo-1548624313-0396c75e4b3a?w=1200&q=80'],
    description: 'Tailored from Italian virgin wool. Relaxed drop shoulder with a clean notch lapel.',
    details: ['100% Italian virgin wool','Fully lined in cupro','Dry clean only','Made in Portugal'] },
  { id: 'w2', name: 'Silk Slip Dress', price: 520, category: 'women', subcat: 'dresses', colors: ['Pearl', 'Onyx', 'Slate'], sizes: ['XS','S','M','L'], featured: true,
    images: ['https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=1200&q=80','https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=1200&q=80'],
    description: 'Bias-cut 22mm silk charmeuse. Finished with delicate French seams.',
    details: ['100% mulberry silk','Adjustable straps','Dry clean only','Made in Italy'] },
  { id: 'w3', name: 'Cashmere Turtleneck', price: 395, category: 'women', subcat: 'knitwear', colors: ['Cream','Black','Taupe'], sizes: ['XS','S','M','L'], featured: true,
    images: ['https://images.unsplash.com/photo-1608234808654-2a8875faa7fd?w=1200&q=80','https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=1200&q=80'],
    description: 'Plush Mongolian cashmere with a roll-neck collar and dropped shoulders.',
    details: ['100% Mongolian cashmere','Ribbed cuffs & hem','Hand wash cold','Made in Scotland'] },
  { id: 'w4', name: 'Pleated Wide-Leg Trouser', price: 460, category: 'women', subcat: 'trousers', colors: ['Black','Stone','Navy'], sizes: ['24','25','26','27','28','29','30'], featured: true,
    images: ['https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1200&q=80','https://images.unsplash.com/photo-1551803091-e20673f15770?w=1200&q=80'],
    description: 'High-rise double-pleat trouser in fluid wool crepe.',
    details: ['78% wool / 22% silk','Side pockets & back welt','Dry clean only','Made in Italy'] },
  { id: 'm1', name: 'Double-Breasted Topcoat', price: 1290, category: 'men', subcat: 'outerwear', colors: ['Black','Camel','Grey'], sizes: ['S','M','L','XL','XXL'],
    images: ['https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=1200&q=80','https://images.unsplash.com/photo-1520975916090-3105956dac38?w=1200&q=80'],
    description: 'Full-length topcoat in melton wool with peak lapels.',
    details: ['90% wool / 10% cashmere','Peak lapel','Dry clean only','Made in Italy'] },
  { id: 'm2', name: 'Merino Crewneck', price: 285, category: 'men', subcat: 'knitwear', colors: ['Charcoal','Oat','Forest'], sizes: ['S','M','L','XL'],
    images: ['https://images.unsplash.com/photo-1542295669297-4d352b042bca?w=1200&q=80','https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1200&q=80'],
    description: 'Fine-gauge Italian merino with a relaxed body and ribbed trims.',
    details: ['100% extra-fine merino','Ribbed collar & cuffs','Hand wash cold','Made in Italy'] },
  { id: 'm3', name: 'Italian Oxford Shirt', price: 240, category: 'men', subcat: 'shirts', colors: ['White','Sky','Stripe'], sizes: ['S','M','L','XL'],
    images: ['https://images.unsplash.com/photo-1603252109303-2751441dd157?w=1200&q=80','https://images.unsplash.com/photo-1598961942613-ba897716405b?w=1200&q=80'],
    description: 'Classic-fit oxford in long-staple cotton with mother-of-pearl buttons.',
    details: ['100% long-staple cotton','Mother-of-pearl buttons','Machine wash cold','Made in Portugal'] },
  { id: 'm4', name: 'Pleated Trouser', price: 420, category: 'men', subcat: 'trousers', colors: ['Navy','Black','Stone'], sizes: ['30','32','34','36','38'],
    images: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1200&q=80','https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=1200&q=80'],
    description: 'Single-pleat trouser in tropical wool with side adjusters.',
    details: ['100% tropical wool','Side adjusters','Dry clean only','Made in Italy'] },
  { id: 'a1', name: 'Leather Tote', price: 980, category: 'accessories', subcat: 'bags', colors: ['Black','Cognac','Sand'], sizes: ['One size'],
    images: ['https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=1200&q=80','https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200&q=80'],
    description: 'Structured tote in full-grain Italian leather with suede lining.',
    details: ['Full-grain Italian leather','Suede-lined interior','Protective dust bag','Made in Italy'] },
  { id: 'a2', name: 'Silk Twill Scarf', price: 195, category: 'accessories', subcat: 'silks', colors: ['Ivory','Onyx','Ochre'], sizes: ['One size'],
    images: ['https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=1200&q=80','https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&q=80'],
    description: 'Hand-rolled silk twill square, 90×90cm, in an archive print.',
    details: ['100% silk twill','Hand-rolled edges','90×90cm','Made in France'] },
  { id: 'a3', name: 'Cashmere Scarf', price: 320, category: 'accessories', subcat: 'silks', colors: ['Camel','Ivory','Charcoal'], sizes: ['One size'],
    images: ['https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=1200&q=80','https://images.unsplash.com/photo-1457545195570-67f207084966?w=1200&q=80'],
    description: 'Generously sized cashmere wrap with fringed edges.',
    details: ['100% Mongolian cashmere','Fringed edges','200×70cm','Made in Scotland'] },
  { id: 'c1', name: 'Childrens Wool Coat', price: 340, category: 'children', subcat: 'outerwear', colors: ['Camel','Navy'], sizes: ['2Y','4Y','6Y','8Y','10Y'],
    images: ['https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=1200&q=80','https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=1200&q=80'],
    description: 'Miniature heritage coat in soft brushed wool.',
    details: ['80% wool / 20% poly','Lined body','Machine wash gentle','Made in Portugal'] },
  { id: 'c2', name: 'Cotton Knit Sweater', price: 145, category: 'children', subcat: 'knitwear', colors: ['Cream','Sage'], sizes: ['2Y','4Y','6Y','8Y'],
    images: ['https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=1200&q=80','https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=1200&q=80'],
    description: 'Soft organic cotton knit with a gentle roll collar.',
    details: ['100% organic cotton','Machine wash cold','Made in Portugal'] },
].map(p => ({ ...p, slug: makeSlug(p.name) }));

export const HERO_SLIDES = [
  { tag: 'Winter 2026', title: 'Quiet Luxury', sub: 'Elevate your winter wardrobe with timeless silhouettes and considered fabrications.', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=2000&q=80', cta: 'Shop Women', target: 'women' },
  { tag: 'New Arrivals', title: 'The Men\u2019s Edit', sub: 'Sophisticated tailoring for the modern gentleman. Explore the season\u2019s essentials.', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=2000&q=80', cta: 'Shop Men', target: 'men' },
  { tag: 'Heritage', title: 'Crafted in Italy', sub: 'Sourced from the finest ateliers. Worn for a lifetime.', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=2000&q=80', cta: 'Discover', target: 'accessories' },
];

export const CATEGORIES = [
  { key: 'women', label: 'Women', image: 'https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=1400&q=80' },
  { key: 'men', label: 'Men', image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=1400&q=80' },
  { key: 'accessories', label: 'Accessories', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=1400&q=80' },
  { key: 'children', label: 'Children', image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=1400&q=80' },
];

export const JOURNAL = [
  { title: 'An Atelier in Biella', sub: 'Inside the mills where our wool is spun.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&q=80' },
  { title: 'The Language of Tailoring', sub: 'A primer on proportion, cut and cloth.', image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=1200&q=80' },
  { title: 'Winter in Monochrome', sub: 'Styling notes from our creative director.', image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=1200&q=80' },
];

export const CATEGORY_LABELS = { women: 'Women', men: 'Men', children: 'Children', accessories: 'Accessories' };

export const VALID_CATEGORIES = ['women', 'men', 'children', 'accessories'];
