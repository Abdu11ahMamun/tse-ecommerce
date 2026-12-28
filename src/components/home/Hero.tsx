import { Link } from 'react-router';
import { getBanners } from '../../lib/content';
import Carousel from '../Carousel';

export default function Hero() {
  const banners = getBanners().filter((b) => b.active);
  return (
    <section aria-label="Offers" className="mx-auto max-w-[1512px] px-2 pt-5 lg:px-4">
      <Carousel label="Offers" autoplay={7000} arrows gap="gap-0" className="overflow-hidden rounded-lg">
        {banners.map((b) => (
          <Link key={b.title} to={b.link} style={{ background: b.image ? `linear-gradient(90deg, ${b.color} 20%, ${b.color}b3 50%, transparent), url("${b.image}") center / cover, ${b.color}` : b.color }} className="flex aspect-[344/193] w-full shrink-0 snap-start items-center px-10 text-white lg:aspect-auto lg:h-[394px] lg:px-14">
            <span className="max-w-md">
              <span className="block text-xl leading-tight font-bold sm:text-3xl lg:text-[40px]">{b.title}</span>
              <span className="mt-2 block text-sm sm:text-lg">{b.subtitle}</span>
              <span className="mt-4 inline-flex rounded-full bg-accent px-5 py-2 text-sm font-bold sm:px-7 sm:py-3 sm:text-lg">{b.button}</span>
            </span>
          </Link>
        ))}
      </Carousel>
    </section>
  );
}
