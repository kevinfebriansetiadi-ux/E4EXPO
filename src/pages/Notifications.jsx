import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, CheckCircle, Zap, Sparkles, Info, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import { relativeTime } from '../lib/format';
import EmptyState from '../components/ui/EmptyState';

const TYPE_ICON = { interview: CheckCircle, score: Zap, status: Info, match: Sparkles, system: Bell };
const TYPE_TILE = {
  interview: 'bg-lime/40 text-ink',
  score: 'bg-violet/10 text-violet',
  status: 'bg-accent-soft text-accent',
  match: 'bg-violet/10 text-violet',
  system: 'bg-ink/5 text-ink/60',
};

export default function Notifications() {
  const notifs = useStore((s) => s.notifications);
  const markRead = useStore((s) => s.markNotificationRead);
  const markAll = useStore((s) => s.markAllNotificationsRead);
  const unread = notifs.filter((n) => !n.read);

  return (
    <main className="pt-24 pb-16 px-6 max-w-3xl mx-auto">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold font-headline">Notifications</h1>
          <p className="text-sm text-ink/60">{unread.length} unread of {notifs.length}</p>
        </div>
        {unread.length > 0 && (
          <button onClick={markAll} className="text-sm font-bold text-ink hover:underline">Mark all read</button>
        )}
      </header>
      {notifs.length === 0 ? (
        <EmptyState icon={Bell} title="You're all caught up" description="We'll notify you about matches, status changes, and interviews." />
      ) : (
        <div className="space-y-2">
          {notifs.map((n) => {
            const Ic = TYPE_ICON[n.type] || Bell;
            const tile = TYPE_TILE[n.type] || TYPE_TILE.system;
            return (
              <div key={n.id} onClick={() => !n.read && markRead(n.id)} className={`flex gap-4 p-5 rounded-xl cursor-pointer transition-all ${n.read ? 'bg-white' : 'bg-white border border-ink/10 shadow-sm'}`}>
                <div className={`w-10 h-10 rounded-lg shrink-0 flex items-center justify-center ${tile}`}>
                  <Ic size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`font-bold text-sm ${n.read ? 'text-ink/60' : 'text-ink'}`}>{n.title}</p>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-ink" />}
                  </div>
                  <p className="text-sm text-ink/60 mt-0.5">{n.body}</p>
                  <p className="text-xs text-ink/40 mt-1">{relativeTime(n.at)}</p>
                </div>
                {n.jobId && (
                  <Link to={`/job/${n.jobId}`} className="self-center text-ink">
                    <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
