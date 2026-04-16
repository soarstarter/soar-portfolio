import Link from "next/link";
import type { ReactNode } from "react";

function renderInlineMarkdown(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  match = pattern.exec(text);
  while (match) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[2]) {
      nodes.push(<strong key={`${match.index}-strong`}>{match[2]}</strong>);
    } else if (match[3] && match[4]) {
      const href = match[4];
      nodes.push(
        href.startsWith("/") ? (
          <Link
            key={`${match.index}-link`}
            href={href}
            className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
          >
            {match[3]}
          </Link>
        ) : (
          <a
            key={`${match.index}-link`}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
          >
            {match[3]}
          </a>
        ),
      );
    }

    lastIndex = pattern.lastIndex;
    match = pattern.exec(text);
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export function renderRichText(content: string): ReactNode[] {
  return content
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const key = block
        .toLowerCase()
        .replaceAll(/[^a-z0-9]+/g, "-")
        .replaceAll(/^-+|-+$/g, "");

      if (block.startsWith("### ")) {
        return (
          <h2
            key={`heading-${key}`}
            className="mt-10 text-2xl font-semibold tracking-tight"
          >
            {block.slice(4)}
          </h2>
        );
      }

      return (
        <p
          key={`paragraph-${key}`}
          className="text-base leading-8 text-muted-foreground"
        >
          {renderInlineMarkdown(block.replace(/\n/g, " "))}
        </p>
      );
    });
}
