'use client';

import Headline from '@/components/ui/Headline';
import { useHome } from './useHome';

export default function Decisions() {
  const { c } = useHome();
  const d = c.adr;

  return (
    <section id="decisoes" className="pf-sec">
      <div className="pf-wrap">
        <div className="pf-sh-row" data-r="">
          <div className="pf-sh">
            <span className="pf-eyebrow">{d.eyebrow}</span>
            <Headline text={d.title} accent={d.titleAccent} />
          </div>
          <p className="pf-lead">{d.lead}</p>
        </div>
        <div className="pf-adrs">
          {d.items.map((item) => (
            <article className="pf-adr" key={item.id} data-r="">
              <div>
                <span className="pf-num">{item.id}</span>
                <h3>{item.title}</h3>
              </div>
              <div>
                <div className="pf-kv">
                  <span className="pf-label">{d.labels.context}</span>
                  <span className="pf-v">{item.context}</span>
                </div>
                <div className="pf-kv">
                  <span className="pf-label">{d.labels.decision}</span>
                  <div className="pf-v">
                    {item.decision}
                    {item.id === 'ADR-04' ? (
                      <ul className="pf-lv" aria-label={d.levelsLabel}>
                        {d.levels.map((l) => (
                          <li key={l.id}>
                            <b>{l.id}</b>
                            <span>{l.name}</span>
                            <span>{l.scope}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
                <div className="pf-kv">
                  <span className="pf-label">{d.labels.consequence}</span>
                  <span className="pf-v">{item.consequence}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
