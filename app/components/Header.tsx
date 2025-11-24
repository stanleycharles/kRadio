'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { name: 'KRKDL', href: '/' },
    { name: 'LIVE', href: '/live' },
    { name: 'TAPE/10', href: '/tape10' },
    { name: 'Shop', href: '/shop' },
  ];

  return (
    <header className="bg-black text-white">
      <nav className="container mx-auto px-4 md:px-8">
        <ul className="flex items-center justify-between md:justify-start md:space-x-12 h-12 md:h-16">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`text-sm md:text-base font-bold tracking-wider hover:opacity-70 transition-opacity ${
                  pathname === item.href ? 'opacity-100' : 'opacity-90'
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
