import type { ReactNode } from 'react';

import * as S from './styles';

const SUGGESTIONS: readonly string[] = [
  'Add a new lighting routine to Studio',
  'Tweak the layout of the Home tab',
  'Fix something that looks off (attach a screenshot)',
  'Add a schedule that runs at sunset',
];

interface ChatWelcomeProps {
  /** The composer, placed between the heading and the suggestions */
  composer: ReactNode;
  onSuggestion: (text: string) => void;
}

// New-chat screen: the composer sits in the middle of the page with a few starting points under it
export default function ChatWelcome({ composer, onSuggestion }: ChatWelcomeProps) {
  const renderSuggestion = (text: string) => {
    const handleClick = () => onSuggestion(text);
    return (
      <li key={text}>
        <S.Suggestion type="button" onClick={handleClick}>
          {text}
        </S.Suggestion>
      </li>
    );
  };

  return (
    <S.Welcome>
      <S.Heading>What should we change?</S.Heading>
      <S.Lede>
        Claude edits this site on the Pi, then commits, pushes and restarts it. The site may blink out for a minute
        while it rebuilds; this page reconnects on its own.
      </S.Lede>
      <S.ComposerSlot>{composer}</S.ComposerSlot>
      <S.Suggestions aria-label="Suggestions">{SUGGESTIONS.map(renderSuggestion)}</S.Suggestions>
    </S.Welcome>
  );
}
