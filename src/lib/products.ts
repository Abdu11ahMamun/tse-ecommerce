// Sample catalogue until the Spring Boot API exists.
export type Product = {
  id: number;
  name: string;
  slug: string;
  category: string;
  sub?: string;
  price: number;
  compareAt?: number;
  inStock: boolean;
  badge?: 'Best Selling' | 'New Arrival';
  image?: string;
  images?: string[];
  description?: string;
  options?: { name: string; values: { label: string; price: number; compareAt?: number }[] };
  stockLeft?: number;
};

const p = (id: number, category: string, name: string, price: number, extra: Partial<Product> = {}): Product => ({
  id, category, name, price, inStock: true,
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  ...extra,
});

export const products: Product[] = [
  p(1, 'honey', 'Sundarban Honey', 650, {
    compareAt: 750,
    badge: 'Best Selling',
    description: 'Raw honey collected from the Sundarbans. Sample text until real product details are added.',
    options: { name: 'Weight', values: [{ label: '500g', price: 650, compareAt: 750 }, { label: '1kg', price: 1200, compareAt: 1400 }] },
  }),
  p(2, 'honey', 'Black Seed Honey 500g', 800, { badge: 'New Arrival' }),
  p(3, 'honey', 'Mustard Flower Honey 1kg', 750, { compareAt: 850 }),
  p(4, 'honey', 'Litchi Flower Honey 500g', 450),
  p(5, 'honey', 'Honey Nut Mix 800g', 1500, { inStock: false }),
  p(6, 'oil-ghee', 'Pure Ghee 500g', 900, { compareAt: 990, badge: 'Best Selling', stockLeft: 4, sub: 'ghee' }),
  p(7, 'oil-ghee', 'Mustard Oil 5L', 1550, { badge: 'Best Selling', sub: 'mustard-oil' }),
  p(8, 'oil-ghee', 'Black Seed Oil 100ml', 350),
  p(9, 'oil-ghee', 'Coconut Oil 500ml', 480, { compareAt: 540 }),
  p(10, 'oil-ghee', 'Olive Oil 250ml', 620),
  p(11, 'dates', 'Ajwa Dates 1kg', 1800, { compareAt: 2000, badge: 'Best Selling' }),
  p(12, 'dates', 'Medjool Dates 500g', 1100),
  p(13, 'spices', 'Turmeric Powder 500g', 280),
  p(14, 'spices', 'Chili Powder 500g', 320, { compareAt: 360 }),
  p(15, 'spices', 'Garam Masala 100g', 210, { badge: 'New Arrival' }),
];

export const money = (n: number) => `৳${n.toLocaleString('en-IN')}`;

export const banners = [
  { title: 'Pure honey from the Sundarbans', subtitle: 'Collected and packed with care', button: 'Shop honey', link: '/category/honey', color: '#8a5a0a' },
  { title: 'Ghee and oils for your kitchen', subtitle: 'Small batches, delivered home', button: 'Shop now', link: '/category/oil-ghee', color: '#0d5652' },
  { title: 'Dates for every table', subtitle: 'Ajwa, Medjool and more', button: 'See dates', link: '/category/dates', color: '#6b2d1f' },
];

export const reviews = [
  { name: 'Rahim', rating: 5, body: 'The honey arrived well packed and tastes great.' },
  { name: 'Nusrat', rating: 5, body: 'Ghee has a lovely smell. Delivery was on time.' },
  { name: 'Tanvir', rating: 4, body: 'Good dates. I would like a bigger pack option.' },
  { name: 'Sadia', rating: 5, body: 'Easy to order and pay on delivery.' },
];

// Every word typed must appear in the name or description.
export function searchProducts(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return products.filter((item) => {
    const text = `${item.name} ${item.description ?? ''}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
}
