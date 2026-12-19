import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Lock,
  MapPin,
  MessageSquare,
  ReceiptText,
  Search,
  ShieldAlert,
  ShieldCheck,
  Store,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  ADMIN_EMAIL,
  INITIAL_DIRECTORY_USERS,
  formatNaira,
  getInstitutionShortName,
} from '../../data/seed';
import { ActivityEventType, DirectoryUser, TransactionStatus } from '../../types';
import { DesktopTopNav } from '../DesktopTopNav';
import { MobileBottomNav } from '../MobileBottomNav';
import { SafeImage } from '../SafeImage';

type AdminTab = 'activity' | 'orders' | 'content' | 'users';
type ActivityFilter = 'all' | ActivityEventType;

const ACTIVITY_FILTERS: { id: ActivityFilter; label: string }[] = [
  { id: 'all', label: 'All Activity' },
  { id: 'order', label: 'Orders' },
  { id: 'listing', label: 'Listings' },
  { id: 'lost_found', label: 'Lost & Found' },
  { id: 'message', label: 'Messages' },
  { id: 'auth', label: 'Auth' },
  { id: 'profile', label: 'Profile' },
  { id: 'moderation', label: 'Moderation' },
];

function csvEscape(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

function getEventBadgeStyle(type: ActivityEventType): {
  label: string;
  classes: string;
} {
  switch (type) {
    case 'order':
      return { label: 'Order', classes: 'bg-success-container text-on-success-container' };
    case 'listing':
      return { label: 'Listing', classes: 'bg-primary-container text-on-primary-container' };
    case 'lost_found':
      return { label: 'Lost & Found', classes: 'bg-accent-container text-on-accent-container' };
    case 'message':
      return { label: 'Message', classes: 'bg-surface-muted text-primary' };
    case 'auth':
      return { label: 'Auth', classes: 'bg-surface-muted text-on-surface' };
    case 'profile':
      return { label: 'Profile', classes: 'bg-primary-container/70 text-on-primary-container' };
    case 'moderation':
      return { label: 'Moderation', classes: 'bg-error-container text-on-error-container' };
  }
}

export function AdminPanelView() {
  const {
    user,
    isAdmin,
    listings,
    lostFound,
    transactions,
    threads,
    activityLog,
    navigate,
    openListingDetail,
    updateTransactionStatus,
    deleteListing,
    deleteLostFoundReport,
    showToast,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('activity');
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const totalFees = useMemo(
    () => transactions.reduce((sum, tx) => sum + tx.commission, 0),
    [transactions]
  );
  const grossVolume = useMemo(
    () => transactions.reduce((sum, tx) => sum + tx.amount, 0),
    [transactions]
  );
  const totalMessages = useMemo(
    () => threads.reduce((sum, th) => sum + th.messages.length, 0),
    [threads]
  );

  const filteredActivity = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activityLog.filter((evt) => {
      const matchesType = activityFilter === 'all' || evt.type === activityFilter;
      if (!matchesType) return false;
      if (!q) return true;
      return (
        evt.actor.toLowerCase().includes(q) ||
        evt.actorEmail.toLowerCase().includes(q) ||
        evt.action.toLowerCase().includes(q) ||
        evt.detail.toLowerCase().includes(q)
      );
    });
  }, [activityLog, activityFilter, searchQuery]);

  const directoryUsers = useMemo<DirectoryUser[]>(() => {
    const base = [...INITIAL_DIRECTORY_USERS];
    const currentEmailLower = user.email.trim().toLowerCase();
    const existingIdx = base.findIndex((u) => u.email.toLowerCase() === currentEmailLower);
    const liveEntry: DirectoryUser = {
      id: existingIdx >= 0 ? base[existingIdx].id : 'usr-current',
      fullName: user.fullName,
      email: user.email,
      role: currentEmailLower === ADMIN_EMAIL ? 'Admin' : existingIdx >= 0 ? base[existingIdx].role : 'Student',
      institution: user.institution,
      department: `${user.department} • ${user.level}`,
      campusZone: user.campusZone,
      verified: user.verified,
      avatar: user.avatar,
    };
    if (existingIdx >= 0) {
      base[existingIdx] = liveEntry;
    } else {
      base.splice(1, 0, liveEntry);
    }
    return base;
  }, [user]);

  const handleExportCsv = () => {
    const header = ['Timestamp', 'Type', 'Actor', 'Email', 'Action', 'Detail'].map(csvEscape).join(',');
    const rows = filteredActivity.map((evt) =>
      [evt.timestamp, evt.type, evt.actor, evt.actorEmail, evt.action, evt.detail]
        .map(csvEscape)
        .join(',')
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `uni-konet-activity-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Exported ${filteredActivity.length} activity logs to CSV`);
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-surface text-on-surface font-body">
        <header className="sticky top-0 z-30 bg-surface-card border-b border-outline-variant">
          <div className="max-w-5xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => navigate('marketplace')}
                aria-label="Back to Marketplace"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface hover:bg-surface-muted cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <div>
                <h1 className="font-headline text-headline-md text-on-surface">Admin Panel</h1>
                <p className="font-body text-body-sm text-text-secondary">Restricted Access</p>
              </div>
            </div>
            <DesktopTopNav active="profile" />
          </div>
        </header>

        <main className="max-w-md mx-auto px-page-margin pt-16 uk-main-with-bottom-nav">
          <section className="bg-surface-card border border-outline-variant rounded-lg p-gutter-lg flex flex-col items-center text-center gap-gutter-md">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-error-container text-on-error-container">
              <Lock className="w-7 h-7" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-on-surface">
                Administrator Account Required
              </h2>
              <p className="font-body text-body-md text-text-secondary text-pretty">
                The Uni Konet monitoring console is restricted to the registered admin account{' '}
                <span className="font-mono text-body-sm text-on-surface break-all">
                  {ADMIN_EMAIL}
                </span>
                .
              </p>
              <p className="font-body text-body-sm text-text-secondary">
                Currently signed in as <span className="text-on-surface">{user.email}</span>.
              </p>
            </div>
            <div className="w-full flex flex-col gap-gutter-xs pt-2">
              <button
                type="button"
                onClick={() => navigate('auth')}
                className="w-full min-h-[46px] rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer transition-colors duration-150"
              >
                Sign In with Admin Account
              </button>
              <button
                type="button"
                onClick={() => navigate('marketplace')}
                className="w-full min-h-[44px] rounded border border-outline-variant bg-surface text-on-surface hover:bg-surface-muted font-label text-label-sm cursor-pointer transition-colors duration-150"
              >
                Back to Marketplace
              </button>
            </div>
          </section>
        </main>
        <MobileBottomNav thirdTab="post" active="profile" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={() => navigate('profile')}
              aria-label="Back to Profile"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface hover:bg-surface-muted cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-headline text-headline-md text-on-surface truncate">
                  Admin Panel
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Admin</span>
                </span>
              </div>
              <p className="font-mono text-body-sm text-text-secondary truncate">{ADMIN_EMAIL}</p>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <DesktopTopNav active="admin" />
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded border border-outline-variant bg-surface text-on-surface hover:bg-surface-muted font-label text-label-sm cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-150"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-page-margin pt-gutter-lg uk-main-with-bottom-nav flex flex-col gap-gutter-lg">
        {/* KPI Summary Grid */}
        <section
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-gutter-sm"
          aria-label="Platform monitoring metrics"
        >
          <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
            <span className="font-label text-label-sm text-text-secondary">App Fee Revenue</span>
            <span className="font-mono text-headline-md text-primary tabular-nums">
              {formatNaira(totalFees)}
            </span>
            <span className="font-body text-[12px] text-text-secondary">₦50 / ₦100 tiered</span>
          </div>

          <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
            <span className="font-label text-label-sm text-text-secondary">Order Volume</span>
            <span className="font-mono text-headline-md text-on-surface tabular-nums">
              {formatNaira(grossVolume)}
            </span>
            <span className="font-body text-[12px] text-text-secondary">
              {transactions.length} orders
            </span>
          </div>

          <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
            <span className="font-label text-label-sm text-text-secondary">Active Listings</span>
            <span className="font-mono text-headline-md text-on-surface tabular-nums">
              {listings.length}
            </span>
            <span className="font-body text-[12px] text-text-secondary">Marketplace</span>
          </div>

          <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
            <span className="font-label text-label-sm text-text-secondary">Lost &amp; Found</span>
            <span className="font-mono text-headline-md text-on-accent-container tabular-nums">
              {lostFound.length}
            </span>
            <span className="font-body text-[12px] text-text-secondary">Open reports</span>
          </div>

          <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
            <span className="font-label text-label-sm text-text-secondary">Chat Activity</span>
            <span className="font-mono text-headline-md text-on-surface tabular-nums">
              {totalMessages}
            </span>
            <span className="font-body text-[12px] text-text-secondary">
              {threads.length} threads
            </span>
          </div>

          <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
            <span className="font-label text-label-sm text-text-secondary">Activity Events</span>
            <span className="font-mono text-headline-md text-primary tabular-nums">
              {activityLog.length}
            </span>
            <span className="font-body text-[12px] text-text-secondary">Logged actions</span>
          </div>
        </section>

        {/* Segmented Tab Switcher */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-xs p-1 rounded-md bg-surface-muted border border-outline-variant"
          role="tablist"
          aria-label="Admin sections"
        >
          {[
            { id: 'activity' as const, label: 'Activity Feed', icon: ShieldAlert },
            { id: 'orders' as const, label: 'Orders & Fees', icon: ReceiptText },
            { id: 'content' as const, label: 'Listings & Reports', icon: Store },
            { id: 'users' as const, label: 'Users & Chats', icon: Users },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setTab(item.id);
                  setConfirmDeleteId(null);
                }}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 rounded font-label text-label-sm cursor-pointer whitespace-nowrap transition-colors duration-150 ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-muted hover:bg-surface-card'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: Activity Feed */}
        {tab === 'activity' && (
          <section className="flex flex-col gap-gutter-md" aria-label="Activity log">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search user, email, order ref, or action..."
                  className="w-full min-h-[42px] pl-9 pr-3 rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-body text-body-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
              <span className="font-mono text-label-sm text-text-secondary tabular-nums">
                Showing {filteredActivity.length} of {activityLog.length} events
              </span>
            </div>

            <div className="flex items-center gap-gutter-xs overflow-x-auto uk-scroll-strip pb-1">
              {ACTIVITY_FILTERS.map((f) => {
                const isCurrent = activityFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActivityFilter(f.id)}
                    className={`min-h-[34px] px-3 rounded-full border font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                      isCurrent
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-card text-on-surface border-outline-variant hover:bg-surface-muted'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <div className="bg-surface-card border border-outline-variant rounded-md divide-y divide-outline-variant">
              {filteredActivity.length === 0 ? (
                <div className="p-gutter-lg text-center flex flex-col items-center gap-2">
                  <p className="font-title text-title-md text-on-surface">No matching activity</p>
                  <p className="font-body text-body-sm text-text-secondary">
                    Try clearing your search or choosing a different event filter.
                  </p>
                </div>
              ) : (
                filteredActivity.map((evt) => {
                  const badge = getEventBadgeStyle(evt.type);
                  return (
                    <article
                      key={evt.id}
                      className="p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm hover:bg-surface/60 transition-colors"
                    >
                      <div className="flex flex-col gap-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`px-2 py-0.5 rounded-full font-label text-[11px] shrink-0 ${badge.classes}`}
                          >
                            {badge.label}
                          </span>
                          <span className="font-title text-title-sm text-on-surface">
                            {evt.action}
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-text-secondary">{evt.detail}</p>
                        <div className="flex items-center gap-2 flex-wrap font-body text-[12px] text-text-secondary">
                          <span className="font-medium text-on-surface">{evt.actor}</span>
                          <span>•</span>
                          <span className="font-mono">{evt.actorEmail}</span>
                          <span>•</span>
                          <span className="font-mono tabular-nums">{evt.timestamp}</span>
                        </div>
                      </div>

                      {evt.route && evt.route !== 'admin' && evt.route !== 'auth' && (
                        <button
                          type="button"
                          onClick={() => navigate(evt.route!)}
                          className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded border border-outline-variant bg-surface text-on-surface hover:bg-surface-muted font-label text-label-sm whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                        >
                          <span>View</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </article>
                  );
                })
              )}
            </div>
          </section>
        )}

        {/* TAB 2: Orders & Fees */}
        {tab === 'orders' && (
          <section className="flex flex-col gap-gutter-md" aria-label="Orders and fee ledger">
            <div className="bg-surface-card border border-outline-variant rounded-md overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-muted">
                    <th className="py-3 px-4 font-label text-label-sm text-on-surface">Reference</th>
                    <th className="py-3 px-4 font-label text-label-sm text-on-surface">Order &amp; Zone</th>
                    <th className="py-3 px-4 font-label text-label-sm text-on-surface">Channel</th>
                    <th className="py-3 px-4 font-label text-label-sm text-on-surface text-right">
                      Gross
                    </th>
                    <th className="py-3 px-4 font-label text-label-sm text-on-surface text-right">
                      App Fee
                    </th>
                    <th className="py-3 px-4 font-label text-label-sm text-on-surface text-right">
                      Vendor Net
                    </th>
                    <th className="py-3 px-4 font-label text-label-sm text-on-surface">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-surface/60 transition-colors">
                      <td className="py-3 px-4 align-middle">
                        <div className="flex flex-col">
                          <span className="font-mono text-label-sm text-primary tabular-nums">
                            {tx.ref}
                          </span>
                          <span className="font-body text-[12px] text-text-secondary">
                            {tx.createdAt}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 align-middle">
                        <div className="flex flex-col">
                          <span className="font-title text-title-sm text-on-surface">{tx.title}</span>
                          <span className="font-body text-[12px] text-text-secondary flex items-center gap-1">
                            <MapPin className="w-3 h-3" aria-hidden="true" />
                            {tx.deliveryZone}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 align-middle">
                        <span className="font-label text-label-sm text-on-surface">
                          {tx.channel}
                        </span>
                      </td>
                      <td className="py-3 px-4 align-middle text-right font-mono text-body-sm tabular-nums">
                        {formatNaira(tx.amount)}
                      </td>
                      <td className="py-3 px-4 align-middle text-right font-mono text-body-sm text-on-accent-container tabular-nums">
                        {formatNaira(tx.commission)}
                      </td>
                      <td className="py-3 px-4 align-middle text-right font-mono text-body-sm text-on-success-container tabular-nums">
                        {formatNaira(tx.vendorNet)}
                      </td>
                      <td className="py-3 px-4 align-middle">
                        <select
                          aria-label={`Update status for ${tx.ref}`}
                          value={tx.status}
                          onChange={(e) =>
                            updateTransactionStatus(tx.id, e.target.value as TransactionStatus)
                          }
                          className="min-h-[36px] px-2.5 rounded border border-outline-variant bg-surface-card text-on-surface font-label text-label-sm focus:border-primary focus:outline-none cursor-pointer"
                        >
                          <option value="Completed">Completed</option>
                          <option value="In Transit">In Transit</option>
                          <option value="Pending">Pending</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 3: Listings & Reports Moderation */}
        {tab === 'content' && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg" aria-label="Content moderation">
            {/* Marketplace Listings */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Marketplace Listings ({listings.length})
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('marketplace')}
                  className="font-label text-label-sm text-primary hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  Open Marketplace
                </button>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                {listings.length === 0 ? (
                  <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-md text-center font-body text-body-sm text-text-secondary">
                    No active marketplace listings.
                  </div>
                ) : (
                  listings.map((item) => (
                    <article
                      key={item.id}
                      className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-sm"
                    >
                      <SafeImage
                        src={item.img}
                        alt={item.title}
                        className="w-14 h-14 rounded object-cover border border-outline-variant shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col gap-1">
                        <span className="font-title text-title-sm text-on-surface truncate">
                          {item.title}
                        </span>
                        <span className="font-body text-[12px] text-text-secondary truncate">
                          {item.vendorName} • {item.area}
                        </span>
                        <span className="font-mono text-label-sm text-primary tabular-nums">
                          {formatNaira(item.price)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => openListingDetail(item)}
                          aria-label={`Inspect ${item.title}`}
                          className="inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant bg-surface text-on-surface hover:bg-surface-muted cursor-pointer"
                        >
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </button>
                        {confirmDeleteId === item.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                deleteListing(item.id);
                                setConfirmDeleteId(null);
                              }}
                              className="min-h-[36px] px-2.5 rounded bg-error text-surface-card font-label text-[12px] cursor-pointer whitespace-nowrap"
                            >
                              Remove
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="min-h-[36px] px-2 rounded border border-outline-variant bg-surface text-on-surface font-label text-[12px] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            aria-label={`Remove ${item.title}`}
                            className="inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant bg-surface text-error hover:bg-error-container cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>

            {/* Lost & Found Reports */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Lost &amp; Found Reports ({lostFound.length})
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('lost-and-found')}
                  className="font-label text-label-sm text-primary hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  Open Board
                </button>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                {lostFound.length === 0 ? (
                  <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-md text-center font-body text-body-sm text-text-secondary">
                    No active Lost &amp; Found reports.
                  </div>
                ) : (
                  lostFound.map((rep) => (
                    <article
                      key={rep.id}
                      className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex items-start justify-between gap-gutter-sm"
                    >
                      <div className="min-w-0 flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full font-label text-[11px] shrink-0 ${
                              rep.status === 'found'
                                ? 'bg-success-container text-on-success-container'
                                : 'bg-error-container text-on-error-container'
                            }`}
                          >
                            {rep.status.toUpperCase()}
                          </span>
                          <span className="font-title text-title-sm text-on-surface truncate">
                            {rep.title}
                          </span>
                        </div>
                        <span className="font-body text-[12px] text-text-secondary truncate">
                          {rep.locationDetail}
                        </span>
                        <span className="font-body text-[12px] text-text-secondary">
                          Reported by {rep.reporterName} • {rep.timestamp}
                        </span>
                      </div>

                      {confirmDeleteId === rep.id ? (
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              deleteLostFoundReport(rep.id);
                              setConfirmDeleteId(null);
                            }}
                            className="min-h-[36px] px-2.5 rounded bg-error text-surface-card font-label text-[12px] cursor-pointer whitespace-nowrap"
                          >
                            Remove
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="min-h-[36px] px-2 rounded border border-outline-variant bg-surface text-on-surface font-label text-[12px] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(rep.id)}
                          aria-label={`Remove ${rep.title}`}
                          className="inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant bg-surface text-error hover:bg-error-container cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                    </article>
                  ))
                )}
              </div>
            </div>
          </section>
        )}

        {/* TAB 4: Users & Chats */}
        {tab === 'users' && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg" aria-label="Users and messages monitor">
            <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-sm text-on-surface flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-primary" aria-hidden="true" />
                <span>Registered Accounts ({directoryUsers.length})</span>
              </h2>

              <div className="bg-surface-card border border-outline-variant rounded-md divide-y divide-outline-variant">
                {directoryUsers.map((acct) => (
                  <article
                    key={acct.id}
                    className="p-gutter-md flex items-center justify-between gap-gutter-sm"
                  >
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <SafeImage
                        src={acct.avatar}
                        alt={acct.fullName}
                        className="w-10 h-10 rounded-full object-cover border border-outline-variant shrink-0"
                      />
                      <div className="min-w-0 flex flex-col">
                        <div className="flex items-center gap-1.5">
                          <span className="font-title text-title-sm text-on-surface truncate">
                            {acct.fullName}
                          </span>
                          {acct.verified && (
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-primary shrink-0"
                              aria-label="Verified"
                            />
                          )}
                        </div>
                        <span className="font-mono text-[12px] text-text-secondary truncate">
                          {acct.email}
                        </span>
                        <span className="font-body text-[12px] text-text-secondary truncate">
                          {getInstitutionShortName(acct.institution)} • {acct.department} •{' '}
                          {acct.campusZone}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full font-label text-[11px] shrink-0 ${
                        acct.role === 'Admin'
                          ? 'bg-primary text-on-primary'
                          : acct.role === 'Vendor'
                          ? 'bg-accent-container text-on-accent-container'
                          : 'bg-surface-muted text-on-surface'
                      }`}
                    >
                      {acct.role}
                    </span>
                  </article>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-sm text-on-surface flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary" aria-hidden="true" />
                <span>Chat Threads ({threads.length})</span>
              </h2>

              <div className="flex flex-col gap-gutter-sm">
                {threads.map((th) => {
                  const lastMsg = th.messages[th.messages.length - 1];
                  return (
                    <article
                      key={th.id}
                      className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-title text-title-sm text-on-surface truncate">
                          {th.partnerName}
                        </span>
                        <span className="font-mono text-[11px] text-text-secondary tabular-nums shrink-0">
                          {th.messages.length} msgs
                        </span>
                      </div>
                      <span className="font-body text-[12px] text-primary truncate">
                        {th.itemContext}
                      </span>
                      {lastMsg && (
                        <p className="font-body text-body-sm text-text-secondary truncate">
                          {lastMsg.text || 'Image attachment'}
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => navigate('messages', { threadId: th.id })}
                        className="self-start inline-flex items-center gap-1 min-h-[34px] px-3 rounded border border-outline-variant bg-surface text-on-surface hover:bg-surface-muted font-label text-label-sm cursor-pointer"
                      >
                        <span>Open Thread</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        <footer className="pb-4 text-center font-body text-[12px] text-text-secondary">
          Admin session: <span className="font-mono">{ADMIN_EMAIL}</span> • Monitoring live local
          app activity
        </footer>
      </main>

      <MobileBottomNav thirdTab="post" active="profile" />
    </div>
  );
}
