import { loadObject } from '../../lib/storage';
import AllProducts from '../../components/home/AllProducts';
import BestSellers from '../../components/home/BestSellers';
import CategoryRows from '../../components/home/CategoryRows';
import FeaturedCategories from '../../components/home/FeaturedCategories';
import Hero from '../../components/home/Hero';
import Reviews from '../../components/home/Reviews';
import { shop } from '../../lib/mock';

export default function Home() {
  return (
    <div className="bg-[#faf8f3] pb-16">
      <h1 className="sr-only">{shop.name}</h1>
      <Hero />
      <FeaturedCategories />
      <BestSellers />
      <CategoryRows />
      <AllProducts />
      {loadObject('tse-settings-storefront', { showReviews: true }).showReviews && <Reviews />}
    </div>
  );
}
