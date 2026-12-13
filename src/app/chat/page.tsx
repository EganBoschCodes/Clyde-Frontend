import ChatView from '../_components/ChatView';
import PageHeader from '../_components/shared/PageHeader';
import PageShell from '../_components/shared/PageShell';

const LEDE = 'Ask Claude to change this site.';

// The open chat comes from ?s=, so this page is always rendered per request
export const dynamic = 'force-dynamic';

export default function ChatPage() {
  return (
    <PageShell isWide>
      <PageHeader title="Chat" lede={LEDE} />
      <ChatView />
    </PageShell>
  );
}
