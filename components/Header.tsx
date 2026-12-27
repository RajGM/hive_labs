import Link from 'next/link';
import { MobileMenu } from './MobileMenu';
import { NavLinks } from './NavLinks';
import { Picture } from './Picture';

export function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="HIVE CAI Lab home">
          <Picture id="logo-mark" className="mark" alt="" sizes="48px" preload />
          <Picture id="logo-wordmark" className="word" alt="" sizes="100px" preload />
        </Link>
        <nav className="nav" aria-label="Main">
          <NavLinks />
        </nav>
        <div className="parents">
          <a href="https://www.chia.cam.ac.uk/"><Picture id="logo-chia" className="chia" sizes="64px" /></a>
          <a href="https://www.cam.ac.uk/"><Picture id="logo-cambridge" className="cam" sizes="170px" /></a>
        </div>
        <MobileMenu>
          <NavLinks />
        </MobileMenu>
      </div>
    </header>
  );
}
