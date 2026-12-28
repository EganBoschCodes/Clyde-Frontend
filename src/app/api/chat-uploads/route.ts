import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { IMAGE_EXTENSIONS, MAX_UPLOAD_BYTES } from '@/lib/chat/attachmentFormat';
import { chatUploadDir } from '@/lib/chat/chatUploadDir';
import type { Result } from '@/lib/clyde';

const BAD_REQUEST = 400;
const TOO_LARGE = 413;
const UNSUPPORTED = 415;
const SERVER_ERROR = 500;
const MAX_UPLOAD_MB = MAX_UPLOAD_BYTES / (1024 * 1024);

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function fail(message: string, status: number): Response {
  return Response.json({ error: message }, { status });
}

async function readFile(req: Request): Promise<Result<File>> {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return [null, new Error('Expected a multipart form upload')];
  }
  const file = form.get('file');
  if (!(file instanceof File)) return [null, new Error('Missing file field')];
  return [file, null];
}

async function save(file: File, name: string): Promise<Error | null> {
  const dir = chatUploadDir();
  try {
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
    return null;
  } catch (e) {
    return e instanceof Error ? e : new Error(String(e));
  }
}

// Saves a screenshot for the chat and returns the path Claude reads it from
export async function POST(req: Request): Promise<Response> {
  const [file, readError] = await readFile(req);
  if (readError) return fail(readError.message, BAD_REQUEST);

  const extension = IMAGE_EXTENSIONS[file.type];
  if (!extension) return fail('Only PNG, JPEG, WebP and GIF images can be attached', UNSUPPORTED);
  if (file.size === 0) return fail('The image is empty', BAD_REQUEST);
  if (file.size > MAX_UPLOAD_BYTES) return fail(`Images must be ${MAX_UPLOAD_MB} MB or smaller`, TOO_LARGE);

  const name = `${randomUUID()}.${extension}`;
  const saveError = await save(file, name);
  if (saveError) return fail(`Failed to save the image: ${saveError.message}`, SERVER_ERROR);

  return Response.json({ name, path: path.join(chatUploadDir(), name) }, { status: 201 });
}
