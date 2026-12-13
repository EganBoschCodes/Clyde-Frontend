'use client';

import RouteError from '../_components/shared/RouteError';

interface ChatErrorProps {
  error: Error;
  unstable_retry: () => void;
}

export default function ChatError({ error, unstable_retry }: ChatErrorProps) {
  return <RouteError title="Chat" message={`Something went wrong: ${error.message}`} onRetry={unstable_retry} />;
}
