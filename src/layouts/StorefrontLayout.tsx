import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router';
import CartDrawer from '../components/cart/CartDrawer';
import BottomNav from '../components/storefront/BottomNav';
import Footer from '../components/storefront/Footer';
import Header from '../components/storefront/Header';
import MobileDrawer from '../components/storefront/MobileDrawer';

export default function StorefrontLayout() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div className="flex min-h-dvh flex-col bg-white pb-16 text-[#232930] lg:pb-0">
      <Header onMenu={() => setMenu(true)} searchOpen={search} />
      <main className="flex-1"><Outlet /></main>
      <Footer />
      {pathname !== '/checkout' && <BottomNav onMenu={() => setMenu(true)} onSearch={() => setSearch(!search)} />}
      <CartDrawer />
      {menu && <MobileDrawer onClose={() => setMenu(false)} />}
    </div>
  );
}
