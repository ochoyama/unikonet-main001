import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Lock, ShoppingBag, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  CAMPUS_DELIVERY_FEE,
  DELIVERY_ZONES,
  calculatePlatformFee,
  formatNaira,
} from '../../data/seed';
import { MobileBottomNav } from '../MobileBottomNav';
import { PaystackModal } from '../PaystackModal';
import { SafeImage } from '../SafeImage';

export function CartView() {
  const {
    cart,
    cartCount,
    goBack,
    navigate,
    updateCartQty,
    removeCartItem,
    completeCartCheckout,
  } = useApp();

  const [deliveryZone, setDeliveryZone] = useState(DELIVERY_ZONES[0].value);
  const [deliveryNote, setDeliveryNote] = useState('');
  const [paystackOpen, setPaystackOpen] = useState(false);
  const [receiptSummary, setReceiptSummary] = useState<string | null>(null);

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const platformFee = calculatePlatformFee(subtotal);
  const deliveryFee = cart.length > 0 ? CAMPUS_DELIVERY_FEE : 0;
  const total = subtotal + platformFee + deliveryFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setPaystackOpen(true);
  };

  const handleConfirmPayment = (channel: 'Card' | 'Bank' | 'USSD') => {
    setPaystackOpen(false);
    const result = completeCartCheckout({
      channel,
      deliveryZone,
      note: deliveryNote.trim(),
    });
    setReceiptSummary(result.summary);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      {/* Contextual Header */}
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => goBack('vendor')}
              aria-label="Back to Storefront"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface hover:bg-surface-muted cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <h1 className="font-headline text-headline-md text-on-surface">My Cart</h1>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm tabular-nums whitespace-nowrap">
            {cartCount} {cartCount === 1 ? 'item' : 'items'}
          </span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-page-margin pt-gutter-lg uk-main-with-bottom-nav flex flex-col gap-gutter-lg">
        {/* Cart Items List */}
        {cart.length > 0 ? (
          <section className="flex flex-col gap-gutter-sm" aria-label="Cart items">
            {cart.map((item) => (
              <article
                key={item.listingId}
                className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex gap-gutter-md items-center"
              >
                <SafeImage
                  src={item.img}
                  alt={item.title}
                  fallbackLabel={item.title}
                  className="w-20 h-20 rounded object-cover border border-outline-variant shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                  <div className="flex items-start justify-between gap-gutter-xs">
                    <h2 className="font-title text-title-md text-on-surface text-balance">
                      {item.title}
                    </h2>
                    <button
                      type="button"
                      onClick={() => removeCartItem(item.listingId)}
                      aria-label={`Remove ${item.title}`}
                      className="text-text-secondary hover:text-error p-1 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-[18px] h-[18px]" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('vendor', { vendorId: item.vendorId })}
                    className="font-body text-body-sm text-primary hover:underline text-left bg-transparent border-0 p-0 cursor-pointer w-fit"
                  >
                    {item.vendorLabel}
                  </button>

                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono text-mono-md text-primary tabular-nums">
                      {formatNaira(item.unitPrice)}
                    </span>
                    <div className="inline-flex items-center gap-2 border border-outline-variant rounded-full px-2 py-0.5 bg-surface">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.listingId, -1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 inline-flex items-center justify-center text-on-surface hover:text-primary cursor-pointer font-medium"
                      >
                        −
                      </button>
                      <span className="font-mono text-label-sm tabular-nums min-w-[16px] text-center">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.listingId, 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 inline-flex items-center justify-center text-on-surface hover:text-primary cursor-pointer font-medium"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>
        ) : (
          !receiptSummary && (
            <section className="bg-surface-card border border-outline-variant rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <ShoppingBag className="w-9 h-9 text-text-secondary" aria-hidden="true" />
              <h2 className="font-title text-title-md text-on-surface">Your cart is empty</h2>
              <p className="font-body text-body-sm text-text-secondary">
                Browse verified JOSTUM student vendors to add snacks, gadgets, or printing.
              </p>
              <button
                type="button"
                onClick={() => navigate('marketplace')}
                className="mt-1 min-h-[44px] px-gutter-lg rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer"
              >
                Explore Marketplace
              </button>
            </section>
          )
        )}

        {/* Campus Delivery & Paystack Checkout Form */}
        {cart.length > 0 && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="bg-surface-card border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-md text-on-surface">
                Campus Delivery &amp; Payment
              </h2>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm shrink-0">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Paystack</span>
              </span>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface">
                Campus Delivery Location *
              </span>
              <select
                required
                value={deliveryZone}
                onChange={(e) => setDeliveryZone(e.target.value)}
                className="w-full min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                {DELIVERY_ZONES.map((zone) => (
                  <option key={zone.value} value={zone.value}>
                    {zone.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface">
                Room / Landmark Note
              </span>
              <input
                type="text"
                value={deliveryNote}
                onChange={(e) => setDeliveryNote(e.target.value)}
                placeholder="e.g. Room 204 or beside Lecture Theatre 1"
                className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            {/* Order Summary */}
            <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex justify-between font-body text-body-sm text-text-secondary">
                <span>Items Subtotal</span>
                <span className="font-mono tabular-nums">{formatNaira(subtotal)}</span>
              </div>
              <div className="flex justify-between font-body text-body-sm text-text-secondary">
                <span>
                  Platform Service Fee{subtotal > 0 && subtotal < 1000 ? ' (below ₦1,000)' : ''}
                </span>
                <span className="font-mono tabular-nums">{formatNaira(platformFee)}</span>
              </div>
              <div className="flex justify-between font-body text-body-sm text-text-secondary">
                <span>Campus Delivery Fee</span>
                <span className="font-mono tabular-nums">{formatNaira(deliveryFee)}</span>
              </div>
              <div className="flex justify-between font-title text-title-md text-on-surface pt-1">
                <span>Total</span>
                <span className="font-mono text-primary tabular-nums">{formatNaira(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer transition-colors duration-150"
            >
              Pay {formatNaira(total)} with Paystack
            </button>
          </form>
        )}

        {/* Success Receipt */}
        {receiptSummary && (
          <div className="bg-success-container text-on-success-container border border-success rounded-md p-gutter-md flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-xs">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="font-title text-title-md">Order Confirmed</span>
            </div>
            <p className="font-body text-body-sm">{receiptSummary}</p>
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => navigate('transactions')}
                className="min-h-[40px] px-4 rounded bg-success text-on-success font-label text-label-sm cursor-pointer"
              >
                View in Activity
              </button>
              <button
                type="button"
                onClick={() => navigate('marketplace')}
                className="min-h-[40px] px-4 rounded border border-success text-on-success-container font-label text-label-sm cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </main>

      <PaystackModal
        open={paystackOpen}
        amount={total}
        onClose={() => setPaystackOpen(false)}
        onConfirm={handleConfirmPayment}
      />

      <MobileBottomNav thirdTab="messages" active="marketplace" />
    </div>
  );
}
