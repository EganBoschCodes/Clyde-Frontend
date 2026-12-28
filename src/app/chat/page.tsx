import ChatView from '../_components/ChatView';
import PageHeader from '../_components/shared/PageHeader';
import PageShell from '../_components/shared/PageShell';

// The open chat comes from ?s=, so this page is always rendered per request
export const dynamic = 'force-dynamic';

// The new-chat screen explains itself, so the header is just the title
export default function ChatPage() {
  return (
    <PageShell isWide>
      <PageHeader title="Chat" />
      <ChatView />
    </PageShell>
  );
}
