import { useState } from 'react';

// A photo that falls back to a letter when it cannot be loaded.
export default function Photo({ src, name, className = 'size-full object-cover' }: { src?: string; name: string; className?: string }) {
  const [failed, setFailed] = useState('');
  if (src && failed !== src) return <img src={src} alt="" loading="lazy" onError={() => setFailed(src)} className={className} />;
  return <>{name[0]}</>;
}
