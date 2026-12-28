import path from 'node:path';

// Server only. The site runs from the Clyde-Frontend folder, which sits inside the chat runner's
// working directory, so Claude can Read files saved here. Gitignored.
export function chatUploadDir(): string {
  // Runtime-only path; the ignore comment stops Turbopack tracing the whole project into the build
  return process.env['CHAT_UPLOAD_DIR'] ?? path.join(/*turbopackIgnore: true*/ process.cwd(), '.chat-uploads');
}
