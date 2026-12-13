'use client';

import Link from 'next/link';
import Headline from '@/components/ui/Headline';
import { ArrowRight } from '@/components/ui/Icons';
import { useHome } from './useHome';

export interface PostTeaser {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
}

export default function Writing({ posts }: { posts: { pt: PostTeaser[]; en: PostTeaser[] } }) {
  const { c, lang } = useHome();
  const post = posts[lang][0];
  if (!post) return null;

  const minutes = post.readingTime.match(/\d+/)?.[0];
  // UTC on purpose: the server and every browser timezone must print the same day (React #418).
  const date = new Date(post.date).toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <section id="escrita" className="pf-sec">
      <div className="pf-wrap">
        <div className="pf-sh" data-r="">
          <span className="pf-eyebrow">{c.writing.title}</span>
          <Headline text={c.writing.lead} accent={c.writing.leadAccent} className="pf-ttl pf-h-md" />
        </div>
        <article className="pf-card pf-post" data-r="">
          <div className="pf-post-main">
            <span className="pf-label">
              <time dateTime={post.date}>{date}</time>
              {minutes ? ` · ${minutes} ${c.writing.minRead}` : null}
            </span>
            <h3>{post.title}</h3>
            <p>{post.description}</p>
          </div>
          <Link className="pf-bt pf-bt-o" href={`/blog/${post.slug}`}>
            {c.writing.read}
            <ArrowRight />
          </Link>
        </article>
      </div>
    </section>
  );
}
