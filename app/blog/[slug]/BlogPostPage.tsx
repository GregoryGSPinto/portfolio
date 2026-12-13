'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArticleJsonLd } from '@/components/seo/JsonLd';
import { useLang } from '@/context/LangContext';
import { absoluteUrl } from '@/lib/site';
import type { BlogPost } from '@/lib/blog';

interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface Props {
  post: Omit<BlogPost, 'content'>;
  slug: string;
  toc: TocItem[];
  children: ReactNode;
  prevPost: { slug: string; title: string } | null;
  nextPost: { slug: string; title: string } | null;
}

export default function BlogPostPage({
  post,
  slug,
  toc,
  children,
  prevPost,
  nextPost,
}: Props) {
  const { lang } = useLang();

  const back = lang === 'pt' ? 'Voltar ao início' : 'Back to home';
  const date = new Date(post.date).toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <main id="main-content" className="pf-art">
      <ArticleJsonLd
        headline={post.title}
        description={post.description}
        url={absoluteUrl(`/blog/${slug}`)}
        datePublished={post.date}
        keywords={post.tags}
      />

      <header className="pf-art-hd">
        <div className="pf-bgfx" aria-hidden="true">
          <div className="pf-gridbg" />
          <div className="pf-glow" />
        </div>
        <div className="pf-wrap pf-enter">
          <Link href="/#escrita" className="pf-tl pf-art-back">
            <span aria-hidden="true" className="pf-art-arrow">&larr;</span>
            <span>{back}</span>
          </Link>
          <span className="pf-eyebrow">
            <time dateTime={post.date}>{date}</time>&nbsp;·&nbsp;{post.readingTime}
          </span>
          <h1 className="pf-ttl pf-h-lg">{post.title}</h1>
          <p className="pf-lead">{post.description}</p>
          <ul className="pf-chips">
            {post.tags.map((tag) => (
              <li key={tag} className="pf-chip">
                {tag}
              </li>
            ))}
          </ul>
          {post.project ? (
            <Link href="/#projetos" className="pf-tl">
              <span>{lang === 'pt' ? 'Ver projeto relacionado' : 'View related project'}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          ) : null}
        </div>
      </header>

      <div className="pf-wrap pf-art-body">
        {toc.length > 0 ? (
          <aside className="pf-toc">
            <h2 className="pf-label">{lang === 'pt' ? 'Nesta página' : 'On this page'}</h2>
            <nav>
              {toc.map((item) => (
                <a key={item.id} href={`#${item.id}`} className={item.level === 3 ? 'l3' : undefined}>
                  {item.text}
                </a>
              ))}
            </nav>
          </aside>
        ) : null}

        <article className="pf-art-main">
          <div className="prose-custom">{children}</div>

          {prevPost || nextPost ? (
            <nav className="pf-art-pn">
              {prevPost ? (
                <Link href={`/blog/${prevPost.slug}`} className="pf-card">
                  <span className="pf-label">{lang === 'pt' ? 'Anterior' : 'Previous'}</span>
                  <b>&larr; {prevPost.title}</b>
                </Link>
              ) : (
                <div />
              )}
              {nextPost ? (
                <Link href={`/blog/${nextPost.slug}`} className="pf-card" style={{ textAlign: 'right' }}>
                  <span className="pf-label">{lang === 'pt' ? 'Próximo' : 'Next'}</span>
                  <b>{nextPost.title} &rarr;</b>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          ) : null}

          <Link href="/#escrita" className="pf-bt pf-bt-o pf-art-end">
            &larr; {back}
          </Link>
        </article>
      </div>
    </main>
  );
}
