import type { ReactNode } from 'react';
import { curl } from '@/lib/content';

/** Renders the small Markdown subset used in activities: **bold** and [links](https://…). */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    parts.push(plain(text.slice(last, match.index), last > 0));
    parts.push(match[1] ? <strong key={match.index}>{curl(match[1])}</strong> : <a key={match.index} href={match[3]}>{curl(match[2])}</a>);
    last = match.index + match[0].length;
  }
  parts.push(plain(text.slice(last), last > 0));
  return <>{parts}</>;
}

// Text straight after a link or bold phrase can start with an apostrophe, as in "Ramsac's".
const plain = (s: string, follows: boolean) => curl(follows ? s.replace(/^'/, '’') : s);
