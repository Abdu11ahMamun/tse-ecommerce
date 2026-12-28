import { Link } from 'react-router';
import { useCart } from '../../lib/cart';
import Icon from '../Icon';

const item = 'flex w-full flex-col items-center gap-0.5 pt-2 pb-1.5 uppercase';

export default function BottomNav({ onMenu, onSearch }: { onMenu: () => void; onSearch: () => void }) {
  const { setDrawerOpen } = useCart();
  return (
    <nav aria-label="Quick links" className="fixed inset-x-0 bottom-0 z-30 bg-accent pb-[env(safe-area-inset-bottom)] text-white lg:hidden">
      <ul className="grid grid-cols-5 text-[10px] font-medium tracking-wide">
        <li><Link to="/" className={item}><Icon name="home" className="size-[22px]" />Home</Link></li>
        <li><button type="button" onClick={onMenu} className={item}><Icon name="grid" className="size-[22px]" />Menu</button></li>
        <li><button type="button" onClick={() => setDrawerOpen(true)} className={item}><Icon name="bag" className="size-[22px]" />Cart</button></li>
        <li><button type="button" onClick={onSearch} className={item}><Icon name="search" className="size-[22px]" />Search</button></li>
        <li><Link to="/account" className={item}><Icon name="user" className="size-[22px]" />Account</Link></li>
      </ul>
    </nav>
  );
}
