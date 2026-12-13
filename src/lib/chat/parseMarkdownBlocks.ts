export type MarkdownBlock =
  | { kind: 'code'; key: string; text: string }
  | { kind: 'heading'; key: string; text: string }
  | { kind: 'list'; key: string; isOrdered: boolean; items: string[] }
  | { kind: 'paragraph'; key: string; text: string };

const FENCE = /^\s*```/;
const HEADING = /^#{1,6}\s+(.*)$/;
const LIST_ITEM = /^\s*([-*+]|\d+[.)])\s+(.*)$/;
const ORDERED_MARKER = /^\d/;

interface ListMatch {
  isOrdered: boolean;
  text: string;
}

function matchListItem(line: string): ListMatch | null {
  const match = LIST_ITEM.exec(line);
  if (!match) return null;
  return { isOrdered: ORDERED_MARKER.test(match[1] ?? ''), text: match[2] ?? '' };
}

// Small subset of markdown: fenced code, headings, flat lists, and paragraphs
export function parseMarkdownBlocks(source: string): MarkdownBlock[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const blocks: MarkdownBlock[] = [];
  let paragraph: string[] = [];
  let paragraphStart = 0;
  let i = 0;

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    blocks.push({ kind: 'paragraph', key: `p${paragraphStart}`, text: paragraph.join('\n') });
    paragraph = [];
  };

  while (i < lines.length) {
    const line = lines[i] ?? '';

    if (FENCE.test(line)) {
      flushParagraph();
      const start = i;
      const code: string[] = [];
      i += 1;
      while (i < lines.length && !FENCE.test(lines[i] ?? '')) {
        code.push(lines[i] ?? '');
        i += 1;
      }
      i += 1;
      blocks.push({ kind: 'code', key: `c${start}`, text: code.join('\n') });
      continue;
    }

    if (line.trim() === '') {
      flushParagraph();
      i += 1;
      continue;
    }

    const heading = HEADING.exec(line);
    if (heading) {
      flushParagraph();
      blocks.push({ kind: 'heading', key: `h${i}`, text: heading[1] ?? '' });
      i += 1;
      continue;
    }

    const first = matchListItem(line);
    if (first) {
      flushParagraph();
      const start = i;
      const items = [first.text];
      i += 1;
      while (i < lines.length) {
        const next = lines[i] ?? '';
        if (next.trim() === '') break;
        const item = matchListItem(next);
        if (item && item.isOrdered !== first.isOrdered) break;
        if (item) {
          items.push(item.text);
          i += 1;
          continue;
        }
        if (!/^\s/.test(next)) break;
        items[items.length - 1] = `${items[items.length - 1] ?? ''} ${next.trim()}`;
        i += 1;
      }
      blocks.push({ kind: 'list', key: `l${start}`, isOrdered: first.isOrdered, items });
      continue;
    }

    if (paragraph.length === 0) paragraphStart = i;
    paragraph.push(line);
    i += 1;
  }

  flushParagraph();
  return blocks;
}
