import { inGroup, type Person } from '@/lib/content';
import { Picture } from './Picture';

/** Current members as a honeycomb. The two leads sit in the middle row.
 * Plain links on purpose: a full page load lets CSS :target highlight the person. */
export function PeopleComb() {
  const [director, manager] = inGroup('lead');
  const rest = [...inGroup('student'), ...inGroup('visiting')];
  const rows: Person[][] = [rest.slice(0, 5), [rest[5], director, manager, rest[6]], rest.slice(7)];
  return (
    <div className="comb">
      {rows.map((row, i) => (
        <ul key={i}>
          {row.filter(Boolean).map((p) => (
            <li key={p.id}>
              <a href={`/people#${p.id}`}>
                <Picture id={p.photo} alt="" sizes="(max-width: 980px) 19vw, 142px" />
                <span>{p.name}</span>
              </a>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
