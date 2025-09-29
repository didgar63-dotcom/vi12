'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header(){ 
  const pathname = usePathname();
  const items = [
    { href: '/didgar-luxury', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#contact', label: 'Contact' }
  ];
  return (
    <header className="site-header">
      <div className="site-brand">Didgar Luxury</div>
      <nav className="site-nav">
        {items.map(i => (
          <Link key={i.href} href={i.href} className={'nav-link' + (pathname === i.href ? ' active' : '')}>
            {i.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
