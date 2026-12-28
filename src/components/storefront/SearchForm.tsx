import { useNavigate } from 'react-router';
import Icon from '../Icon';

export default function SearchForm({ className = '' }: { className?: string }) {
  const navigate = useNavigate();
  return (
    <form
      role="search"
      className={`relative ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        const q = new FormData(e.currentTarget).get('q') as string;
        navigate(`/search?q=${encodeURIComponent(q)}`);
      }}
    >
      <input name="q" type="search" aria-label="Search products" placeholder="Search in..." className="h-[46px] w-full rounded-lg border border-transparent bg-[#f4f4f4] py-2 pr-11 pl-4 text-sm text-[#232930] placeholder:text-[#232930] focus:border-accent focus:bg-white focus:outline-none" />
      <button type="submit" aria-label="Search" className="absolute top-1/2 right-3 -translate-y-1/2 text-[#232930]">
        <Icon name="search" className="size-6" />
      </button>
    </form>
  );
}
