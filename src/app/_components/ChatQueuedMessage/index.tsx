import ChatIcon from '../ChatIcon';
import * as S from './styles';

interface ChatQueuedMessageProps {
  text: string;
  imageCount: number;
  /** Claude is still working, so the message waits; otherwise it can be sent by hand */
  isWaiting: boolean;
  isSending: boolean;
  onSendNow: () => void;
  onRemove: () => void;
}

function imageLabel(count: number): string | null {
  if (count === 0) return null;
  return count === 1 ? '1 screenshot' : `${count} screenshots`;
}

// A follow-up typed while Claude was working; it sends itself when the run finishes
export default function ChatQueuedMessage({
  text,
  imageCount,
  isWaiting,
  isSending,
  onSendNow,
  onRemove,
}: ChatQueuedMessageProps) {
  const images = imageLabel(imageCount);
  const status = isSending ? 'Sending…' : isWaiting ? 'Queued · sends when Claude finishes' : 'Queued · not sent';

  return (
    <S.Card role="status" aria-label="Queued message">
      <S.Icon>
        <ChatIcon name="clock" size={18} />
      </S.Icon>
      <S.Body>
        <S.Status>{status}</S.Status>
        <S.Text>{text || images}</S.Text>
        {text && images ? <S.Meta>{images}</S.Meta> : null}
      </S.Body>
      <S.Actions>
        {!isWaiting ? (
          <S.Action type="button" onClick={onSendNow} disabled={isSending}>
            Send now
          </S.Action>
        ) : null}
        <S.Action type="button" onClick={onRemove} disabled={isSending}>
          Remove
        </S.Action>
      </S.Actions>
    </S.Card>
  );
}
