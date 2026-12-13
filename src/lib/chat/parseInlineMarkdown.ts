export type InlineToken =
  | { kind: 'text'; key: string; text: string }
  | { kind: 'code'; key: string; text: string }
  | { kind: 'bold'; key: string; text: string }
  | { kind: 'italic'; key: string; text: string }
  | { kind: 'link'; key: string; text: string; href: string };

// Groups: 1 code, 2 bold, 3+4 [label](url), 5 italic, 6 bare url
const INLINE =
  /`([^`\n]+)`|\*\*([^*\n]+)\*\*|\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|\*([^*\s][^*\n]*?)\*|(https?:\/\/[^\s<>()]*[^\s<>().,;:!?'"])/g;

function tokenFor(match: RegExpExecArray, key: string): InlineToken {
  const [, code, bold, label, href, italic, url] = match;
  if (code !== undefined) return { kind: 'code', key, text: code };
  if (bold !== undefined) return { kind: 'bold', key, text: bold };
  if (label !== undefined && href !== undefined) return { kind: 'link', key, text: label, href };
  if (italic !== undefined) return { kind: 'italic', key, text: italic };
  if (url !== undefined) return { kind: 'link', key, text: url, href: url };
  return { kind: 'text', key, text: match[0] };
}

// Only http(s) links are produced, and everything renders as React text, so no HTML is ever injected
export function parseInlineMarkdown(text: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  let cursor = 0;

  for (const match of text.matchAll(INLINE)) {
    const start = match.index ?? 0;
    if (start > cursor) tokens.push({ kind: 'text', key: `t${cursor}`, text: text.slice(cursor, start) });
    tokens.push(tokenFor(match, `m${start}`));
    cursor = start + match[0].length;
  }

  if (cursor < text.length) tokens.push({ kind: 'text', key: `t${cursor}`, text: text.slice(cursor) });
  return tokens;
}
