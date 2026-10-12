'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-surface">
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Anchor */}
        <Link
          href="/"
          className="group flex items-center gap-1.5 text-base md:text-lg font-bold tracking-tight text-primary hover:text-accent transition-colors"
          aria-label="Eren Hasan Kasap - Home"
        >
          <span>Eren Hasan Kasap</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent group-hover:scale-125 transition-transform" />
        </Link>

        {/* Right Nav Links & Theme Toggle */}
        <div className="flex items-center gap-2 md:gap-3">
          <ul className="flex items-center gap-1">
            {navLinks.map(({ href, label }) => {
              const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3 md:px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-accent bg-accent/10 font-semibold'
                        : 'text-secondary hover:text-primary hover:bg-surface'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
