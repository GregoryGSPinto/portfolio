'use client';

import { useHome } from './useHome';

export default function Capabilities() {
  const { c } = useHome();

  return (
    <section className="pf-caps" aria-labelledby="capacidades">
      <div className="pf-wrap">
        <h2 id="capacidades" className="pf-sr">{c.capabilities.heading}</h2>
        <div className="pf-g4" data-r="s">
          {c.capabilities.items.map((item, i) => (
            <div className="pf-card pf-cap" key={item.title}>
              <span className="pf-num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="pf-h3">{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
