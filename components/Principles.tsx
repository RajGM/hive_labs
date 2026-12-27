import { content } from '@/lib/content';

const hexagon = (x: number, y: number, r = 140) =>
  `M${x} ${y - r}L${x + 121} ${y - 70}L${x + 121} ${y + 70}L${x} ${y + r}L${x - 121} ${y + 70}L${x - 121} ${y - 70}Z`;

export function Principles() {
  return (
    <section className="section ethos" id="principles">
      <div className="wrap">
        <div className="fig">
          <h2>Lab ethos and principles</h2>
          <svg viewBox="52 6 416 430" role="img" aria-label="Three overlapping hexagons, Technology, Humans and Impact, with the lab where they meet">
            <g fill="#EFD349" fillOpacity=".62" stroke="#000" strokeWidth="3" strokeLinejoin="round">
              <path d={hexagon(260, 150)} />
              <path d={hexagon(178, 292)} />
              <path d={hexagon(342, 292)} />
            </g>
            <g textAnchor="middle">
              <text x="260" y="118">Technology</text>
              <text x="139" y="336">Humans</text>
              <text x="381" y="336">Impact</text>
            </g>
            <path d="M231 243H289" stroke="#000" strokeWidth="4" />
            <circle cx="247" cy="243" r="9" />
            <circle cx="273" cy="243" r="9" />
          </svg>
        </div>
        <div className="values">
          {content.principles.map((p) => (
            <div key={p.id}>
              <h3>{p.title}</h3>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
