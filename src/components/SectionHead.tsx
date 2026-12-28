import { Link } from 'react-router';
import Icon from './Icon';

export default function SectionHead({ title, to }: { title: string; to: string }) {
  return (
    <div className="flex items-end justify-between border-b border-[#ddd]">
      <h2 className="relative pb-3 text-[16px] font-semibold after:absolute after:-bottom-[2px] after:left-0 after:h-1 after:w-10 after:bg-accent sm:text-[20px] sm:font-bold">{title}</h2>
      <Link to={to} className="mb-3 inline-flex items-center gap-2 text-[12px] font-medium tracking-[.7px] text-accent uppercase hover:text-accent-700">View all items <Icon name="arrow-right" className="size-4" /></Link>
    </div>
  );
}
