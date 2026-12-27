import Link from 'next/link';
import { PageHead } from '@/components/PageHead';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <PageHead title="Page not found" intro="This address does not match a page on the site. It may have moved, or the link may have a typo." />
      <section className="section">
        <div className="wrap btns">
          <Link className="btn" href="/">Go to the home page</Link>
          <Link className="btn quiet" href="/research">See our research</Link>
        </div>
      </section>
    </>
  );
}
