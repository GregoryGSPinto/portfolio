'use client';

import { siteConfig } from '@/lib/site';
import Headline from '@/components/ui/Headline';
import { ArrowRight, ArrowUpRight } from '@/components/ui/Icons';
import { useHome } from './useHome';

export default function Contact() {
  const { c } = useHome();
  const whatsapp = `${siteConfig.links.whatsapp}?text=${encodeURIComponent(c.contact.whatsappText)}`;
  const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

  return (
    <section id="contato" className="pf-sec">
      <div className="pf-wrap">
        <div className="pf-cta" data-r="">
          <div className="pf-gridbg" aria-hidden="true" />
          <span className="pf-eyebrow">{c.contact.eyebrow}</span>
          <Headline text={c.contact.title} accent={c.contact.titleAccent} />
          <div className="pf-row">
            <a className="pf-bt pf-bt-w" href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
              <ArrowRight />
            </a>
            <a className="pf-bt pf-bt-o" href={whatsapp} {...ext}>
              WhatsApp <ArrowUpRight size={15} />
            </a>
            <a className="pf-bt pf-bt-o" href={siteConfig.links.linkedin} {...ext}>
              LinkedIn <ArrowUpRight size={15} />
            </a>
            <a className="pf-bt pf-bt-o" href={siteConfig.links.github} {...ext}>
              GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
