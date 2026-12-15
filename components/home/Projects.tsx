'use client';

import Headline from '@/components/ui/Headline';
import { ArrowUpRight } from '@/components/ui/Icons';
import { siteConfig } from '@/lib/site';
import { useHome } from './useHome';

const LINKS = {
  blackbelts: 'https://blackbeltv2.vercel.app',
  primalwod: 'https://primalwod.com.br',
  aura: 'https://aura-assistent.vercel.app',
} as const;

function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="pf-chips">
      {items.map((t) => (
        <li className="pf-chip" key={t}>
          {t}
        </li>
      ))}
    </ul>
  );
}

function Visit({ href, label, name }: { href: string; label: string; name: string }) {
  return (
    <a className="pf-tl" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${name}`}>
      <span>{label}</span>
      <ArrowUpRight />
    </a>
  );
}

function Top({ name, status, live }: { name: string; status: string; live: boolean }) {
  return (
    <div className="pf-pj-top">
      <h3 className="pf-pj-name">{name}</h3>
      <span className={`pf-status${live ? '' : ' warn'}`}>{status}</span>
    </div>
  );
}

export default function Projects() {
  const { c } = useHome();
  const p = c.projects;

  return (
    <section id="projetos" className="pf-sec">
      <div className="pf-wrap">
        <div className="pf-sh" data-r="">
          <span className="pf-eyebrow">{p.title}</span>
          <Headline text={p.headline} accent={p.headlineAccent} />
        </div>

        <article className="pf-card pf-pj pf-pj-feat" data-r="">
          <div className="pf-pj-l">
            <Top name="Blackbelts" status={p.live} live />
            <p className="pf-pj-d">{p.blackbelts.description}</p>
            <Tags items={p.blackbelts.tags} />
            <Visit href={LINKS.blackbelts} label={p.visit} name="Blackbelts" />
          </div>
          <div className="pf-pj-r">
            {p.blackbelts.rows.map((r) => (
              <div className="pf-kv" key={r.k}>
                <span className="pf-label">{r.k}</span>
                <span className="pf-v">{r.v}</span>
              </div>
            ))}
          </div>
        </article>

        <div className="pf-g2" data-r="s">
          <article className="pf-card pf-pj pf-pj-card">
            <Top name="PrimalWOD" status={p.live} live />
            <p className="pf-pj-d">{p.primalwod.description}</p>
            <Tags items={p.primalwod.tags} />
            <Visit href={LINKS.primalwod} label={p.visit} name="PrimalWOD" />
          </article>
          <article className="pf-card pf-pj pf-pj-card">
            <Top name="Aura" status={p.inDev} live={false} />
            <p className="pf-pj-d">{p.aura.description}</p>
            <Tags items={p.aura.tags} />
            <Visit href={LINKS.aura} label={p.visit} name="Aura" />
          </article>
        </div>

        <article className="pf-card pf-pj pf-pj-feat" data-r="" style={{ marginTop: 'clamp(14px, 1.6vw, 20px)' }}>
          <div className="pf-pj-l">
            <Top name="Verdor" status={p.verdor.status} live />
            <p className="pf-pj-d">{p.verdor.description}</p>
            <Visit href={siteConfig.links.verdor} label={p.visit} name="Verdor" />
          </div>
          <div className="pf-pj-r">
            {p.verdor.frentes.map((f) => (
              <div className="pf-kv" key={f.name}>
                <a className="pf-label" href={`${siteConfig.links.verdor}${f.path}`} target="_blank" rel="noopener noreferrer">
                  {f.name}
                </a>
                <span className="pf-v">{f.v}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
