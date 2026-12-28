import { UPLOAD_URL_BASE } from '@/lib/chat/attachmentFormat';

import * as S from './styles';

interface ChatMessageImagesProps {
  names: readonly string[];
}

// Screenshots sent with a message; each opens full size in a new tab
export default function ChatMessageImages({ names }: ChatMessageImagesProps) {
  if (names.length === 0) return null;

  const renderImage = (name: string, index: number) => {
    const url = `${UPLOAD_URL_BASE}/${encodeURIComponent(name)}`;
    const label = `Screenshot ${index + 1} of ${names.length}`;
    return (
      <S.Link key={name} href={url} target="_blank" rel="noopener" aria-label={`Open ${label}`}>
        <S.Image src={url} alt={label} loading="lazy" />
      </S.Link>
    );
  };

  return <S.Grid $isSingle={names.length === 1}>{names.map(renderImage)}</S.Grid>;
}
