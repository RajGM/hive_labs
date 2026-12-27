import { unconfirmedPhotos, type Activity } from '@/lib/content';
import { Picture } from './Picture';
import { RichText } from './RichText';

export function Timeline({ items, end = false }: { items: Activity[]; end?: boolean }) {
  return (
    <ol className={end ? 'line end' : 'line'}>
      {items.map((a) => (
        <li key={a.id}>
          <span className="date">{a.date}</span>
          <p><RichText text={a.markdown} /></p>
          {a.photo && !unconfirmedPhotos.has(a.photo) && <Picture id={a.photo} sizes="(max-width: 980px) 320px, 200px" />}
        </li>
      ))}
    </ol>
  );
}
