'use client';

import type { ChatAttachment } from '@/lib/chat/useChatAttachments';

import ChatIcon from '../ChatIcon';
import * as S from './styles';

interface ChatAttachmentTrayProps {
  attachments: readonly ChatAttachment[];
  onRemove: (id: string) => void;
}

function statusLabel(item: ChatAttachment): string {
  if (item.status === 'uploading') return 'Uploading…';
  if (item.status === 'error') return 'Failed';
  return '';
}

export default function ChatAttachmentTray({ attachments, onRemove }: ChatAttachmentTrayProps) {
  if (attachments.length === 0) return null;

  const renderItem = (item: ChatAttachment, index: number) => {
    const handleRemove = () => onRemove(item.id);
    const label = item.fileName || `Screenshot ${index + 1}`;
    const status = statusLabel(item);
    return (
      <S.Item key={item.id} $status={item.status} title={item.error ?? label}>
        <S.Thumb src={item.previewUrl} alt={label} />
        {status ? <S.Status $status={item.status}>{status}</S.Status> : null}
        <S.Remove type="button" onClick={handleRemove} aria-label={`Remove ${label}`}>
          <ChatIcon name="close" size={14} />
        </S.Remove>
      </S.Item>
    );
  };

  return (
    <S.Tray role="list" aria-label="Attached screenshots">
      {attachments.map(renderItem)}
    </S.Tray>
  );
}
