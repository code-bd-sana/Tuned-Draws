'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { useAuthUser } from '../../../hooks/useAuthHooks';
import { useBasket } from '../../../features/basket/BasketContext';
import { cn } from '../../../lib/utils';
import TunedDrawsBrandLogo from '../../shared/TunedDrawsBrandLogo';

const weddingNavLinks = [
  { label: 'Home', href: '/' },
  { label: 'Competitions', href: '/live-raffles' },
  { label: 'Winners', href: '/winners' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Verified Hosts', href: '/verified-hosts' },
  { label: 'Contact', href: '/contact' },
];

export default function WebsiteNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { data: user } = useAuthUser();
  const { itemCount } = useBasket();
  const onHome = pathname === '/';
  const isActive = (href: string) => pathname === href || (href !== '/' && pathname?.startsWith(href));

  return (
    <>
      <header className="wedding-nav wedding-home-nav fixed inset-x-0 top-0 z-45">
        <div className="container-custom wedding-nav-inner flex h-[68px] items-center justify-between gap-4 lg:h-[76px]">
          <button onClick={() => setMobileMenuOpen(true)} className="wedding-mobile-menu lg:hidden" aria-label="Open navigation menu">
            <Menu className="h-5 w-5" strokeWidth={1.6} />
          </button>
          <TunedDrawsBrandLogo size="md" href="/" className="wedding-nav-logo shrink-0" />
          <nav className="hidden flex-1 items-center justify-center gap-3 lg:flex xl:gap-6">
            {weddingNavLinks.map((link) => (
              <Link key={link.href} href={link.href} className={cn('wedding-nav-link', isActive(link.href) && 'is-active')}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link href="/live-raffles" className="wedding-nav-icon hidden sm:inline-flex" aria-label="Search competitions"><Search className="h-[17px] w-[17px]" strokeWidth={1.5} /></Link>
            <Link href={user ? '/dashboard' : '/login'} className="wedding-nav-icon" aria-label={user ? 'Your dashboard' : 'Log in'}><UserRound className="h-[17px] w-[17px]" strokeWidth={1.5} /></Link>
            <Link href="/basket" className="wedding-nav-icon relative" aria-label={`Shopping basket with ${itemCount} items`}>
              <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.5} />
              {itemCount > 0 && <span className="wedding-basket-count">{itemCount}</span>}
            </Link>
            <Link href="/host/register" className="wedding-start-hosting hidden sm:inline-flex">Start hosting</Link>
          </div>
        </div>
      </header>

      {mobileMenuOpen && <button className="fixed inset-0 z-45 bg-black/45 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} aria-label="Close navigation menu" />}
      <aside className={cn('wedding-mobile-drawer lg:hidden', mobileMenuOpen ? 'translate-x-0' : 'translate-x-full')} inert={!mobileMenuOpen} aria-hidden={!mobileMenuOpen}>
        <div className="flex items-center justify-between border-b border-[#b8843d]/20 pb-5">
          <TunedDrawsBrandLogo size="sm" href="/" />
          <button onClick={() => setMobileMenuOpen(false)} className="wedding-mobile-menu" aria-label="Close navigation menu"><X className="h-5 w-5" /></button>
        </div>
        <nav className="mt-5 flex flex-col">
          {weddingNavLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className={cn('wedding-drawer-link', isActive(link.href) && 'is-active')}>{link.label}</Link>)}
        </nav>
        <Link href={user ? '/dashboard' : '/login'} onClick={() => setMobileMenuOpen(false)} className="wedding-drawer-login">{user ? 'My dashboard' : 'Log in'}</Link>
      </aside>
    </>
  );
}
