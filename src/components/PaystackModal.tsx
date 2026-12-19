import { useState } from 'react';
import { Lock, X } from 'lucide-react';
import { formatNaira } from '../data/seed';
import { useApp } from '../context/AppContext';

type PaystackChannel = 'card' | 'bank' | 'ussd';

interface PaystackModalProps {
  open: boolean;
  amount: number;
  onClose: () => void;
  onConfirm: (channel: 'Card' | 'Bank' | 'USSD') => void;
}

const CHANNEL_LABEL: Record<PaystackChannel, 'Card' | 'Bank' | 'USSD'> = {
  card: 'Card',
  bank: 'Bank',
  ussd: 'USSD',
};

export function PaystackModal({ open, amount, onClose, onConfirm }: PaystackModalProps) {
  const { user } = useApp();
  const [channel, setChannel] = useState<PaystackChannel>('card');
  const [cardNumber, setCardNumber] = useState('5399 8300 0000 4128');
  const [expiry, setExpiry] = useState('08/28');
  const [cvv, setCvv] = useState('412');

  if (!open) return null;

  const formattedTotal = formatNaira(amount);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="paystack-modal-title"
      className="fixed inset-0 z-50 bg-on-surface/50 flex items-center justify-center p-page-margin"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-surface-card border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm">
          <div className="flex flex-col gap-0.5 min-w-0">
            <div className="flex items-center gap-1.5">
              <Lock className="w-[18px] h-[18px] text-primary shrink-0" aria-hidden="true" />
              <h2 id="paystack-modal-title" className="font-headline text-headline-md text-on-surface">
                Paystack Checkout
              </h2>
            </div>
            <span className="font-body text-body-sm text-text-secondary truncate">
              {user.email}
            </span>
          </div>
          <div className="flex items-center gap-gutter-xs shrink-0">
            <span className="font-mono text-title-md text-primary tabular-nums">
              {formattedTotal}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Paystack checkout"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface border border-outline-variant text-text-secondary hover:text-on-surface cursor-pointer"
            >
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Channel tabs */}
        <div
          className="grid grid-cols-3 gap-gutter-xs p-1 rounded bg-surface-muted border border-outline-variant"
          role="tablist"
          aria-label="Paystack payment channels"
        >
          {(['card', 'bank', 'ussd'] as const).map((tab) => {
            const active = channel === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setChannel(tab)}
                className={`min-h-[40px] rounded font-label text-label-sm cursor-pointer transition-colors duration-150 ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-muted hover:bg-surface-card'
                }`}
              >
                {CHANNEL_LABEL[tab]}
              </button>
            );
          })}
        </div>

        {/* Card Panel */}
        {channel === 'card' && (
          <div className="flex flex-col gap-gutter-sm">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Card Number</span>
              <input
                type="text"
                inputMode="numeric"
                placeholder="5399 8300 0000 4128"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="w-full min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface text-on-surface font-mono text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>
            <div className="grid grid-cols-2 gap-gutter-sm">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface">Card Expiry</span>
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="w-full min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface text-on-surface font-mono text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface">CVV</span>
                <input
                  type="password"
                  inputMode="numeric"
                  placeholder="123"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  className="w-full min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface text-on-surface font-mono text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
            </div>
          </div>
        )}

        {/* Bank Transfer Panel */}
        {channel === 'bank' && (
          <div className="bg-surface border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-text-secondary">
              Transfer exact amount to Paystack account
            </span>
            <span className="font-title text-title-md text-on-surface">Wema Bank (Paystack)</span>
            <span className="font-mono text-headline-md text-primary tabular-nums">9842105543</span>
            <span className="font-body text-body-sm text-text-secondary">
              Uni Konet Escrow • Expires in 29:45
            </span>
          </div>
        )}

        {/* USSD Panel */}
        {channel === 'ussd' && (
          <div className="bg-surface border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-text-secondary">
              Dial on your phone to authorize
            </span>
            <span className="font-mono text-title-md text-primary tabular-nums">
              *737*2*{Math.round(amount)}#
            </span>
            <span className="font-body text-body-sm text-text-secondary">
              GTBank / Access / Zenith / First Bank USSD supported
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={() => onConfirm(CHANNEL_LABEL[channel])}
          className="w-full min-h-[48px] rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer transition-colors duration-150"
        >
          Confirm &amp; Pay {formattedTotal}
        </button>

        <p className="text-center font-body text-body-sm text-text-secondary">
          Secured by Paystack • ₦100 app fee (₦50 below ₦1,000) included
        </p>
      </div>
    </div>
  );
}
