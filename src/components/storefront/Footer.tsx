import { Link } from 'react-router';
import { categories, helpPages, policyPages, shop } from '../../lib/mock';
import Icon from '../Icon';
import Logo from '../Logo';

function Column({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="text-[16px] font-medium text-[#232930] lg:text-[17px]">{title}</p>
      <ul className="mt-4 space-y-2 text-[#646464]">
        {links.map(([label, to]) => <li key={label}><Link to={to} className="hover:text-accent">{label}</Link></li>)}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-stone-100 bg-white text-[14px]">
      <div className="mx-auto grid max-w-[1512px] grid-cols-2 gap-x-3 gap-y-8 px-3 pt-4 pb-14 md:grid-cols-4 md:px-4 lg:grid-cols-[1.95fr_1fr_1fr_1fr_1fr] lg:gap-10 lg:pt-[72px] lg:pb-10">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-md leading-relaxed text-[#646464]">{shop.tagline}</p>
          <ul className="mt-5 space-y-2.5 text-[16px] text-[#444]">
            <li className="flex gap-2.5"><Icon name="map-pin" className="size-5 text-[#646464]" />{shop.address}</li>
            <li className="flex gap-2.5"><Icon name="phone" className="size-5 text-[#646464]" />{shop.phone}</li>
            <li className="flex gap-2.5"><Icon name="envelope" className="size-5 text-[#646464]" />{shop.email}</li>
          </ul>
        </div>
        <Column title="Information" links={helpPages.map((p) => [p.title, `/pages/${p.slug}`])} />
        <Column title="Shop By" links={categories.map((c) => [c.name, `/category/${c.slug}`])} />
        <Column title="Support" links={[['Order Tracking', '/track-order'], ['Cart', '/cart'], ['Offer Zone', '/shop?offers=1']]} />
        <Column title="Consumer Policy" links={policyPages.map((p) => [p.title, `/pages/${p.slug}`])} />
      </div>
      <div className="mx-auto max-w-[1512px] px-4">
        <div className="border-t border-stone-200 py-6 text-center text-[#646464] lg:text-left">
          <p>Copyright © {new Date().getFullYear()} {shop.name}</p>
          <p className="mt-1 text-[12px]">Product images designed by <a href="https://www.freepik.com" target="_blank" rel="noreferrer" className="underline">Freepik</a></p>
        </div>
      </div>
    </footer>
  );
}
