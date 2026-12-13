'use client';

import Image from 'next/image';
import { siteConfig } from '@/lib/site';
import Headline from '@/components/ui/Headline';
import { ArrowUpRight } from '@/components/ui/Icons';
import { useHome } from './useHome';

export default function About() {
  const { c } = useHome();
  const a = c.about;

  return (
    <section id="sobre" className="pf-sec">
      <div className="pf-wrap pf-split">
        <div className="pf-about-l pf-sticky" data-r="">
          <span className="pf-eyebrow">{a.eyebrow}</span>
          <Headline text={a.title} accent={a.titleAccent} />
        </div>
        <div data-r="">
          <div className="pf-about-l">
            <p className="pf-big">{a.p1}</p>
            <p className="pf-lead">{a.p2}</p>
          </div>
          <div className="pf-portrait" style={{ marginTop: 'clamp(40px, 5vw, 64px)' }}>
            <Image src="/images/gregory-photo.png" alt={a.photoAlt} width={96} height={96} sizes="96px" />
            <div>
              <b className="pf-h3">{c.hero.name}</b>
              <p className="pf-small">{c.hero.role}</p>
            </div>
          </div>
          <div className="pf-tline">
            {a.timeline.map((t) => (
              <div key={t.name}>
                <div>
                  <b>
                    {t.name === 'Verdor' ? (
                      <a href={siteConfig.links.verdor} target="_blank" rel="noopener noreferrer">
                        {t.name}
                        <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      t.name
                    )}
                  </b>
                  <span>{t.role}</span>
                </div>
                {t.note ? <span className="pf-status">{t.note}</span> : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
