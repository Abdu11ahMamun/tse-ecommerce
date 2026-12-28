import { Link, useParams } from 'react-router';
import { helpPages, policyPages } from '../../lib/mock';
import { pages } from '../../lib/pages';
import NotFound from '../NotFound';

export default function ContentPage() {
  const { slug = '' } = useParams();
  const page = [...helpPages, ...policyPages].find((p) => p.slug === slug);
  if (!page) return <NotFound />;
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-4 flex gap-1.5 text-sm text-stone-500">
        <Link to="/" className="hover:text-accent">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{page.title}</span>
      </nav>
      <h1 className="text-2xl font-bold sm:text-3xl">{page.title}</h1>
      <div className="mt-6 space-y-5 leading-relaxed text-stone-700">
        {pages[slug]?.map((s) => (
          <section key={s.heading ?? s.text}>
            {s.heading && <h2 className="text-lg font-semibold text-stone-900">{s.heading}</h2>}
            <p>{s.text}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
