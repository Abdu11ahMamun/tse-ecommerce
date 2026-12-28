import Page from '../../components/admin/Page';
import Table from '../../components/admin/Table';
import { useCart } from '../../lib/cart';
import { money, products } from '../../lib/products';

export default function CartsWishlists() {
  const { lines, subtotal, wishlist } = useCart();
  const rows = [
    { who: 'This browser', cart: lines.map((l) => `${l.quantity} × ${l.name}`).join(', '), value: subtotal, wish: products.filter((p) => wishlist.includes(p.id)).map((p) => p.name).join(', ') },
    { who: 'Nusrat Jahan (sample)', cart: '2 × Black Seed Honey 500g', value: (products.find((p) => p.id === 2)?.price ?? 0) * 2, wish: 'Medjool Dates 500g' },
  ];
  return (
    <Page title="Carts & wishlists">
      <Table head={['Shopper', 'In cart', 'Cart value', 'Wishlist']} rows={rows.map((r) => ({ key: r.who, cells: [r.who, r.cart || '—', money(r.value), r.wish || '—'] }))} />
    </Page>
  );
}
