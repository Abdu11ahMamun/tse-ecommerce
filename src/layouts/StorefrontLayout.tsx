import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router';
import CartDrawer from '../components/cart/CartDrawer';
import BottomNav from '../components/storefront/BottomNav';
import Footer from '../components/storefront/Footer';
import Header from '../components/storefront/Header';
import { loadObject } from '../lib/storage';
import MobileDrawer from '../components/storefront/MobileDrawer';

export default function StorefrontLayout() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const { announcement } = loadObject('tse-settings-storefront', { announcement: '' });
  return (
    <div className="flex min-h-dvh flex-col bg-white pb-16 text-[#232930] lg:pb-0">
      {announcement && <p className="bg-accent px-4 py-1.5 text-center text-[13px] text-white">{announcement}</p>}
      <Header onMenu={() => setMenu(true)} searchOpen={search} />
      <main className="flex-1"><Outlet /></main>
      <Footer />
      {pathname !== '/checkout' && <BottomNav onMenu={() => setMenu(true)} onSearch={() => setSearch(!search)} />}
      <CartDrawer />
      {menu && <MobileDrawer onClose={() => setMenu(false)} />}
    </div>
  );
}
