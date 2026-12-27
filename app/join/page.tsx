import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PageHead } from '@/components/PageHead';
import { content } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Join',
  description: 'How to join or work with the HIVE CAI Lab: research collaborations, visiting and postdoctoral positions, and the MPhil and PhD in Human-Inspired AI at Cambridge.',
  alternates: { canonical: '/join' },
};

function Route({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="route">
      <h3>{title}</h3>
      <div className="stack">{children}</div>
    </div>
  );
}

export default function Join() {
  const { join } = content;
  return (
    <>
      <PageHead title="Join the HIVE" intro={join.intro[1]} />
      <section className="section join">
        <div className="wrap">
          <div className="intro">
            <h2>Who we are looking for</h2>
            <div className="stack">
              <p className="lead">{join.intro[2]}</p>
              <p>We are currently only accepting students and visiting researchers who are funded through the University of Cambridge through existing fellowships and scholarships, or are self-funding. We cannot answer every email, and we check them in batches.</p>
            </div>
          </div>
          <Route title="Collaborate on research">
            <p>{join.collaborate.text}</p>
            <a className="btn" href={join.collaborate.url}>Email the lab</a>
          </Route>
          <Route title="Visit, or join as a postdoc">
            <p>For visiting researcher and student opportunities, as well as postdoctoral positions, contact the lab directly using the form.</p>
            <a className="btn" href={join.form}>Open the contact form</a>
          </Route>
          {join.courses.map((c) => (
            <Route key={c.id} title={c.title}>
              <p>{c.summary}</p>
              {c.details.map((d) => <p key={d}>{d}</p>)}
              <p>Please apply through the University, not by contacting the lab.</p>
              <a className="btn" href={c.url}>View the {c.id === 'phd' ? 'PhD' : 'MPhil'} course page</a>
            </Route>
          ))}
        </div>
      </section>
    </>
  );
}
