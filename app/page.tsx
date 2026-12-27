import type { Metadata } from 'next';
import Link from 'next/link';
import { Logos } from '@/components/Logos';
import { PeopleComb } from '@/components/PeopleComb';
import { Picture } from '@/components/Picture';
import { Principles } from '@/components/Principles';
import { Publications } from '@/components/Publications';
import { RichText } from '@/components/RichText';
import { Timeline } from '@/components/Timeline';
import { ValueDial } from '@/components/ValueDial';
import { activities, AGENDA, content, count, funders, inGroup, inTheme, partners, publications, themes } from '@/lib/content';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  const { mission, pathways, spotlight, join } = content;
  const [latest, ...earlier] = activities;
  const newest = Math.max(...publications.map((p) => p.year));
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="copy">
            <h1>Many voices, shared intelligence</h1>
            <p className="lead">The HIVE CAI Lab explores human interactions, values and experiences with conversational AI, at the University of Cambridge.</p>
            <div className="btns">
              <a className="btn" href={AGENDA}>Read our research agenda</a>
              <Link className="btn quiet" href="/join">Join the lab</Link>
            </div>
          </div>
          <ValueDial />
        </div>
      </section>

      <section className="section mission">
        <div className="wrap">
          <h2>{mission.question}</h2>
          <div className="stack">
            {mission.paragraphs.map((p, i) => <p key={i} className={i === 0 ? 'lead' : undefined}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="paths" id="research" aria-label="Research pathways">
        {pathways.map((path) => (
          <div key={path.id} className={`path ${path.id}`}>
            <h2>{path.title.replace('With', 'with')}</h2>
            <p className="lead">{path.description}</p>
            <ul className="themes">
              {themes.filter((t) => t.pathway === path.id).map((t) => (
                <li key={t.id}>
                  <Link href={`/research#f-${t.id}`}>
                    <b>{t.title}</b>
                    <span>{count(inTheme(t.id).length, 'publication')}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="section spot">
        <div className="wrap">
          <Picture id={spotlight.image} sizes="(max-width: 980px) 92vw, 660px" />
          <div className="stack">
            <h2>A toolkit for building value-sensitive chatbots</h2>
            <p className="lead">The Value-Sensitive Conversational Agent (VSCA) Framework gives design teams a practical process for building conversational AI that reflects the values of everyone with a stake in it.</p>
            <p>Against a control prototype, users rated VSCA prototypes 50% better aligned with their creators’ intended values, and 60% better aligned with their own.</p>
            <div className="btns">
              <a className="btn" href={spotlight.url}>Explore the toolkit</a>
              <a className="btn quiet" href={spotlight.paper}>Read the paper</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section joined">
        <div className="wrap">
          <div className="head">
            <h2>Recent publications</h2>
            <Link href="/research">See all {publications.length} publications</Link>
          </div>
          <Publications items={publications.filter((p) => p.year === newest)} />
        </div>
      </section>

      <section className="section crew">
        <div className="wrap">
          <PeopleComb />
          <div className="stack">
            <h2>The people in the HIVE</h2>
            <p className="lead">Dr. Malak Sadek directs the lab, with Dr. Imane Chafi as postdoctoral researcher and lab manager.</p>
            <p>They work with {count(inGroup('student').length, 'MPhil student')}, {count(inGroup('visiting').length, 'visiting researcher')}, and collaborators across the UK, Europe and the US.</p>
            <Link className="btn" href="/people">Meet everyone</Link>
          </div>
        </div>
      </section>

      <section className="section acts" id="activities">
        <div className="wrap">
          <div className="head"><h2>Latest activities</h2></div>
          <div className="latest">
            {latest.photo && <Picture id={latest.photo} sizes="(max-width: 980px) 92vw, 660px" blur />}
            <div className="stack">
              <span className="date">{latest.date}</span>
              <p><RichText text={latest.markdown} /></p>
            </div>
          </div>
          <Timeline items={earlier.slice(0, 4)} />
          <details className="older">
            <summary><span className="plus" aria-hidden="true" />Earlier in 2026</summary>
            <Timeline items={earlier.slice(4)} end />
          </details>
        </div>
      </section>

      <Principles />

      <section className="section join" id="join">
        <div className="wrap">
          <div className="intro">
            <h2>Join the HIVE</h2>
            <div className="stack">
              <p className="lead">{join.intro[1]}</p>
              <div className="btns">
                <Link className="btn" href="/join">See how to join</Link>
                <a className="btn quiet" href={join.collaborate.url}>Email the lab</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section partners">
        <div className="wrap">
          <div className="set"><h2>Our funders</h2><Logos items={funders} four /></div>
          <div className="set"><h2>Where our collaborators work</h2><Logos items={partners} /></div>
        </div>
      </section>
    </>
  );
}
