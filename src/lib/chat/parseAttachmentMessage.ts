import { ATTACHMENT_LINE_PREFIX, ATTACHMENT_LINE_SUFFIX, UPLOAD_NAME_PATTERN } from './attachmentFormat';

interface ParsedMessage {
  text: string;
  /** Upload file names, served from UPLOAD_URL_BASE */
  images: string[];
}

function uploadName(line: string): string | null {
  if (!line.startsWith(ATTACHMENT_LINE_PREFIX) || !line.endsWith(ATTACHMENT_LINE_SUFFIX)) return null;
  const path = line.slice(ATTACHMENT_LINE_PREFIX.length, -ATTACHMENT_LINE_SUFFIX.length);
  const name = path.split('/').at(-1) ?? '';
  return UPLOAD_NAME_PATTERN.test(name) ? name : null;
}

// Splits a sent message back into what the user typed and the screenshots they attached
export function parseAttachmentMessage(message: string): ParsedMessage {
  const images: string[] = [];
  const kept: string[] = [];
  for (const line of message.split('\n')) {
    const name = uploadName(line.trim());
    if (name) {
      images.push(name);
      continue;
    }
    kept.push(line);
  }
  return { text: kept.join('\n').trim(), images };
}
