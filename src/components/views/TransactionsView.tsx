import { useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatNaira } from '../../data/seed';
import { TransactionRole } from '../../types';
import { MobileBottomNav } from '../MobileBottomNav';

export function TransactionsView() {
  const { transactions, navigate } = useApp();
  const [roleView, setRoleView] = useState<TransactionRole>('vendor');

  const extraBuyerOrders = useMemo(
    () => Math.max(0, transactions.length - 3),
    [transactions.length]
  );

  const metrics = useMemo(() => {
    const newTxVolume = transactions
      .slice(0, extraBuyerOrders)
      .reduce((sum, tx) => sum + tx.amount, 0);
    const newTxFee = transactions
      .slice(0, extraBuyerOrders)
      .reduce((sum, tx) => sum + tx.commission, 0);

    if (roleView === 'vendor') {
      return [
        { val: '₦42,500', lbl: 'Gross Sales', cls: 'text-primary' },
        { val: '₦500', lbl: 'Platform Fee', cls: 'text-on-accent-container' },
        { val: '₦42,000', lbl: 'Net Payout', cls: 'text-primary' },
      ];
    }
    if (roleView === 'buyer') {
      return [
        { val: formatNaira(16800 + newTxVolume), lbl: 'Total Spent', cls: 'text-primary' },
        { val: String(3 + extraBuyerOrders), lbl: 'Completed Orders', cls: 'text-on-accent-container' },
        { val: formatNaira(250 + newTxFee), lbl: 'Platform Fee', cls: 'text-primary' },
      ];
    }
    return [
      { val: formatNaira(184000 + newTxVolume), lbl: 'Campus Volume', cls: 'text-primary' },
      { val: formatNaira(2400 + newTxFee), lbl: 'Your App Revenue', cls: 'text-on-accent-container' },
      { val: String(24 + extraBuyerOrders), lbl: 'Paid Orders', cls: 'text-primary' },
    ];
  }, [roleView, transactions, extraBuyerOrders]);

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      {/* Contextual Header */}
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={() => navigate('profile')}
              aria-label="Back to Profile"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface hover:bg-surface-muted cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="flex flex-col min-w-0">
              <h1 className="font-headline text-headline-md text-on-surface">
                Transactions &amp; Activity
              </h1>
              <span className="font-body text-body-sm text-text-secondary truncate">
                Monitor orders, vendor payouts &amp; flat platform fee
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-page-margin pt-gutter-lg uk-main-with-bottom-nav flex flex-col gap-gutter-lg">
        {/* Role View Switcher */}
        <div
          className="grid grid-cols-3 gap-gutter-xs p-1 rounded bg-surface-muted border border-outline-variant"
          role="tablist"
          aria-label="Activity view"
        >
          {(
            [
              { id: 'vendor', label: 'Vendor Sales' },
              { id: 'buyer', label: 'My Purchases' },
              { id: 'owner', label: 'App Fee' },
            ] as const
          ).map((tab) => {
            const on = roleView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setRoleView(tab.id)}
                className={`min-h-[40px] rounded font-label text-label-sm cursor-pointer transition-colors duration-150 whitespace-nowrap ${
                  on
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-muted hover:bg-surface-card'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Summary Metrics */}
        <section className="grid grid-cols-3 gap-gutter-sm" aria-label="Transaction summary">
          {metrics.map((metric) => (
            <div
              key={metric.lbl}
              className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs"
            >
              <span className={`font-mono text-title-md tabular-nums ${metric.cls}`}>
                {metric.val}
              </span>
              <span className="font-body text-body-sm text-text-secondary">{metric.lbl}</span>
            </div>
          ))}
        </section>

        {/* Transaction Ledger */}
        <section className="flex flex-col gap-gutter-sm" aria-labelledby="tx-list-heading">
          <div className="flex items-center justify-between gap-2">
            <h2 id="tx-list-heading" className="font-headline text-headline-md text-on-surface">
              Recent Activity
            </h2>
            <span className="font-mono text-label-sm text-text-secondary tabular-nums whitespace-nowrap">
              ₦100 fee (₦50 under ₦1k)
            </span>
          </div>

          {transactions.map((tx) => {
            const isCompleted = tx.status === 'Completed';
            return (
              <article
                key={tx.id}
                className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-title-md text-on-surface">{tx.title}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-label text-label-sm shrink-0 ${
                      isCompleted
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-accent-container text-on-accent-container'
                    }`}
                  >
                    {tx.status}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-body-sm text-text-secondary flex-wrap">
                  <span>
                    Paid via Paystack {tx.channel} • Deliver to {tx.deliveryZone}
                  </span>
                  <span className="font-mono text-primary tabular-nums">
                    {formatNaira(tx.amount)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-body-sm text-text-secondary pt-1 border-t border-outline-variant flex-wrap">
                  <span>
                    App Commission:{' '}
                    <strong className="font-mono text-on-surface tabular-nums">
                      {formatNaira(tx.commission)}
                    </strong>
                  </span>
                  <span>
                    Vendor Net:{' '}
                    <strong className="font-mono text-on-surface tabular-nums">
                      {formatNaira(tx.vendorNet)}
                    </strong>
                  </span>
                </div>
              </article>
            );
          })}
        </section>
      </main>

      <MobileBottomNav thirdTab="messages" active="profile" />
    </div>
  );
}
