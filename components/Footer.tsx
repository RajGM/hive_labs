import { content } from '@/lib/content';

export function Footer() {
  const { meta, footerLinks } = content;
  return (
    <footer className="foot">
      <div className="wrap">
        <div>
          <b>HIVE CAI Lab</b>
          <p>Human Interactions, Values and Experiences with Conversational AI Lab, Centre for Human-Inspired AI (CHIA), University of Cambridge</p>
        </div>
        <div>
          <p>{meta.address}</p>
          <ul>
            <li><a href={`mailto:${meta.email}`}>{meta.email}</a></li>
            <li><a href={meta.linkedin}>LinkedIn</a></li>
            <li><a href={meta.scholar}>Google Scholar</a></li>
          </ul>
        </div>
        <ul className="small">
          {footerLinks.map((l) => (
            <li key={l.url}><a href={l.url}>{l.label}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
