import type { BagItem, Product } from '../types/store';

export const STORE_IMAGES = {
  heroSkincare:
    'https://lh3.googleusercontent.com/aida/ALJJyrAqZkoI9DYX6Kp1jox_WpwD2qElT_k_4R9YEw8S90tWS2zXECGvuvoyB0rKgTQGsaYEZrdlqBsBEj_AWcB6xxFGVEOB-a12kCOQyesoTcgtp0V01y83uLHNoATtbgR6C40xIUVlfF-5wBafUyV7p2GTqFwtznJ1dTt5Z-4YC5LAWzeHUf03q79x3adYk3PIBGSWSxUWLY8l_iMiLO-FQG79u35ammIaBCVKti38bL3o9RtrRnr2',
  snailCream:
    'https://lh3.googleusercontent.com/aida/ALJJyrBbb71SKm8R_fyV0DjtVQJAMRmwldgssnVywjUUNMJimsuClttG5piaZ8BmaqKWaoCyKJx8aqEbrpHOlnE1dmWVkFWa03jjr1855iEWO8xNtD62zBSxvUMNYMRjSxjWbLlD29C4giRHrbuPs2OaeEqh9hYvLy2g-GWUcpOC29iA_00duFDvOA5kN_iQXGUDmUFmHBvsBMypRSpshyozFOXylWQQigHG9M9HebV6wlK8dhjWf9uFLmHso8g',
  anuaSerum:
    'https://lh3.googleusercontent.com/aida/ALJJyrB7Xyb0NBpq_ddAI6cd4OJpZi6jmuT3SC29ckxPY1bri5HgD56ZygSxwe9T6wwFLZVce-N5amMz9SErsyFKrU5wLhg14dze1NBv4i5TpzX7gmNmTGwfakDZHiBBu49z0I8GG4Fca6ZR4JuA1ZV9REKaUaJMCWSoXjL0Fx05SiGqbhiDLhxMm6jWEyTViaAJpH_x1Fr8hSlHLpt6U__X6978uTQrcsscU1oR1oFj4Q4d3jArJiJLgmsn5g',
  glycolicToner:
    'https://lh3.googleusercontent.com/aida/ALJJyrALeXDcGWzSH2biLIsGJjCDZgP2GS75lGug7cAINyjf-CX7pk3BpbGUMn0JCPPbChHLULJW_0pbDaKTiSYxUTe569BTuwiaP2aTmklW3PNpqqKl3qZK5BmYFeZsDmyBBDW8LGxUX8HzZm3bfh2S0pzLpmVQ1sug0mcJw-jchdqV-3NqdM4_X5SJGY2tdWP7Z6V1YoflilVg9fzM_vnllSWL5YgNdDCEZpVFZAWFAQpEr5o9fE6K8ki6kliLutY',
  sunscreen:
    'https://lh3.googleusercontent.com/aida/ALJJyrDFFXtjKIE5UTBEGRV_9cQoy_bwvKgns4UHO03N-osS2hQsEAbNTIdw_KMrJjzIXZ1Pn2-eccD8oHxHteZSuDtecjh48cBqYGp5Lkip4ijrUrBKIWDAwyXYKxObyKzNaY66j8q9i8jgmqCk3Q8PCl-poTmnGjmz8ZdBbjLw42CoAtW5a3DUVj-GCGXzWfA13Eq_nO6sdLsel24iZXpwrOURExNgDIDIzN8wMCHGaoiPtNQ_Ll5tVajA',
  eyewear:
    'https://lh3.googleusercontent.com/aida/ALJJyrC-JjmHSHrQRmpNlpQNAkbr3RH_WvH5Ts2B3MnRIeyg2n8NY0pU29X-E1Y3DzZ8mdXkOlLWL7M8RAejJLhSX2RZDZwD_ybOcnpQe3rWEgAKMaPH4A1h121hDhyjAnrIsrR2hSPunHUeDTK_QuPN_ycPSO-Qw3eoHiWny3sW2L1LEcBQbZm4E8WJTLanmGCJA3cqZy6_P8Qr94WQUC4r9cNugF3RIvruVGjcEQaOt84g-ZFbxOBx',
  lipMask:
    'https://lh3.googleusercontent.com/aida/ALJJyrCiPWwiJTqYhtCAeuXwvplskLOFZZPcHRilYqLcxS5nCgcCKXpOoQhQBikQeyiz4Il0jiYEGF6wo2r9wGaAGuIl_Y29Cvd-DirFpflx_Shn8zksUIWtKWcBwX827JLJJytVjLGUx9dA2K_rt4HR0txO6uipXnkFzvUEXUtrHBXS-76AMil-BrS-QWbXMtYclZQlc-7VDdhiHpy-KsR5FfRRZt6dV8vPGv1rFZCWFC2ZsHsPCmGoUg',
  blackSoap:
    'https://lh3.googleusercontent.com/aida/ALJJyrDFsK_z92-P5Wq8G7ZeSk2_2pfK2OICGuUVTJAalfKmyE92PC9MHtrR-p8HhTLv_cMP4_gzUSaj2g7niK71lHUMWs6OrRpKjx2CFdpT_Rrmk6MpdcnMcy-b-k-h1UXhbMW8_wfF-SPZjabehxYKjeq7tIoHexbC_q4a6XzG2KLcD22116UBhEjC0vGX-ivKrgR-SC3nKEojz96aXdEbu9XnkQGiBOY1h8eXECE-Dz9R0UUJUcUKvDXS0Q',
  boutiqueNorthmead:
    'https://lh3.googleusercontent.com/aida/ALJJyrD92xbEJMegmyq_SddKMY82O3XAKsdy5NgcqVEbesydL2_yxgBgDIfJmdbU45r2DayrTf23xYTKZfGgqpxnzq9VYa4lHvk2CN4kAQ5OjfM4G2jSeWgN-YL0DDapszD3CbrYAHnVOR7ukE-XbqgrE7RrZluEs6NCgMePydAyLtiup32cKpNe6xGfoOkqo2IS3nenlwBtrsDTtnhk8Rpr4YA16TfkT1ZNPJ9IhV6zP-COB_ffEcWS0ZaAYyaOSQ',
} as const;

