'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLang } from '@/context/LangContext';
import { useHome } from '@/components/home/useHome';
import { ArrowRight, Monogram } from '@/components/ui/Icons';

// Marks the nav item of the section currently in view. Starts empty so server and client markup match.
// Only calls setState when the active section actually changes.
function useActiveSection(ids: readonly string[], enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;
    let last: string | null | undefined;
    const pick = () => {
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id;
      if (current !== last) {
        last = current;
        setActive(current);
      }
    };
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        pick();
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    pick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids, enabled]);
  return enabled ? active : null;
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
    </svg>
  );
}

export default function Navbar() {
  const { toggleLang } = useLang();
  const { c } = useHome();
  const path = usePathname();
  const onHome = path === '/';
  const ids = useMemo(() => c.nav.links.map((l) => l.id), [c.nav.links]);
  const active = useActiveSection(ids, onHome);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // Close the drawer when the route changes.
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      burgerRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // On the home page a plain fragment link scrolls natively (no router transition, cheap click).
  // Elsewhere it goes through the router to the home page.
  const sectionLink = (id: string, children: React.ReactNode, className?: string, onClick?: () => void) =>
    onHome ? (
      <a key={id} href={`#${id}`} className={className} aria-current={active === id ? 'true' : undefined} onClick={onClick}>
        {children}
      </a>
    ) : (
      <Link key={id} href={`/#${id}`} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  const close = () => setOpen(false);

  return (
    <header className={`pf-hdr${open ? ' open' : ''}`}>
      <div className="pf-wrap">
        <Link href="/" className="pf-brand" aria-label={c.nav.home}>
          <Monogram />
          <span>{c.hero.name}</span>
        </Link>

        <nav aria-label={c.nav.label} className="pf-nav">
          {c.nav.links.map((l) => sectionLink(l.id, l.label))}
        </nav>

        <div className="pf-hdr-r">
          <button type="button" className="pf-ib" onClick={toggleLang} aria-label={c.nav.switchLang}>
            <span aria-hidden="true">{c.nav.langShort}</span>
          </button>
          {sectionLink(
            'contato',
            <>
              {c.nav.cta}
              <ArrowRight size={15} />
            </>,
            'pf-bt pf-bt-w pf-bt-sm',
          )}
          <button
            ref={burgerRef}
            type="button"
            className="pf-ib pf-burger"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="pf-drawer"
            aria-label={open ? c.nav.closeMenu : c.nav.openMenu}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {open ? (
        <div id="pf-drawer" className="pf-drawer">
          <div className="pf-wrap">
            <nav aria-label={c.nav.sectionsLabel}>
              {c.nav.links.map((l) =>
                sectionLink(
                  l.id,
                  <>
                    {l.label}
                    <ArrowRight size={18} />
                  </>,
                  undefined,
                  close,
                ),
              )}
            </nav>
            {sectionLink(
              'contato',
              <>
                {c.nav.cta}
                <ArrowRight size={15} />
              </>,
              'pf-bt pf-bt-w',
              close,
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
