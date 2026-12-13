import type { ElementType } from 'react';

interface Props {
  /** Full sentence, exactly as written in the copy. */
  text: string;
  /** Part of `text` rendered in the italic serif accent (Instrument Serif, gold). */
  accent?: string;
  as?: ElementType;
  className?: string;
  id?: string;
}

/** Headline with one accent phrase, the signature of the Verdor design system. */
export default function Headline({ text, accent, as: Tag = 'h2', className = 'pf-ttl pf-h-lg', id }: Props) {
  const at = accent ? text.lastIndexOf(accent) : -1;
  if (!accent || at < 0) {
    return <Tag id={id} className={className}>{text}</Tag>;
  }
  return (
    <Tag id={id} className={className}>
      {text.slice(0, at)}
      <em className="pf-ac">{accent}</em>
      {text.slice(at + accent.length)}
    </Tag>
  );
}
