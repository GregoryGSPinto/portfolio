'use client';

import { siteConfig } from '@/lib/site';
import { useHome } from '@/components/home/useHome';

export default function Footer() {
  const { c } = useHome();
  const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

  return (
    <footer className="pf-ftr">
      <div className="pf-giant" aria-hidden="true">Gregory</div>
      <div className="pf-wrap pf-ftr-b">
        <span>
          {c.footer.left} {c.footer.place}
        </span>
        <nav aria-label={c.footer.links}>
          <a href={siteConfig.links.verdor} {...ext}>Verdor</a>
          <a href={siteConfig.links.linkedin} {...ext}>LinkedIn</a>
          <a href={siteConfig.links.github} {...ext}>GitHub</a>
          <a href={siteConfig.links.repository} {...ext}>{c.footer.source}</a>
        </nav>
      </div>
    </footer>
  );
}
