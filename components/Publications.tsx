import { curl, type Publication } from '@/lib/content';

export function Publications({ items }: { items: Publication[] }) {
  return (
    <div className="pubs">
      {items.map((p) => (
        <details key={p.id} className={`pub t-${p.theme}`}>
          <summary>
            <span className="when">{p.venue}, {p.year}</span>
            <span>
              <span className="title">{curl(p.title)}</span>
              <span className="by small soft">{p.authors}</span>
            </span>
            {p.award && <span className="award">{p.award}</span>}
            <span className="plus" aria-hidden="true" />
          </summary>
          <div className="more">
            <p>{curl(p.summary)}</p>
            <a href={p.url} aria-label={`Read the paper: ${curl(p.title)}`}>Read the paper</a>
          </div>
        </details>
      ))}
    </div>
  );
}
