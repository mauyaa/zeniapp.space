import React from 'react';
import { EmptyState } from '../../components/ui/EmptyState';

export function MessagesPage() {
  return (
    <div className="space-y-4">
      <div className="text-xl font-semibold text-slate-100">Messages</div>
      <EmptyState title="No conversations" subtitle="Respond fast to improve SLA." />
    </div>
  );
}
