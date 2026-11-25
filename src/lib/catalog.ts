// ASCNT catalogue: every price, product and phone model comes from the brief.

export const PRICES = {
  case: 449,
  keychain: 199,
  set: 599,
  setCompareAt: 648, // 449 + 199
  earbud: 349,
  codExtraPerPiece: 50, // cash on delivery costs ₹50 more per piece
} as const;

export type Option = 'case' | 'keychain' | 'set';
export type Series = 'Quiet Anime' | 'Y2K Chrome' | 'Mono Type';

export interface Design {
  slug: string;
  name: string;
  series: Series;
  caseImg: string;
  kcImg: string | null; // only some designs have a matching keychain
  tint: string; // soft colour used behind the renders
  blurb: string;
}

const A = '/assets/';

export const DESIGNS: Design[] = [
  { slug: 'cat-under-moon', name: 'Cat Under Moon', series: 'Quiet Anime', caseImg: A + 'case-moon-cat-v3.svg', kcImg: A + 'kc-moon-cat-v3.svg', tint: '#C9C4FF', blurb: 'A small cat on a wall, watching a full moon. Quiet and very night-time.' },
  { slug: 'ramen-steam', name: 'Ramen Steam', series: 'Quiet Anime', caseImg: A + 'case-ramen-v3.svg', kcImg: null, tint: '#FFD3A1', blurb: 'Steam curling off a late-night bowl of ramen, drawn in a few white lines.' },
  { slug: 'katana-line', name: 'Katana Line', series: 'Quiet Anime', caseImg: A + 'case-katana-v3.svg', kcImg: null, tint: '#FFB4A6', blurb: 'One long blade line and a red sun. Calm, sharp, minimal.' },
  { slug: 'single-sakura', name: 'Single Sakura', series: 'Quiet Anime', caseImg: A + 'case-sakura-v3.svg', kcImg: A + 'kc-sakura-v3.svg', tint: '#FFC4DA', blurb: 'A single sakura blossom drifting down black glass.' },
  { slug: 'rainy-alley', name: 'Rainy Alley', series: 'Quiet Anime', caseImg: A + 'case-rainy-alley-v3.svg', kcImg: null, tint: '#AFC0FF', blurb: 'Rain and lit windows in a narrow alley, after midnight.' },
  { slug: 'chrome-star', name: 'Chrome Star', series: 'Y2K Chrome', caseImg: A + 'case-chrome-star-v3.svg', kcImg: A + 'kc-chrome-star-v3.svg', tint: '#D5DAE0', blurb: 'A Y2K chrome star with a hard silver shine.' },
  { slug: 'pixel-heart', name: 'Pixel Heart', series: 'Y2K Chrome', caseImg: A + 'case-pixel-heart-v3.svg', kcImg: null, tint: '#FFB3C0', blurb: 'A chunky 8-bit heart, straight out of an old handheld.' },
  { slug: 'butterfly-effect', name: 'Butterfly Effect', series: 'Y2K Chrome', caseImg: A + 'case-butterfly-v3.svg', kcImg: null, tint: '#BDE6FF', blurb: 'A chrome butterfly, mid-flutter.' },
  { slug: 'logged-off', name: 'logged off', series: 'Mono Type', caseImg: A + 'case-logged-off-v3.svg', kcImg: A + 'kc-logged-off-v3.svg', tint: '#DDE6A6', blurb: 'Two words for when the phone goes face-down.' },
  { slug: 'main-character', name: 'main character', series: 'Mono Type', caseImg: A + 'case-main-character-v3.svg', kcImg: null, tint: '#E3D9FF', blurb: 'For the days you are the lead in your own story.' },
];

export const SERIES: Series[] = ['Quiet Anime', 'Y2K Chrome', 'Mono Type'];

export const EARBUD = {
  slug: 'cloud-earbud-case',
  name: 'Cloud Earbud Case',
  img: A + 'earbud-cloud.svg',
  price: PRICES.earbud,
  tint: '#DCEBFF',
  blurb: 'Pod-style earbud cases with art and a charm, cut to match the covers. Not on sale yet.',
};

export const PHONES: Record<string, string[]> = {
  'Apple iPhone': ['iPhone 11', 'iPhone 11 Pro', 'iPhone 11 Pro Max', 'iPhone 12', 'iPhone 12 Pro', 'iPhone 12 Pro Max', 'iPhone 13', 'iPhone 13 Pro', 'iPhone 13 Pro Max', 'iPhone 14', 'iPhone 14 Plus', 'iPhone 14 Pro', 'iPhone 14 Pro Max', 'iPhone 15', 'iPhone 15 Plus', 'iPhone 15 Pro', 'iPhone 15 Pro Max', 'iPhone 16', 'iPhone 16 Plus', 'iPhone 16 Pro', 'iPhone 16 Pro Max'],
  'Samsung Galaxy': ['Galaxy S23', 'Galaxy S23 FE', 'Galaxy S24', 'Galaxy S24 Ultra', 'Galaxy A35', 'Galaxy A55', 'Galaxy M34'],
  OnePlus: ['OnePlus 11R', 'OnePlus 12', 'OnePlus 12R', 'OnePlus Nord CE 3', 'OnePlus Nord CE 4'],
};
export const ALL_PHONES = Object.entries(PHONES).flatMap(([brand, list]) => list.map((name) => ({ brand, name })));
export const isPhone = (name: string | null | undefined): name is string => !!name && ALL_PHONES.some((p) => p.name === name);
export const brandOf = (name: string) => ALL_PHONES.find((p) => p.name === name)?.brand ?? '';

export const designBySlug = (slug: string) => DESIGNS.find((d) => d.slug === slug);
export const optionsFor = (d: Design): Option[] => (d.kcImg ? ['case', 'keychain', 'set'] : ['case']);
export const needsPhone = (o: Option) => o !== 'keychain';
export const priceOf = (o: Option) => PRICES[o];
export const codPriceOf = (o: Option) => PRICES[o] + PRICES.codExtraPerPiece;

export const OPTION_LABEL: Record<Option, string> = {
  case: 'Glass case',
  keychain: 'Acrylic keychain',
  set: 'Case + keychain set',
};

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');

export const productHref = (slug: string, option?: Option) => `/shop/${slug}${option && option !== 'case' ? `?option=${option}` : ''}`;

// Indian states and union territories, for the checkout address
export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
];
