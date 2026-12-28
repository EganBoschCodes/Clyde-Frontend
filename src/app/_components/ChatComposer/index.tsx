'use client';

import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type DragEvent,
  type FormEvent,
  type KeyboardEvent,
} from 'react';

import { useChatAttachments } from '@/lib/chat/useChatAttachments';

import ChatAttachmentTray from '../ChatAttachmentTray';
import ChatIcon from '../ChatIcon';
import * as S from './styles';

const MAX_TEXTAREA_HEIGHT_PX = 220;
const IMAGE_ACCEPT = 'image/png,image/jpeg,image/webp,image/gif';
const DEFAULT_TIP = 'Paste, drop, or attach screenshots';

interface ChatComposerProps {
  draft: string;
  onDraftChange: (text: string) => void;
  placeholder: string;
  /** Larger box for the new-chat screen */
  isHero?: boolean;
  blockedReason: string | null;
  /** Blocks sending when the reason is shown elsewhere (the login banner) */
  isBlocked?: boolean;
  /** Claude is working; sending queues the message instead */
  isRunning: boolean;
  onSend: (text: string, imagePaths: readonly string[]) => Promise<boolean>;
  onCancel: () => void;
  isCancelling: boolean;
}

function fitHeight(el: HTMLTextAreaElement) {
  el.style.height = 'auto';
  el.style.height = `${Math.min(el.scrollHeight, MAX_TEXTAREA_HEIGHT_PX)}px`;
}

function imageFiles(list: FileList | null): File[] {
  if (!list) return [];
  return Array.from(list).filter(file => file.type.startsWith('image/'));
}

export default function ChatComposer({
  draft,
  onDraftChange,
  placeholder,
  isHero = false,
  blockedReason,
  isBlocked = false,
  isRunning,
  onSend,
  onCancel,
  isCancelling,
}: ChatComposerProps) {
  const [isSending, setIsSending] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const hintId = useId();
  const files = useChatAttachments();

  // Keep the height right when the draft changes from outside (suggestions, clearing after send)
  useLayoutEffect(() => {
    const el = textareaRef.current;
    if (el) fitHeight(el);
  }, [draft]);

  const hasContent = draft.trim().length > 0 || files.readyPaths.length > 0;
  const canSend = !blockedReason && !isBlocked && !isSending && !files.isUploading && !files.hasFailed && hasContent;

  const submit = async () => {
    if (!canSend) return;
    setIsSending(true);
    const isSent = await onSend(draft.trim(), files.readyPaths);
    setIsSending(false);
    if (!isSent) return;
    onDraftChange('');
    files.clear();
  };

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    onDraftChange(e.target.value);
  };

  // Enter sends, Shift+Enter is a newline; ignore Enter while an IME is composing
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
    e.preventDefault();
    void submit();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void submit();
  };

  // Pasted screenshots arrive as files; plain text paste is left alone
  const handlePaste = (e: ClipboardEvent<HTMLTextAreaElement>) => {
    const images = imageFiles(e.clipboardData.files);
    if (images.length === 0) return;
    e.preventDefault();
    files.add(images);
  };

  const handlePickFiles = () => fileInputRef.current?.click();

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    files.add(imageFiles(e.target.files));
    e.target.value = '';
  };

  const handleDragOver = (e: DragEvent<HTMLFormElement>) => {
    if (!e.dataTransfer.types.includes('Files')) return;
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLFormElement>) => {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLFormElement>) => {
    if (!e.dataTransfer.types.includes('Files')) return;
    e.preventDefault();
    setIsDragging(false);
    files.add(imageFiles(e.dataTransfer.files));
    textareaRef.current?.focus();
  };

  const hint = (() => {
    if (isSending) return isRunning ? 'Queueing…' : 'Sending…';
    if (blockedReason) return blockedReason;
    if (files.notice) return files.notice;
    if (files.isUploading) return 'Uploading screenshot…';
    if (files.hasFailed) return 'A screenshot failed to upload. Remove it to send.';
    if (isRunning) return 'Claude is working. Sending now queues your message until it finishes.';
    return null;
  })();
  const isAlert = Boolean(files.notice) || (files.hasFailed && hint !== blockedReason);

  return (
    <S.Form
      onSubmit={handleSubmit}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <S.Box $isHero={isHero} $isDragging={isDragging}>
        <ChatAttachmentTray attachments={files.attachments} onRemove={files.remove} />
        <S.TextArea
          ref={textareaRef}
          value={draft}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          placeholder={placeholder}
          rows={isHero ? 3 : 1}
          $isHero={isHero}
          aria-label="Message"
          aria-describedby={hint ? hintId : undefined}
          enterKeyHint="send"
        />
        <S.Toolbar>
          <S.IconButton type="button" onClick={handlePickFiles} aria-label="Attach screenshots">
            <ChatIcon name="attach" />
          </S.IconButton>
          <input
            ref={fileInputRef}
            type="file"
            accept={IMAGE_ACCEPT}
            multiple
            hidden
            onChange={handleFileInput}
          />
          <S.Hint id={hintId} $isAlert={isAlert} role={isAlert ? 'alert' : undefined}>
            {hint ?? <S.Tip>{DEFAULT_TIP}</S.Tip>}
          </S.Hint>
          {isRunning ? (
            <S.StopButton type="button" onClick={onCancel} disabled={isCancelling} aria-busy={isCancelling}>
              <ChatIcon name="stop" size={16} />
              {isCancelling ? 'Stopping…' : 'Stop'}
            </S.StopButton>
          ) : null}
          <S.SendButton
            type="submit"
            disabled={!canSend}
            aria-busy={isSending}
            aria-label={isRunning ? 'Queue message' : 'Send message'}
          >
            <ChatIcon name="send" />
          </S.SendButton>
        </S.Toolbar>
      </S.Box>
      {isDragging ? <S.DropLabel aria-hidden>Drop screenshots to attach</S.DropLabel> : null}
    </S.Form>
  );
}
