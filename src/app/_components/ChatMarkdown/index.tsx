import { parseInlineMarkdown, type InlineToken } from '@/lib/chat/parseInlineMarkdown';
import { parseMarkdownBlocks, type MarkdownBlock } from '@/lib/chat/parseMarkdownBlocks';

import * as S from './styles';

function renderToken(token: InlineToken) {
  switch (token.kind) {
    case 'text':
      return <span key={token.key}>{token.text}</span>;
    case 'code':
      return <S.InlineCode key={token.key}>{token.text}</S.InlineCode>;
    case 'bold':
      return <strong key={token.key}>{token.text}</strong>;
    case 'italic':
      return <em key={token.key}>{token.text}</em>;
    case 'link':
      return (
        <S.Link key={token.key} href={token.href} target="_blank" rel="noopener noreferrer">
          {token.text}
        </S.Link>
      );
    default: {
      const _exhaustive: never = token;
      throw new Error(`Unhandled inline token: ${String(_exhaustive)}`);
    }
  }
}

function renderInline(text: string) {
  return parseInlineMarkdown(text).map(renderToken);
}

function renderBlock(block: MarkdownBlock) {
  switch (block.kind) {
    case 'code':
      return <S.CodeBlock key={block.key}>{block.text}</S.CodeBlock>;
    case 'heading':
      return <S.Heading key={block.key}>{renderInline(block.text)}</S.Heading>;
    case 'list': {
      const items = block.items.map((item, position) => (
        <li key={`${block.key}-${position}`}>{renderInline(item)}</li>
      ));
      return block.isOrdered ? <S.OrderedList key={block.key}>{items}</S.OrderedList> : <S.List key={block.key}>{items}</S.List>;
    }
    case 'paragraph':
      return <S.Paragraph key={block.key}>{renderInline(block.text)}</S.Paragraph>;
    default: {
      const _exhaustive: never = block;
      throw new Error(`Unhandled markdown block: ${String(_exhaustive)}`);
    }
  }
}

interface ChatMarkdownProps {
  text: string;
}

export default function ChatMarkdown({ text }: ChatMarkdownProps) {
  return <S.Body>{parseMarkdownBlocks(text).map(renderBlock)}</S.Body>;
}
