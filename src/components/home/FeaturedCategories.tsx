import { Link } from 'react-router';
import { categoryImages } from '../../lib/images';
import Photo from '../Photo';
import { categories } from '../../lib/mock';
import Carousel from '../Carousel';

export default function FeaturedCategories() {
  return (
    <section className="mx-auto max-w-[1512px] px-3 pt-4 lg:px-4">
      <h2 className="text-center text-[18px] font-medium sm:text-[22px]">Featured Categories</h2>
      <Carousel label="Featured Categories" arrows dots={false} autoplay={3000} step="item" gap="gap-4 sm:gap-6 lg:gap-[46px]" className="mt-[15px] lg:mt-[33px]">
        {categories.map((c) => (
          <Link key={c.slug} to={`/category/${c.slug}`} className="group w-[calc((100%-32px)/3)] shrink-0 snap-start text-center sm:w-[calc((100%-5*24px)/6)] lg:w-[calc((100%-7*46px)/8)]">
            <span className="mx-auto grid aspect-square w-full max-w-[142px] place-items-center overflow-hidden rounded-[20px] bg-white text-3xl font-bold text-accent transition group-hover:shadow-md"><Photo src={categoryImages[c.slug]} name={c.name} /></span>
            <span className="mt-2.5 block truncate text-[16px] font-medium group-hover:text-accent">{c.name}</span>
          </Link>
        ))}
      </Carousel>
    </section>
  );
}
