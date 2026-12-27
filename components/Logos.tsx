import type { Organisation } from '@/lib/content';
import { Picture } from './Picture';

export function Logos({ items, four = false }: { items: Organisation[]; four?: boolean }) {
  return (
    <ul className={four ? 'logos four' : 'logos'}>
      {items.map((o) => (
        <li key={o.id}>
          <a href={o.url}><Picture id={o.logo} alt={o.name} sizes="200px" /></a>
        </li>
      ))}
    </ul>
  );
}
