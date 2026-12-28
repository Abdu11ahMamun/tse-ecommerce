import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { useCart } from '../../lib/cart';
import { categories } from '../../lib/mock';
import Icon from '../Icon';
import Logo from '../Logo';
import SearchForm from './SearchForm';

const action = 'flex-col items-center gap-1 text-[14px] text-[#232930] hover:text-accent';

export default function Header({ onMenu, searchOpen }: { onMenu: () => void; searchOpen: boolean }) {
  const { count, setDrawerOpen } = useCart();
  const [moreOpen, setMoreOpen] = useState(false);
  return (
    <header className="relative z-40 bg-white">
      <div className="mx-auto flex h-[53px] max-w-[1512px] items-center gap-3 px-3 lg:h-[86px] lg:gap-0 lg:px-4">
        <button type="button" onClick={onMenu} aria-label="Menu" className="-ml-[9px] grid size-10 place-items-center rounded-md text-[#232930] lg:hidden">
          <Icon name="menu" className="size-[22px]" />
        </button>
        <div className="flex min-w-0 flex-1 items-center">
          <Link to="/" aria-label="Home" className="absolute left-1/2 flex -translate-x-1/2 items-center lg:static lg:mr-5 lg:translate-x-0">
            <Logo />
          </Link>
          <SearchForm className="mx-auto hidden w-full max-w-[448px] flex-1 lg:block" />
        </div>
        <nav aria-label="Shop links" className="ml-auto flex items-center gap-1 lg:ml-5 lg:gap-[23px]">
          <Link to="/track-order" className={`hidden lg:flex ${action}`}><Icon name="map-pin" className="size-6" />Track Order</Link>
          <Link to="/account" className={`hidden lg:flex ${action}`}><Icon name="user" className="size-6" />Sign In</Link>
          <Link to="/wishlist" className={`hidden lg:flex ${action}`}><Icon name="heart" className="size-6" />Wishlist</Link>
          <button type="button" onClick={() => setDrawerOpen(true)} aria-label="Cart" className={`flex px-2 ${action}`}><span className="relative"><Icon name="bag" className="size-6" /><span className="absolute -top-1.5 -right-2 grid min-w-[17px] place-items-center rounded-full bg-accent px-1 text-[10px] leading-[17px] font-bold text-white">{count}</span></span><span className="hidden lg:inline">Cart</span></button>
          <div className="relative hidden lg:block">
            <button type="button" aria-expanded={moreOpen} onClick={() => setMoreOpen(!moreOpen)} className={`flex ${action}`}><Icon name="more" className="size-6" />More</button>
            {moreOpen && (
              <div onClick={() => setMoreOpen(false)} className="absolute top-full right-0 z-50 mt-3 w-60 rounded-md border border-stone-200 bg-white py-2 text-sm shadow-lg">
                <Link to="/track-order" className="block px-4 py-2 hover:bg-stone-50 hover:text-accent">Track Order</Link>
                <Link to="/pages/contact" className="block px-4 py-2 hover:bg-stone-50 hover:text-accent">Contact</Link>
              </div>
            )}
          </div>
        </nav>
      </div>

      {searchOpen && <div className="px-4 py-3 lg:hidden"><SearchForm /></div>}

      <nav aria-label="Categories" className="hidden bg-brand-900 lg:block">
        <ul className="mx-auto flex h-[50px] max-w-[1512px] items-center gap-[16px] px-4 text-[13px] whitespace-nowrap text-white xl:gap-[30px] xl:text-[14px]">
          <li><Link to="/shop?offers=1" className="block py-4 hover:text-accent">Offer Zone</Link></li>
          {categories.map((c) => (
            <li key={c.slug} className="group relative">
              <NavLink to={`/category/${c.slug}`} className={({ isActive }) => `block py-4 hover:text-accent ${isActive ? 'text-accent' : ''}`}>{c.name}</NavLink>
              {c.children.length > 0 && (
                <ul className="invisible absolute top-full left-0 z-40 w-56 rounded-b-md border border-stone-200 bg-white py-2 text-[#232930] opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {c.children.map((kid) => <li key={kid.slug}><Link to={`/category/${kid.slug}`} className="block px-4 py-2 hover:bg-stone-50 hover:text-accent">{kid.name}</Link></li>)}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
