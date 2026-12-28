import type { Result } from '@/lib/clyde';

import { UPLOAD_URL_BASE } from './attachmentFormat';

export interface UploadedImage {
  /** File name, served from UPLOAD_URL_BASE */
  name: string;
  /** Absolute path on the Pi, which Claude opens with Read */
  path: string;
}

function isUploadedImage(body: unknown): body is UploadedImage {
  if (typeof body !== 'object' || body === null) return false;
  return 'name' in body && typeof body.name === 'string' && 'path' in body && typeof body.path === 'string';
}

function errorDetail(body: unknown): string | null {
  if (typeof body !== 'object' || body === null || !('error' in body)) return null;
  return typeof body.error === 'string' ? body.error : null;
}

export async function uploadChatImage(file: File): Promise<Result<UploadedImage>> {
  const form = new FormData();
  form.append('file', file);

  let res: Response;
  try {
    res = await fetch(UPLOAD_URL_BASE, { method: 'POST', body: form });
  } catch {
    return [null, new Error('Upload failed: the site is not reachable')];
  }

  const body: unknown = await res.json().catch(() => null);
  if (!res.ok) return [null, new Error(errorDetail(body) ?? `Upload failed with HTTP ${res.status}`)];
  if (!isUploadedImage(body)) return [null, new Error('Upload failed: unexpected response')];
  return [body, null];
}
