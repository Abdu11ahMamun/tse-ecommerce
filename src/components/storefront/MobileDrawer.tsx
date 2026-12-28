import { Link } from 'react-router';
import { categories, helpPages } from '../../lib/mock';

export default function MobileDrawer({ onClose }: { onClose: () => void }) {
  return (
    <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      {/* Any link tap closes the drawer. */}
      <div onClick={(e) => (e.target as HTMLElement).closest('a') && onClose()} className="absolute inset-y-0 left-0 w-[296px] max-w-[calc(100%-44px)] overflow-y-auto bg-white px-[15px] pt-5 pb-20">
        <div className="mb-4 flex h-16 flex-col justify-center rounded-[11px] bg-accent p-3 text-white">
          <p className="text-[15px] font-medium">Hello there!</p>
          <Link to="/account" className="text-[14px]">Sign in</Link>
        </div>
        <ul className="rounded-lg bg-[#f4f4f4] px-4 py-2 text-[12px] text-[#232930]">
          <li className="border-b border-[#ddd]"><Link to="/shop?offers=1" className="block py-2">Offer Zone</Link></li>
          {categories.map((c) => <li key={c.slug} className="border-b border-[#ddd] last:border-b-0"><Link to={`/category/${c.slug}`} className="block py-2">{c.name}</Link></li>)}
        </ul>
        <p className="mt-4 mb-3 text-[15px] font-semibold text-[#646464]">Quick Links</p>
        <ul className="space-y-3 rounded-lg bg-[#f4f4f4] p-3 text-[14px]">
          <li><Link to="/wishlist">Wishlists</Link></li>
          <li><Link to="/track-order">Track Order</Link></li>
          {helpPages.map((p) => <li key={p.slug}><Link to={`/pages/${p.slug}`}>{p.title}</Link></li>)}
        </ul>
      </div>
    </div>
  );
}
