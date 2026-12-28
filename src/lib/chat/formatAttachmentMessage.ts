import { ATTACHMENT_LINE_PREFIX, ATTACHMENT_LINE_SUFFIX } from './attachmentFormat';

const SINGLE_FALLBACK = 'See the attached screenshot.';
const PLURAL_FALLBACK = 'See the attached screenshots.';

// Text first (the runner titles the chat from the start of the first message), then one line per screenshot
export function formatAttachmentMessage(text: string, paths: readonly string[]): string {
  if (paths.length === 0) return text;
  const body = text || (paths.length === 1 ? SINGLE_FALLBACK : PLURAL_FALLBACK);
  const lines = paths.map(path => `${ATTACHMENT_LINE_PREFIX}${path}${ATTACHMENT_LINE_SUFFIX}`);
  return [body, '', ...lines].join('\n');
}
