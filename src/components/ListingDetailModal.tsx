import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  Lock,
  MessageSquare,
  Star,
  Store,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CAMPUS_DELIVERY_FEE,
  DELIVERY_ZONES,
  IMAGES,
  calculatePlatformFee,
  formatNaira,
} from '../data/seed';
import { SafeImage } from './SafeImage';

type ModalStage = 'detail' | 'checkout' | 'success';

export function ListingDetailModal() {
  const {
    selectedListing,
    closeListingDetail,
    navigate,
    openChatWithPartner,
    completeDirectCheckout,
    addToCart,
    showToast,
  } = useApp();

  const [stage, setStage] = useState<ModalStage>('detail');
  const [deliveryZone, setDeliveryZone] = useState(DELIVERY_ZONES[0].value);
  const [deliveryNote, setDeliveryNote] = useState('');
  const [method, setMethod] = useState<'card' | 'transfer' | 'ussd'>('card');
  const [receiptMsg, setReceiptMsg] = useState('');

  useEffect(() => {
    if (selectedListing) {
      setStage('detail');
      setDeliveryNote('');
      setMethod('card');
      setReceiptMsg('');
    }
  }, [selectedListing]);

  if (!selectedListing) return null;

  const platformFee = calculatePlatformFee(selectedListing.price);
  const totalAmount = selectedListing.price + platformFee + CAMPUS_DELIVERY_FEE;
  const totalFormatted = formatNaira(totalAmount);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const channelLabel = method === 'card' ? 'Card' : method === 'transfer' ? 'Bank' : 'USSD';
    const result = completeDirectCheckout({
      listing: selectedListing,
      channel: channelLabel,
      deliveryZone,
      note: deliveryNote.trim(),
    });
    setReceiptMsg(
      `Ref: ${result.ref} • Paid ${totalFormatted} • Delivering to ${deliveryZone}${
        deliveryNote.trim() ? ` (${deliveryNote.trim()})` : ''
      }.`
    );
    setStage('success');
    showToast('Payment confirmed via Paystack');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B1C30]/55 flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeListingDetail();
      }}
    >
      <div className="w-full max-w-[520px] max-h-[90vh] overflow-y-auto bg-surface-card rounded-t-lg sm:rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container">
            <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="font-label text-label-sm">Verified JOSTUM Vendor</span>
          </span>
          <button
            type="button"
            onClick={closeListingDetail}
            aria-label="Close listing details"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-on-surface border border-outline-variant hover:bg-surface-muted cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <SafeImage
          src={selectedListing.img}
          alt={selectedListing.title}
          fallbackLabel={selectedListing.title}
          className="w-full aspect-[4/3] object-cover bg-surface-muted rounded-md block"
        />

        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-start justify-between gap-gutter-sm">
            <h2 id="modal-title" className="font-headline text-headline-md text-on-surface text-balance">
              {selectedListing.title}
            </h2>
            <span className="font-mono text-mono-md text-primary tabular-nums shrink-0">
              {formatNaira(selectedListing.price)}
            </span>
          </div>
          <p className="font-body text-body-md text-text-secondary">{selectedListing.desc}</p>
        </div>

        {/* Vendor Profile Card */}
        <button
          type="button"
          onClick={() => navigate('vendor', { vendorId: selectedListing.vendorId })}
          aria-label="Visit vendor business profile"
          className="w-full text-left bg-surface border border-outline-variant hover:border-primary rounded-md p-gutter-md flex items-center justify-between gap-gutter-md transition-colors duration-150 cursor-pointer"
        >
          <div className="flex items-center gap-gutter-md min-w-0">
            <SafeImage
              src={IMAGES.avatar}
              alt={`${selectedListing.vendorName} avatar`}
              className="w-12 h-12 rounded-full object-cover border border-outline-variant shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-title text-title-md text-on-surface truncate">
                {selectedListing.vendorName}
              </span>
              <span className="font-body text-body-sm text-text-secondary truncate">
                {selectedListing.dept}
              </span>
              <span className="font-body text-body-sm text-text-secondary truncate">
                {selectedListing.area}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end shrink-0">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-container text-on-accent-container">
              <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span className="font-label text-label-sm tabular-nums">
                {selectedListing.rating}
              </span>
            </span>
            <span className="font-body text-body-sm text-primary mt-1 whitespace-nowrap">
              {selectedListing.reviews} reviews • Visit profile →
            </span>
          </div>
        </button>

        {/* Stage 1: Action Bar */}
        {stage === 'detail' && (
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={() => setStage('checkout')}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-gutter-md rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer transition-colors duration-150"
            >
              <CreditCard className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Pay Online with Paystack</span>
            </button>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={() =>
                  openChatWithPartner(
                    selectedListing.vendorName,
                    `${selectedListing.title} (${formatNaira(selectedListing.price)})`,
                    selectedListing.vendorId
                  )
                }
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-gutter-md rounded bg-surface-card text-primary border border-outline-variant hover:bg-surface-muted font-label text-label-lg cursor-pointer"
              >
                <MessageSquare className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Message Seller</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(selectedListing);
                  closeListingDetail();
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-gutter-md rounded bg-surface-card text-primary border border-outline-variant hover:bg-surface-muted font-label text-label-lg cursor-pointer"
              >
                <Store className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        )}

        {/* Stage 2: Inline Paystack Campus Checkout Form */}
        {stage === 'checkout' && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="bg-surface border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setStage('detail')}
                className="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to item</span>
              </button>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Secured by Paystack</span>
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
                className="w-full min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface-card text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                {DELIVERY_ZONES.map((z) => (
                  <option key={z.value} value={z.value}>
                    {z.label}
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
                className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-text-secondary">
                Paystack Payment Method
              </span>
              <div className="grid grid-cols-3 gap-gutter-xs">
                {(
                  [
                    { id: 'card', label: 'Card' },
                    { id: 'transfer', label: 'Transfer' },
                    { id: 'ussd', label: 'USSD' },
                  ] as const
                ).map((opt) => {
                  const active = method === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMethod(opt.id)}
                      className={`flex items-center justify-center min-h-[40px] rounded border font-label text-label-sm cursor-pointer transition-colors duration-150 ${
                        active
                          ? 'border-primary bg-primary-container text-on-primary-container'
                          : 'border-outline-variant bg-surface-card text-on-surface hover:bg-surface-muted'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-outline-variant pt-gutter-sm flex flex-col gap-gutter-xs">
              <div className="flex justify-between font-body text-body-sm text-text-secondary">
                <span>
                  Platform Service Fee{selectedListing.price < 1000 ? ' (below ₦1,000)' : ''}
                </span>
                <span className="font-mono tabular-nums">{formatNaira(platformFee)}</span>
              </div>
              <div className="flex justify-between font-body text-body-sm text-text-secondary">
                <span>Campus Delivery Fee</span>
                <span className="font-mono tabular-nums">{formatNaira(CAMPUS_DELIVERY_FEE)}</span>
              </div>
              <div className="flex justify-between font-title text-title-md text-on-surface">
                <span>Total to Pay</span>
                <span className="font-mono text-primary tabular-nums">{totalFormatted}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer transition-colors duration-150"
            >
              Pay {totalFormatted} with Paystack
            </button>
          </form>
        )}

        {/* Stage 3: Success Receipt */}
        {stage === 'success' && (
          <div className="bg-success-container text-on-success-container border border-success rounded-md p-gutter-md flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-xs">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="font-title text-title-md">Payment Confirmed via Paystack</span>
            </div>
            <p className="font-body text-body-sm">{receiptMsg}</p>
            <div className="pt-2 flex gap-2">
              <button
                type="button"
                onClick={() => navigate('transactions')}
                className="min-h-[38px] px-3 rounded bg-success text-on-success font-label text-label-sm cursor-pointer"
              >
                View Receipt in Activity
              </button>
              <button
                type="button"
                onClick={closeListingDetail}
                className="min-h-[38px] px-3 rounded border border-success text-on-success-container font-label text-label-sm cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
