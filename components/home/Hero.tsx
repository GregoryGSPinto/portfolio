'use client';

import Image from 'next/image';
import { siteConfig } from '@/lib/site';
import Headline from '@/components/ui/Headline';
import { ArrowRight } from '@/components/ui/Icons';
import { useHome } from './useHome';

export default function Hero() {
  const { c } = useHome();
  const h = c.hero;

  return (
    <section id="topo" className="pf-hero">
      <div className="pf-bgfx" aria-hidden="true">
        <div className="pf-gridbg" />
        <div className="pf-glow" />
      </div>
      <div className="pf-wrap pf-enter">
        <div className="pf-who">
          <Image src="/images/gregory-photo.png" alt="" width={52} height={52} sizes="52px" priority />
          <div>
            <b>{h.name}</b>
            <span>{h.role}</span>
          </div>
        </div>
        <Headline as="h1" className="pf-ttl pf-h-xl" text={h.title} accent={h.titleAccent} />
        <div className="pf-hero-b">
          <div>
            <p className="pf-lead">{h.lead}</p>
            <div className="pf-row">
              <a className="pf-bt pf-bt-w" href="#arquitetura">
                {h.primary}
                <ArrowRight />
              </a>
              <a className="pf-bt pf-bt-o" href="#projetos">{h.secondary}</a>
            </div>
          </div>
          <dl className="pf-facts">
            {h.facts.map((f) => (
              <div key={f.label}>
                <dt className="pf-label">{f.label}</dt>
                <dd>
                  {f.value === 'Verdor' ? (
                    <a href={siteConfig.links.verdor} target="_blank" rel="noopener noreferrer">
                      {f.value}
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="pf-horizon" aria-hidden="true" />
      </div>
    </section>
  );
}
