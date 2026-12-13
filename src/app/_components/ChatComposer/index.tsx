'use client';

import { useId, useRef, useState, type ChangeEvent, type FormEvent, type KeyboardEvent } from 'react';

import * as S from './styles';

const MAX_TEXTAREA_HEIGHT_PX = 168;

interface ChatComposerProps {
  placeholder: string;
  blockedReason: string | null;
  /** Blocks sending when the reason is shown elsewhere (the login banner) */
  isBlocked?: boolean;
  isRunning: boolean;
  onSend: (text: string) => Promise<boolean>;
  onCancel: () => void;
  isCancelling: boolean;
}

function fitHeight(el: HTMLTextAreaElement) {
  el.style.height = 'auto';
  el.style.height = `${Math.min(el.scrollHeight, MAX_TEXTAREA_HEIGHT_PX)}px`;
}

export default function ChatComposer({
  placeholder,
  blockedReason,
  isBlocked = false,
  isRunning,
  onSend,
  onCancel,
  isCancelling,
}: ChatComposerProps) {
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const hintId = useId();

  const canSend = !blockedReason && !isBlocked && !isSending && draft.trim().length > 0;

  const submit = async () => {
    if (!canSend) return;
    setIsSending(true);
    const isSent = await onSend(draft.trim());
    setIsSending(false);
    if (!isSent) return;
    setDraft('');
    const el = textareaRef.current;
    if (el) el.style.height = 'auto';
  };

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setDraft(e.target.value);
    fitHeight(e.target);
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

  const hint = isSending ? 'Sending…' : blockedReason;

  return (
    <S.Form onSubmit={handleSubmit}>
      {hint ? <S.Hint id={hintId}>{hint}</S.Hint> : null}
      <S.Row>
        <S.TextArea
          ref={textareaRef}
          value={draft}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={1}
          aria-label="Message"
          aria-describedby={hint ? hintId : undefined}
          enterKeyHint="send"
        />
        {isRunning ? (
          <S.ActionButton type="button" $tone="danger" onClick={onCancel} disabled={isCancelling} aria-busy={isCancelling}>
            {isCancelling ? 'Cancelling…' : 'Cancel'}
          </S.ActionButton>
        ) : (
          <S.ActionButton type="submit" $tone="primary" disabled={!canSend} aria-busy={isSending}>
            Send
          </S.ActionButton>
        )}
      </S.Row>
    </S.Form>
  );
}
