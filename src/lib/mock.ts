import { loadList, loadObject, saveList, slugify } from './storage';

// Sample data until the Spring Boot API exists.
const defaultShop = {
  name: 'TSE Shop',
  tagline: 'Everyday goods, delivered across Bangladesh.',
  phone: '01XXXXXXXXX',
  email: 'hello@example.com',
  address: 'Dhaka, Bangladesh',
};
// Settings → Business overrides these after a reload.
export const shop = loadObject('tse-settings-business', defaultShop);

export type Category = { name: string; slug: string; children: { name: string; slug: string }[] };

const seedCategories: Category[] = [
  { name: 'Honey', slug: 'honey', children: [] },
  { name: 'Oil & Ghee', slug: 'oil-ghee', children: [{ name: 'Mustard oil', slug: 'mustard-oil' }, { name: 'Ghee', slug: 'ghee' }] },
  { name: 'Dates', slug: 'dates', children: [] },
  { name: 'Spices', slug: 'spices', children: [] },
];

const KEY = 'tse-categories-v1';
export const categories: Category[] = loadList(KEY, () => seedCategories);

// Renames the category with this slug, or adds a new one when there is no slug.
export function saveCategory(name: string, slug?: string) {
  const found = categories.find((c) => c.slug === slug);
  if (found) found.name = name;
  else categories.push({ name, slug: slugify(name) || `category-${categories.length + 1}`, children: [] });
  saveList(KEY, categories);
}

export const helpPages = [
  { title: 'About us', slug: 'about' },
  { title: 'Contact', slug: 'contact' },
  { title: 'FAQ', slug: 'faq' },
];

export const policyPages = [
  { title: 'Privacy policy', slug: 'privacy' },
  { title: 'Return policy', slug: 'returns' },
  { title: 'Terms', slug: 'terms' },
];
