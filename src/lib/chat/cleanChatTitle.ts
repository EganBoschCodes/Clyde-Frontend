const UNTITLED = 'Untitled chat';
// The runner titles a chat from its first message, which may run into a (possibly truncated) attachment line
const ATTACHMENT_TAIL = /\s*\[Attached screenshot.*$/;

export function cleanChatTitle(title: string): string {
  const cleaned = title.replace(ATTACHMENT_TAIL, '').trim();
  return cleaned || UNTITLED;
}