export const FREE_DELIVERY_THRESHOLD = 1500;
export const STANDARD_DELIVERY_FEE = 60;

export const PROMO_CODES: Record<string, { discountRate: number; freeDelivery?: boolean; label: string }> = {
  ESSENTIAL10: { discountRate: 0.1, label: '10% off your order' },
  LUSAKA: { discountRate: 0, freeDelivery: true, label: 'Free Lusaka delivery' },
};

export const PRODUCTS: Product[] = [
  {
    id: 'cosrx-snail-92-cream',
    sku: 'EC-CRX-092',
    name: 'COSRX Advanced Snail 92 All in One Cream',
    shortName: 'COSRX Snail 92 Cream',
    brand: 'COSRX',
    category: 'kbeauty',
    categoryLabel: 'K-Beauty',
    subtitle: '100 g · K-Beauty',
    shortSubtitle: '100 g · Deep Barrier Repair',
    badge: 'BEST SELLER',
    isBestSeller: true,
    popularityRank: 1,
    arrivalRank: 4,
    price: 420,
    sizes: [
      { id: '100g-jar', label: '100 g Jar', shortLabel: '100 g Jar', price: 420 },
      { id: '50g-tube', label: '50 g Tube', shortLabel: '50 g Tube', price: 240 },
    ],
    rating: 4.9,
    reviewCount: 142,
    description:
      'Formulated with 92% snail secretion filtrate, this lightweight gel-cream deeply replenishes moisture, calms redness, and restores a compromised skin barrier without heaviness.',
    howToUse:
      'Apply a pea-sized amount after cleansing and serum. Gently pat into skin morning and night.',
    keyActives:
      '92% Snail Secretion Filtrate, Sodium Hyaluronate, Panthenol, Allantoin.',
    image: STORE_IMAGES.snailCream,
    imageAlt: 'COSRX Advanced Snail 92 All in One Cream',
    gallery: [
      { src: STORE_IMAGES.snailCream, alt: 'Front jar view' },
      { src: STORE_IMAGES.heroSkincare, alt: 'Routine pairing on travertine stone' },
      { src: STORE_IMAGES.anuaSerum, alt: 'Pair with Anua 10+ Azelaic Serum' },
      { src: STORE_IMAGES.boutiqueNorthmead, alt: 'In-store at Northmead Shop No. 15' },
    ],
    routinePairId: 'anua-azelaic-serum',
  },
  {
    id: 'anua-azelaic-serum',
    sku: 'EC-ANU-010',
    name: 'Anua 10+ Azelaic Acid Serum',
    shortName: 'Anua 10+ Azelaic Serum',
    brand: 'Anua',
    category: 'kbeauty',
    categoryLabel: 'K-Beauty',
    subtitle: '30 ml · K-Beauty',
    shortSubtitle: '30 ml · Calm & Clarify',
    badge: 'BEST SELLER',
    isBestSeller: true,
    popularityRank: 2,
    arrivalRank: 1,
    price: 480,
    sizes: [
      { id: '30ml', label: '30 ml Dropper', shortLabel: '30 ml', price: 480 },
    ],
    rating: 4.9,
    reviewCount: 98,
    description:
      'A soothing Korean serum powered by 10% azelaic acid and hyaluronic acid to visibly calm redness, refine uneven texture, and fade post-blemish marks with daily comfort.',
    howToUse:
      'Dispense 2–3 drops onto clean, toned skin before moisturizer. Begin once daily in the evening, then build up to AM and PM use.',
    keyActives: '10% Azelaic Acid, Hyaluron Complex, Niacinamide, Centella Asiatica.',
    image: STORE_IMAGES.anuaSerum,
    imageAlt: 'Anua 10+ Azelaic Acid Soothing Serum',
    gallery: [
      { src: STORE_IMAGES.anuaSerum, alt: 'Anua 10+ Azelaic Acid Serum dropper bottle' },
      { src: STORE_IMAGES.heroSkincare, alt: 'K-Beauty routine styling' },
      { src: STORE_IMAGES.snailCream, alt: 'Layer with COSRX Snail 92 Cream' },
      { src: STORE_IMAGES.boutiqueNorthmead, alt: 'In-store at Northmead Shop No. 15' },
    ],
    routinePairId: 'cosrx-snail-92-cream',
  },
  {
    id: 'ordinary-glycolic-7',
    sku: 'EC-ORD-007',
    name: 'The Ordinary Glycolic Acid 7%',
    shortName: 'The Ordinary Glycolic 7%',
    brand: 'The Ordinary',
    category: 'skincare',
    categoryLabel: 'Clinical Skincare',
    subtitle: '240 ml · Clinical Skincare',
    shortSubtitle: '240 ml · Exfoliating Toner',
    badge: 'BEST SELLER',
    isBestSeller: true,
    popularityRank: 3,
    arrivalRank: 5,
    price: 360,
    sizes: [
      { id: '240ml', label: '240 ml Bottle', shortLabel: '240 ml', price: 360 },
      { id: '100ml', label: '100 ml Travel', shortLabel: '100 ml', price: 210 },
    ],
    rating: 4.8,
    reviewCount: 164,
    description:
      'An exfoliating alpha hydroxy acid toning solution that gently resurfaces dull skin, improves clarity, and promotes an even tone across face and body.',
    howToUse:
      'Sweep over clean, dry skin with a cotton pad once daily in the evening. Always follow with broad-spectrum SPF the next morning.',
    keyActives: '7% Glycolic Acid, Tasmanian Pepperberry Derivative, Aloe Barbadensis, Ginseng Root.',
    image: STORE_IMAGES.glycolicToner,
    imageAlt: 'The Ordinary Glycolic Acid 7% Toning Solution',
    gallery: [
      { src: STORE_IMAGES.glycolicToner, alt: 'The Ordinary Glycolic Acid 7% bottle' },
      { src: STORE_IMAGES.heroSkincare, alt: 'Clinical skincare shelf pairing' },
      { src: STORE_IMAGES.sunscreen, alt: 'Follow with Anthelios SPF 50+ daily' },
      { src: STORE_IMAGES.boutiqueNorthmead, alt: 'In-store at Northmead Shop No. 15' },
    ],
    routinePairId: 'lrp-anthelios-spf50',
  },
  {
    id: 'lrp-anthelios-spf50',
    sku: 'EC-LRP-050',
    name: 'La Roche-Posay Anthelios SPF 50+',
    shortName: 'Anthelios UVmune SPF 50+',
    brand: 'La Roche-Posay',
    category: 'skincare',
    categoryLabel: 'Clinical Skincare',
    subtitle: '50 ml · Clinical Skincare',
    shortSubtitle: '50 ml · Invisible Fluid',
    badge: 'BEST SELLER',
    isBestSeller: true,
    popularityRank: 4,
    arrivalRank: 2,
    price: 540,
    sizes: [
      { id: '50ml', label: '50 ml Fluid', shortLabel: '50 ml', price: 540 },
    ],
    rating: 5.0,
    reviewCount: 118,
    description:
      'Ultra-lightweight invisible fluid sunscreen offering broad-spectrum UVA/UVB protection formulated with Mexoryl 400. Leaves zero white cast under Lusaka sun and makeup.',
    howToUse:
      'Shake well before use. Apply generously as the final step of your morning skincare routine 15 minutes before sun exposure. Reapply every 2 hours.',
    keyActives: 'Mexoryl 400, Thermal Spring Water, Vitamin E, Netlock Technology.',
    image: STORE_IMAGES.sunscreen,
    imageAlt: 'La Roche-Posay Anthelios UVmune 400 SPF 50+',
    gallery: [
      { src: STORE_IMAGES.sunscreen, alt: 'La Roche-Posay Anthelios UVmune SPF 50+ tube' },
      { src: STORE_IMAGES.heroSkincare, alt: 'Daily skincare protection routine' },
      { src: STORE_IMAGES.anuaSerum, alt: 'Layer over soothing serum' },
      { src: STORE_IMAGES.boutiqueNorthmead, alt: 'In-store at Northmead Shop No. 15' },
    ],
    routinePairId: 'anua-azelaic-serum',
  },
  {
    id: 'laneige-lip-mask-berry',
    sku: 'EC-LAN-020',
    name: 'Laneige Lip Sleeping Mask (Berry)',
    shortName: 'Laneige Lip Sleeping Mask',
    brand: 'Laneige',
    category: 'kbeauty',
    categoryLabel: 'Lip Care',
    subtitle: '20 g · Lip Care',
    shortSubtitle: '20 g · Overnight Moisture',
    isBestSeller: false,
    isMakeup: true,
    popularityRank: 5,
    arrivalRank: 3,
    price: 380,
    sizes: [
      { id: '20g', label: '20 g Jar', shortLabel: '20 g', price: 380 },
      { id: '8g', label: '8 g Mini', shortLabel: '8 g Mini', price: 195 },
    ],
    rating: 4.9,
    reviewCount: 87,
    description:
      'An iconic overnight leave-on lip treatment enriched with Berry Fruit Complex, Vitamin C, and Shea Butter to soften flakes and lock in plush hydration while you sleep.',
    howToUse:
      'Smooth generously over lips before bed with the included applicator, or wear a thin layer during the day as a nourishing glossy balm.',
    keyActives: 'Berry Fruit Complex, Vitamin C, Coconut Oil, Shea Butter, Murumuru Seed Butter.',
    image: STORE_IMAGES.lipMask,
    imageAlt: 'Laneige Lip Sleeping Mask Berry',
    gallery: [
      { src: STORE_IMAGES.lipMask, alt: 'Laneige Lip Sleeping Mask Berry jar' },
      { src: STORE_IMAGES.heroSkincare, alt: 'Evening skincare ritual' },
      { src: STORE_IMAGES.snailCream, alt: 'Overnight hydration pairing' },
      { src: STORE_IMAGES.boutiqueNorthmead, alt: 'In-store at Northmead Shop No. 15' },
    ],
    routinePairId: 'cosrx-snail-92-cream',
  },
  {
    id: 'skin-brightening-black-soap',
    sku: 'EC-ECN-500',
    name: 'Skin Brightening Black Soap (Midi)',
    shortName: 'Skin Black Soap (Midi)',
    brand: 'Essential Corner',
    category: 'body',
    categoryLabel: 'Body & Bath',
    subtitle: '500 ml · Body & Bath',
    shortSubtitle: '500 ml · Clarifying Wash',
    isBestSeller: false,
    popularityRank: 6,
    arrivalRank: 6,
    price: 190,
    sizes: [
      { id: '500ml', label: '500 ml Midi', shortLabel: '500 ml', price: 190 },
      { id: '1l', label: '1 L Refill', shortLabel: '1 L', price: 340 },
    ],
    rating: 4.7,
    reviewCount: 64,
    description:
      'Rich botanical black soap infused with honey, turmeric, and raw shea butter to gently clarify congested skin, even body tone, and leave a luminous, clean finish.',
    howToUse:
      'Lather generously onto damp skin during your shower, allow to rest for 60 seconds, then rinse thoroughly. Follow with body oil or moisturizer.',
    keyActives: 'Raw African Black Soap, Wild Honey, Turmeric Extract, Camwood, Shea Butter.',
    image: STORE_IMAGES.blackSoap,
    imageAlt: 'Skin Brightening Black Soap Midi',
    gallery: [
      { src: STORE_IMAGES.blackSoap, alt: 'Skin Brightening Black Soap Midi bottle' },
      { src: STORE_IMAGES.heroSkincare, alt: 'Body and glow routine pairing' },
      { src: STORE_IMAGES.glycolicToner, alt: 'Pair with Glycolic Acid 7% toner' },
      { src: STORE_IMAGES.boutiqueNorthmead, alt: 'Available in-store at Northmead Shop No. 15' },
    ],
    routinePairId: 'ordinary-glycolic-7',
  },
  {
    id: 'essential-acetate-sunglasses',
    sku: 'EC-EYE-015',
    name: 'Sculpted Acetate Sunglasses',
    shortName: 'Sculpted Acetate Frames',
    brand: 'Essential Corner Eyewear',
    category: 'eyewear',
    categoryLabel: 'Eyewear',
    subtitle: 'One Size · UV400 Final Sale',
    shortSubtitle: 'One Size · UV400 Lenses',
    badge: 'FINAL SALE',
    isBestSeller: false,
    popularityRank: 7,
    arrivalRank: 0,
    price: 650,
    sizes: [
      { id: 'tortoise', label: 'Warm Tortoise · One Size', shortLabel: 'Tortoise', price: 650 },
      { id: 'espresso', label: 'Espresso Black · One Size', shortLabel: 'Espresso', price: 650 },
    ],
    rating: 4.8,
    reviewCount: 39,
    description:
      'Hand-finished architectural acetate frames fitted with UV400 sun lenses. Designed for effortless everyday balance and suited to try on in person at our Northmead studio.',
    howToUse:
      'Store in the included protective pouch and clean lenses gently with the microfiber cloth. Visit Shop No. 15 to compare bridge fit prior to purchase.',
    keyActives: 'Italian-inspired Cellulose Acetate, UV400 Tinted Lenses, Five-Barrel Metal Hinges.',
    policyNote:
      'For hygiene and fit reasons, sunglasses are final sale and cannot be exchanged. Visit 271 Northmead Shopping Center (Shop No. 15) to try on frames.',
    image: STORE_IMAGES.eyewear,
    imageAlt: 'Essential Corner curated designer sunglasses on travertine stone',
    gallery: [
      { src: STORE_IMAGES.eyewear, alt: 'Sculpted acetate sunglasses on travertine stone' },
      { src: STORE_IMAGES.boutiqueNorthmead, alt: 'Essential Corner Northmead Eyewear Studio' },
      { src: STORE_IMAGES.sunscreen, alt: 'Daily sun protection pairing' },
      { src: STORE_IMAGES.heroSkincare, alt: 'Essential Corner curated lifestyle' },
    ],
    routinePairId: 'lrp-anthelios-spf50',
  },
];

export const DEFAULT_BAG_ITEMS: BagItem[] = [
  { productId: 'cosrx-snail-92-cream', sizeId: '100g-jar', quantity: 1 },
  { productId: 'anua-azelaic-serum', sizeId: '30ml', quantity: 1 },
  { productId: 'laneige-lip-mask-berry', sizeId: '20g', quantity: 1 },
];

export const BAG_UPSELL_IDS = [
  'ordinary-glycolic-7',
  'lrp-anthelios-spf50',
  'skin-brightening-black-soap',
] as const;

export function formatKwacha(amount: number): string {
  return `K${amount.toLocaleString('en-US')}`;
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductSize(product: Product, sizeId: string) {
  return product.sizes.find((s) => s.id === sizeId) ?? product.sizes[0];
}
