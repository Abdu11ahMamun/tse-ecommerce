import { reviews } from '../../lib/products';
import Carousel from '../Carousel';

export default function Reviews() {
  return (
    <section aria-label="What our customers say" className="mx-auto max-w-[1512px] px-3 pt-12 lg:px-4 lg:pt-16">
      <Carousel label="What our customers say">
        {reviews.map((r) => (
          <figure key={r.name} className="flex w-full shrink-0 snap-start flex-col rounded-xl border border-stone-200 bg-white p-6 sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-40px)/3)]">
            <blockquote className="line-clamp-4 text-[15px] leading-relaxed text-[#555]">{r.body}</blockquote>
            <p role="img" aria-label={`${r.rating} out of 5 stars`} className="mt-4 text-lg text-amber-400">{'★'.repeat(r.rating)}<span className="text-stone-300">{'★'.repeat(5 - r.rating)}</span></p>
            <figcaption className="mt-4 flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-accent-50 text-lg font-bold text-accent">{r.name[0]}</span>
              <span className="text-[15px]">{r.name}</span>
            </figcaption>
          </figure>
        ))}
      </Carousel>
    </section>
  );
}
