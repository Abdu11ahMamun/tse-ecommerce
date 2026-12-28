import { shop } from '../lib/mock';

export default function Logo() {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="grid size-[30px] shrink-0 place-items-center rounded-[8px] bg-accent text-[16px] font-bold text-white lg:size-[42px] lg:rounded-[10px] lg:text-[22px]">{shop.name[0]}</span>
      <span className="text-[13px] leading-[0.95] font-bold tracking-tight text-accent uppercase lg:text-[19px]">{shop.name}</span>
    </span>
  );
}
