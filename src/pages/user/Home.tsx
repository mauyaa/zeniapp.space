import { useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, MessageCircle, Plus, BarChart3 } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { ListingDrawer } from '../../components/listings/ListingDrawer';
import { useHomeData } from '../../hooks/useHomeData';
import { useChat } from '../../context/ChatContext';
import { resolveUserContactLabel, getAgentOtherPartyKey } from '../messages/contactLabels';
import type { Conversation } from '../../types/chat';

export function HomePage() {
  const navigate = useNavigate();
  const { conversations } = useChat();
  const dedupedConversations = useMemo(() => {
    const map = new Map<string, Conversation>();
    const sorted = [...conversations].sort(
      (a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime()
    );
    sorted.forEach((c) => {
      let key = resolveUserContactLabel(c.agentSnapshot?.name);
      if (c.userSnapshot?.role === 'admin') key = 'zeni-admin';
      if (c.userSnapshot?.role === 'agent') key = getAgentOtherPartyKey(c);
      if (!map.has(key)) map.set(key, c);
    });
    return Array.from(map.values());
  }, [conversations]);
  const unreadMessages = dedupedConversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0);
  const {
    loading,
    refreshing,
    setSelectedId,
    selectedDetail,
    displayName,
    timeGreeting,
    savedCount,
    newMatchesCount,
    activityFeed,
    handleViewing,
    handleMessage,
    handleSaveToggle,
    handleShare,
  } = useHomeData();

  const handleBuy = useCallback(
    (property: { id: string; price: number; purpose: 'rent' | 'buy' }) => {
      const purpose = property.purpose === 'buy' ? 'property_purchase' : 'rent';
      const params = new URLSearchParams({
        purpose,
        referenceId: property.id,
        amount: String(Math.round(property.price)),
      });
      navigate(`/pay/payments?${params.toString()}`);
    },
    [navigate]
  );

  const dateLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="micro-caption">{dateLabel}</p>
          <h1 className="mt-2 text-[2rem] font-semibold tracking-[-0.02em] text-ink">
            Good {timeGreeting}, {displayName}.
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {refreshing && <span className="text-xs text-slate-500">Updating…</span>}
          <Button
            type="button"
            size="md"
            variant="primary"
            onClick={() => navigate('/app/explore')}
          >
            <Plus className="w-4 h-4 mr-2" /> Find a home
          </Button>
        </div>
      </header>

      {/* Land on state: what the account currently holds, each tile a way in. */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatTile
          icon={<Home className="w-5 h-5" />}
          label="Saved"
          value={loading ? '—' : savedCount}
          caption="Listings you kept"
          onClick={() => navigate('/app/saved')}
        />
        <StatTile
          icon={<MessageCircle className="w-5 h-5" />}
          label="Conversations"
          value={unreadMessages > 0 ? `${unreadMessages} new` : dedupedConversations.length || '0'}
          caption={unreadMessages > 0 ? 'Unread replies' : 'With agents'}
          onClick={() => navigate('/app/messages')}
        />
        <StatTile
          icon={<BarChart3 className="w-5 h-5" />}
          label="Matches"
          value={loading ? '—' : newMatchesCount}
          caption="From your saved filters"
          onClick={() => navigate('/app/explore')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 bg-white border border-line rounded-lg p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-ink">Book your first viewing</h2>
            <Button variant="secondary" size="sm" onClick={() => navigate('/app/explore')}>
              Browse listings
            </Button>
          </div>
          {/* Empty state that teaches the next action rather than just reporting emptiness. */}
          <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
            Find a home you like, then pick a viewing slot from the listing. Your visits appear here
            with the agent&apos;s details, the address, and the confirmed time.
          </p>
        </div>

        <div className="bg-white border border-line rounded-lg p-6">
          <h3 className="eyebrow mb-4">Activity</h3>
          <ul className="space-y-3 text-sm text-[var(--color-text-secondary)]">
            {activityFeed.slice(0, 4).map((item) => (
              <li key={item.id} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-accent)]" />
                <div>
                  <p className="font-medium text-ink">{item.title}</p>
                  <p className="text-xs text-slate-500">{item.desc || item.time}</p>
                </div>
              </li>
            ))}
            {activityFeed.length === 0 && (
              <li className="text-xs text-slate-500">
                Nothing yet. Saving a listing or messaging an agent will show up here.
              </li>
            )}
          </ul>
        </div>
      </div>

      <ListingDrawer
        open={Boolean(selectedDetail)}
        property={selectedDetail}
        onClose={() => setSelectedId(null)}
        onViewingsSubmit={handleViewing}
        onMessage={(prop) => prop && handleMessage(prop, navigate)}
        onSave={(prop) => prop && handleSaveToggle(prop.id)}
        onShare={(prop) => prop && handleShare(prop)}
        onBuy={handleBuy}
        isSaved={selectedDetail?.saved}
      />
    </div>
  );
}

/**
 * Clickable stat tile: label, value, and what the number means.
 *
 * The previous version of this dashboard also carried a "Market Pulse" card
 * showing +4.2% over a bar chart built from fixed-height divs, and a "Join 200+
 * users booking today" line. Neither was computed from anything, so both were
 * removed rather than restyled — a fabricated number on a page about trust is
 * worse than an empty space.
 */
function StatTile({
  icon,
  label,
  value,
  caption,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  caption?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-left bg-white border border-line rounded-lg px-5 py-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-line hover:shadow-md"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
          {label}
        </span>
        <span className="text-slate-400">{icon}</span>
      </div>
      <p className="tabular mt-2 text-[2rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
        {value}
      </p>
      {caption && <p className="micro-caption mt-1.5">{caption}</p>}
    </button>
  );
}
