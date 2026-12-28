import { shop } from './mock';

export type ContentSection = { heading?: string; text: string };

// Sample text only. Replace with the shop's real wording before launch.
export const pages: Record<string, ContentSection[]> = {
  about: [{ text: `${shop.name} sells everyday goods and delivers them across Bangladesh.` }],
  contact: [
    { heading: 'Phone', text: shop.phone },
    { heading: 'Email', text: shop.email },
    { heading: 'Address', text: shop.address },
  ],
  faq: [
    { heading: 'How do I order?', text: 'Add products to your cart, fill in the checkout form and place the order.' },
    { heading: 'How do I pay?', text: 'Cash on delivery.' },
    { heading: 'How long does delivery take?', text: 'Usually 1 to 4 days, depending on your area.' },
  ],
  privacy: [
    { heading: 'What we collect', text: 'Your name, mobile number and address, so that we can deliver your order.' },
    { heading: 'How we use it', text: 'Only to process and deliver orders and to contact you about them.' },
  ],
  returns: [
    { heading: 'Damaged or wrong items', text: 'Tell us soon after delivery and we will arrange a replacement or refund.' },
    { heading: 'Opened food items', text: 'Opened food items cannot be returned unless they are faulty.' },
  ],
  terms: [
    { heading: 'Orders', text: 'An order is confirmed after we call you.' },
    { heading: 'Prices', text: 'Prices and delivery charges may change without notice.' },
  ],
};
