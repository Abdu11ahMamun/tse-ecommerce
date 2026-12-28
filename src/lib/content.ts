// Editable shop content. Sample data until the Spring Boot API exists.
import { bannerImages } from './images';
import { helpPages, policyPages } from './mock';
import { pages as sampleText } from './pages';
import { banners as sampleBanners } from './products';
import { loadList } from './storage';

export type Banner = { id: number; title: string; subtitle: string; button: string; link: string; color: string; image: string; active: boolean };
export const bannerSeed = (): Banner[] => sampleBanners.map((b, i) => ({ ...b, id: i + 1, image: bannerImages[i], active: true }));
export const getBanners = () => loadList('tse-banners', bannerSeed);

export type Coupon = { id: number; code: string; type: string; value: string; minimum: string; active: boolean };
export const couponSeed = (): Coupon[] => [
  { id: 1, code: 'WELCOME10', type: 'Percent', value: '10', minimum: '500', active: true },
  { id: 2, code: 'SAVE50', type: 'Fixed amount', value: '50', minimum: '1000', active: true },
];
export const getCoupons = () => loadList('tse-coupons', couponSeed);
export function couponDiscount(c: Coupon, subtotal: number) {
  if (!c.active || subtotal < Number(c.minimum || 0)) return 0;
  const off = c.type === 'Percent' ? Math.round((subtotal * Number(c.value)) / 100) : Number(c.value);
  return Math.min(off, subtotal);
}

export type ContentPageData = { id: number; title: string; slug: string; body: string; published: boolean };
// A blank line separates sections; a line starting with # is a heading.
export const pageSeed = (): ContentPageData[] => [...helpPages, ...policyPages].map((p, i) => ({
  id: i + 1,
  title: p.title,
  slug: p.slug,
  published: true,
  body: (sampleText[p.slug] ?? []).map((s) => (s.heading ? `# ${s.heading}\n${s.text}` : s.text)).join('\n\n'),
}));
export const getContentPages = () => loadList('tse-pages', pageSeed);

export type Landing = { id: number; title: string; slug: string; headline: string; subheadline: string; productId: string; points: string; button: string; color: string; showPoints: boolean; showReviews: boolean; published: boolean };
export const landingSeed = (): Landing[] => [
  { id: 1, title: 'Sundarban honey campaign', slug: 'sundarban-honey', headline: 'Pure Sundarban honey', subheadline: 'Cash on delivery across Bangladesh', productId: '1', points: 'Carefully packed\nPay when you receive\nDelivered to your door', button: 'Order now', color: '#8a5a0a', showPoints: true, showReviews: true, published: true },
];
export const getLandings = () => loadList('tse-landings', landingSeed);
