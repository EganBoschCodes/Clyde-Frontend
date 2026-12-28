'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { IMAGE_EXTENSIONS, MAX_ATTACHMENTS, MAX_UPLOAD_BYTES } from './attachmentFormat';
import { uploadChatImage } from './uploadChatImage';

export type AttachmentStatus = 'uploading' | 'ready' | 'error';

export interface ChatAttachment {
  id: string;
  /** Object URL for the local preview */
  previewUrl: string;
  fileName: string;
  status: AttachmentStatus;
  /** Absolute path on the Pi, once uploaded */
  path: string | null;
  error: string | null;
}

interface ChatAttachmentsState {
  attachments: ChatAttachment[];
  isUploading: boolean;
  hasFailed: boolean;
  readyPaths: string[];
  /** Why some of the last added files were skipped */
  notice: string | null;
  add: (files: readonly File[]) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const MAX_MB = MAX_UPLOAD_BYTES / (1024 * 1024);

function rejectionReason(file: File): string | null {
  if (!IMAGE_EXTENSIONS[file.type]) return `${file.name || 'That file'} is not a PNG, JPEG, WebP or GIF image.`;
  if (file.size > MAX_UPLOAD_BYTES) return `${file.name || 'That image'} is larger than ${MAX_MB} MB.`;
  return null;
}

// Screenshots for the next message: previews show at once while each file uploads to the Pi
export function useChatAttachments(): ChatAttachmentsState {
  const [attachments, setAttachments] = useState<ChatAttachment[]>([]);
  const [notice, setNotice] = useState<string | null>(null);
  const urlsRef = useRef(new Set<string>());

  useEffect(() => {
    const urls = urlsRef.current;
    return () => {
      for (const url of urls) URL.revokeObjectURL(url);
      urls.clear();
    };
  }, []);

  const patch = useCallback((id: string, update: Partial<ChatAttachment>) => {
    setAttachments(prev => prev.map(item => (item.id === id ? { ...item, ...update } : item)));
  }, []);

  const upload = useCallback(
    async (id: string, file: File) => {
      const [uploaded, error] = await uploadChatImage(file);
      if (error) {
        patch(id, { status: 'error', error: error.message });
        return;
      }
      patch(id, { status: 'ready', path: uploaded.path });
    },
    [patch],
  );

  const add = useCallback(
    (files: readonly File[]) => {
      const room = MAX_ATTACHMENTS - attachments.length;
      const reasons: string[] = [];
      const accepted: File[] = [];
      for (const file of files) {
        const reason = rejectionReason(file);
        if (reason) {
          reasons.push(reason);
          continue;
        }
        if (accepted.length >= room) {
          reasons.push(`Up to ${MAX_ATTACHMENTS} screenshots per message.`);
          break;
        }
        accepted.push(file);
      }
      setNotice(reasons[0] ?? null);
      if (accepted.length === 0) return;

      const added = accepted.map(file => {
        const previewUrl = URL.createObjectURL(file);
        urlsRef.current.add(previewUrl);
        const item: ChatAttachment = {
          id: crypto.randomUUID(),
          previewUrl,
          fileName: file.name,
          status: 'uploading',
          path: null,
          error: null,
        };
        return { item, file };
      });
      setAttachments(prev => [...prev, ...added.map(entry => entry.item)]);
      for (const { item, file } of added) void upload(item.id, file);
    },
    [attachments.length, upload],
  );

  const release = useCallback((items: readonly ChatAttachment[]) => {
    for (const item of items) {
      URL.revokeObjectURL(item.previewUrl);
      urlsRef.current.delete(item.previewUrl);
    }
  }, []);

  const remove = useCallback(
    (id: string) => {
      setNotice(null);
      setAttachments(prev => {
        release(prev.filter(item => item.id === id));
        return prev.filter(item => item.id !== id);
      });
    },
    [release],
  );

  const clear = useCallback(() => {
    setNotice(null);
    setAttachments(prev => {
      release(prev);
      return [];
    });
  }, [release]);

  return {
    attachments,
    isUploading: attachments.some(item => item.status === 'uploading'),
    hasFailed: attachments.some(item => item.status === 'error'),
    readyPaths: attachments.flatMap(item => (item.status === 'ready' && item.path ? [item.path] : [])),
    notice,
    add,
    remove,
    clear,
  };
}
