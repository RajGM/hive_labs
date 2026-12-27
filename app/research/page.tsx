import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { Publications } from '@/components/Publications';
import { ThemeFromAddress } from '@/components/ThemeFromAddress';
import { AGENDA, content, publications, themes } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Research',
  description: 'Publications and research plans from the HIVE CAI Lab on AI literacy, user impact, practitioners’ work with values, value visualisation and co-design.',
  alternates: { canonical: '/research' },
};

const short: Record<string, string> = {
  literacy: 'AI literacy & agency',
  impacts: 'Impacts on users',
  practitioners: 'Practitioners’ work',
  'value-visualisation': 'Value visualisation',
  'co-design': 'Co-design',
};

export default function Research() {
  return (
    <>
      <PageHead title="Research" intro="We study how people live with the values in conversational AI, and how those values get shaped by the people who build it." />
      <section className="section">
        <div className="wrap">
          <h2 className="sr">Publications</h2>
          <fieldset className="filter">
            <legend className="sr">Filter publications by theme</legend>
            <div className="chips">
              <label><input type="radio" name="theme" id="f-all" defaultChecked /><span>All {publications.length}</span></label>
              {themes.map((t) => (
                <label key={t.id}><input type="radio" name="theme" id={`f-${t.id}`} /><span>{short[t.id] ?? t.title}</span></label>
              ))}
            </div>
            <Publications items={publications} />
          </fieldset>
          <ThemeFromAddress />
        </div>
      </section>
      <section className="section next">
        <div className="wrap">
          <div className="head">
            <h2>What we are working on next</h2>
            <a href={AGENDA}>Read our research agenda</a>
          </div>
          <ul>
            {content.futureAgenda.map((f) => (
              <li key={f.id}>
                <h3>{themes.find((t) => t.id === f.theme)?.title}</h3>
                <div className="stack">
                  <p className="lead">{f.summary}</p>
                  <p className="small soft">{f.investigators}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
