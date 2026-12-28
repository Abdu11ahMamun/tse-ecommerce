// Sample data until the Spring Boot API exists.
export const shop = {
  name: 'TSE Shop',
  tagline: 'Everyday goods, delivered across Bangladesh.',
  phone: '01XXXXXXXXX',
  email: 'hello@example.com',
  address: 'Dhaka, Bangladesh',
};

export const categories = [
  { name: 'Honey', slug: 'honey', children: [] },
  { name: 'Oil & Ghee', slug: 'oil-ghee', children: [{ name: 'Mustard oil', slug: 'mustard-oil' }, { name: 'Ghee', slug: 'ghee' }] },
  { name: 'Dates', slug: 'dates', children: [] },
  { name: 'Spices', slug: 'spices', children: [] },
];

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
