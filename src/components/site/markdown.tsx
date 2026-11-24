import type { ReactNode } from "react";
import Link from "next/link";

/**
 * Small, dependency-free Markdown renderer that outputs React elements only
 * (never raw HTML), so editor content cannot inject scripts.
 */

function safeHref(href: string) {
  const value = href.trim();
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  if (/^https?:\/\//i.test(value) || /^mailto:/i.test(value) || /^tel:/i.test(value)) return value;
  return null;
}

function safeImage(src: string) {
  const value = src.trim();
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  if (/^https:\/\//i.test(value)) return value;
  return null;
}

const inlinePattern = /(\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\))/g;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let index = 0;
  for (const match of text.matchAll(inlinePattern)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    const key = `${keyPrefix}-${index++}`;
    if (match[2]) nodes.push(<strong key={key}>{match[2]}</strong>);
    else if (match[3]) nodes.push(<em key={key}>{match[3]}</em>);
    else if (match[4]) {
      const href = safeHref(match[5]);
      if (!href) nodes.push(match[4]);
      else if (href.startsWith("/")) nodes.push(<Link key={key} href={href}>{match[4]}</Link>);
      else nodes.push(<a key={key} href={href} rel="noopener noreferrer">{match[4]}</a>);
    }
    last = start + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const k = `b${key++}`;

    const heading = /^(#{1,4})\s+(.*)$/.exec(line);
    if (heading) {
      // Page already has an <h1>; so "#" and "##" both become h2.
      const level = Math.min(Math.max(heading[1].length, 2), 4);
      const Tag = `h${level}` as "h2" | "h3" | "h4";
      blocks.push(<Tag key={k}>{renderInline(heading[2], k)}</Tag>);
      i++;
      continue;
    }

    const image = /^!\[([^\]]*)\]\(([^)\s]+)\)\s*$/.exec(line.trim());
    if (image) {
      const src = safeImage(image[2]);
      if (src) {
        blocks.push(
          <figure key={k}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={image[1]} loading="lazy" style={{ width: "100%", height: "auto" }} />
            {image[1] ? <figcaption>{image[1]}</figcaption> : null}
          </figure>,
        );
      }
      i++;
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*]\s+/, ""));
      blocks.push(<ul key={k}>{items.map((item, n) => <li key={n}>{renderInline(item, `${k}-${n}`)}</li>)}</ul>);
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+\.\s+/, ""));
      blocks.push(<ol key={k}>{items.map((item, n) => <li key={n}>{renderInline(item, `${k}-${n}`)}</li>)}</ol>);
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quote: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) quote.push(lines[i++].replace(/^>\s?/, ""));
      blocks.push(<blockquote key={k}>{renderInline(quote.join(" "), k)}</blockquote>);
      continue;
    }

    const paragraph: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4}\s|\s*[-*]\s+|\s*\d+\.\s+|>\s?|!\[)/.test(lines[i])
    ) paragraph.push(lines[i++].trim());
    if (!paragraph.length) { i++; continue; }
    blocks.push(<p key={k}>{renderInline(paragraph.join(" "), k)}</p>);
  }

  return <>{blocks}</>;
}
