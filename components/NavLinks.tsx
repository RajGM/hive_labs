'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  ['Research', '/research'],
  ['People', '/people'],
  ['Activities', '/#activities'],
  ['Principles', '/#principles'],
  ['Join', '/join'],
] as const;

export function NavLinks() {
  const path = usePathname();
  return links.map(([label, href]) => (
    <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>
      {label}
    </Link>
  ));
}
