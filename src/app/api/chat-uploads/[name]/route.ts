import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { EXTENSION_TYPES, UPLOAD_NAME_PATTERN } from '@/lib/chat/attachmentFormat';
import { chatUploadDir } from '@/lib/chat/chatUploadDir';

const NOT_FOUND = 404;
// Names are random UUIDs and files never change once written
const CACHE_CONTROL = 'private, max-age=31536000, immutable';

type RouteCtx = { params: Promise<{ name: string }> };

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function safeRead(file: string): Promise<Buffer | null> {
  try {
    return await readFile(file);
  } catch {
    return null;
  }
}

// Serves a chat screenshot; the strict name pattern keeps requests inside the upload folder
export async function GET(_req: Request, ctx: RouteCtx): Promise<Response> {
  const { name } = await ctx.params;
  const match = UPLOAD_NAME_PATTERN.exec(name);
  const type = match?.[1] ? EXTENSION_TYPES[match[1]] : undefined;
  if (!type) return Response.json({ error: 'Not found' }, { status: NOT_FOUND });

  const data = await safeRead(path.join(chatUploadDir(), name));
  if (!data) return Response.json({ error: 'Not found' }, { status: NOT_FOUND });

  return new Response(new Uint8Array(data), {
    headers: { 'content-type': type, 'cache-control': CACHE_CONTROL, 'x-content-type-options': 'nosniff' },
  });
}
