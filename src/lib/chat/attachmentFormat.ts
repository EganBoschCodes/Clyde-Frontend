// The chat runner only takes text, so screenshots are saved on the Pi and referenced by path.
// Each one becomes a line like this, which Claude opens with its Read tool.
export const ATTACHMENT_LINE_PREFIX = '[Attached screenshot, open with Read: ';
export const ATTACHMENT_LINE_SUFFIX = ']';

// Upload file names are a UUID plus an image extension; nothing else is ever served
export const UPLOAD_NAME_PATTERN = /^[0-9a-f-]{36}\.(png|jpg|webp|gif)$/;

export const UPLOAD_URL_BASE = '/api/chat-uploads';

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
export const MAX_ATTACHMENTS = 6;

export const IMAGE_EXTENSIONS: Readonly<Record<string, string>> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

export const EXTENSION_TYPES: Readonly<Record<string, string>> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
};
