import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';

export const mdxComponents: MDXComponents = {
  h1: (props) => (
    <h1
      className="text-3xl md:text-4xl font-semibold tracking-tight mt-12 mb-4 text-text-primary"
      {...props}
    />
  ),
  h2: (props) => (
    <h2
      className="text-[26px] md:text-[32px] leading-tight font-semibold mt-14 mb-4 text-text-primary"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="text-xl md:text-[22px] leading-snug font-semibold mt-10 mb-3 text-text-primary"
      {...props}
    />
  ),
  p: (props) => (
    <p
      className="mb-5 text-text-secondary"
      {...props}
    />
  ),
  a: ({ href, children, ...props }) => {
    const isExternal = href?.startsWith('http');
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:text-accent-hover underline underline-offset-2 transition-colors"
          {...props}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href ?? '#'}
        className="text-accent hover:text-accent-hover underline underline-offset-2 transition-colors"
        {...props}
      >
        {children}
      </Link>
    );
  },
  code: (props) => (
    <code
      className="bg-bg-tertiary text-text-primary border border-border-subtle px-1.5 py-0.5 rounded-md text-[0.86em] font-mono"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="bg-bg-secondary border border-border-subtle rounded-xl p-5 overflow-x-auto my-8 text-[13.5px] leading-relaxed font-mono"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="border-l-2 border-accent pl-5 my-8 text-text-primary text-lg"
      {...props}
    />
  ),
  ul: (props) => (
    <ul className="list-disc pl-6 mb-5 space-y-2 text-text-secondary marker:text-accent" {...props} />
  ),
  ol: (props) => (
    <ol className="list-decimal pl-6 mb-5 space-y-2 text-text-secondary marker:text-accent" {...props} />
  ),
  li: (props) => <li className="leading-relaxed" {...props} />,
  hr: () => <hr className="border-border-subtle my-12" />,
  img: (props) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="rounded-xl border border-border-subtle my-8 max-w-full" alt="" {...props} />
  ),
  table: (props) => (
    <div className="overflow-x-auto my-8 rounded-xl border border-border-subtle">
      <table className="w-full text-sm text-left text-text-secondary" {...props} />
    </div>
  ),
  th: (props) => (
    <th className="px-4 py-3 font-semibold text-text-primary border-b border-border-subtle bg-bg-secondary" {...props} />
  ),
  td: (props) => (
    <td className="px-4 py-3 border-b border-border-subtle" {...props} />
  ),
};
