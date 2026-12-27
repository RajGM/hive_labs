import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { Picture } from '@/components/Picture';
import { inGroup } from '@/lib/content';

export const metadata: Metadata = {
  title: 'People',
  description: 'The HIVE CAI Lab team: lab leads, MPhil students, visiting researchers, collaborators, guest speakers and past members.',
  alternates: { canonical: '/people' },
};

const groups = [
  ['Current students', 'student'],
  ['Visiting researchers', 'visiting'],
  ['Collaborators', 'collaborator'],
  ['Guest speakers', 'guest-speaker'],
  ['Previous collaborators and members', 'past'],
] as const;

export default function People() {
  return (
    <>
      <PageHead title="People" intro="The lab’s team in Cambridge, and the researchers we work with elsewhere." />
      <section className="section">
        <div className="wrap">
          <h2 className="sr">Lab leads</h2>
          <div className="leads">
            {inGroup('lead').map((p) => (
              <div key={p.id} className="lead-person" id={p.id}>
                <span className="face"><Picture id={p.photo} alt="" sizes="(max-width: 560px) 112px, 200px" preload /></span>
                <div>
                  <h3><a href={p.url}>{p.name}</a></h3>
                  <p className="soft">{p.role}</p>
                </div>
              </div>
            ))}
          </div>
          {groups.map(([title, group]) => (
            <section key={group} className="group">
              <h2>{title}</h2>
              <ul className="people">
                {inGroup(group).map((p) => (
                  <li key={p.id} className="person" id={p.id}>
                    <a href={p.url}>
                      <span className="face"><Picture id={p.photo} alt="" sizes="84px" /></span>
                      <span>
                        <b>{p.name}</b>
                        <span className="small soft">{p.role}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
