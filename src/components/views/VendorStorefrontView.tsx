import { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Bell,
  MapPin,
  MessageSquare,
  ShoppingCart,
  Star,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatNaira } from '../../data/seed';
import { Listing } from '../../types';
import { MobileBottomNav } from '../MobileBottomNav';
import { SafeImage } from '../SafeImage';

export function VendorStorefrontView() {
  const {
    activeVendorId,
    getVendorById,
    getVendorListings,
    cartCount,
    unreadNotificationsCount,
    navigate,
    addToCart,
    openChatWithPartner,
    openNotifications,
  } = useApp();

  const vendor = getVendorById(activeVendorId);
  const items = getVendorListings(vendor.id);
  const [recentlyAdded, setRecentlyAdded] = useState<Record<string, boolean>>({});

  const handleAdd = (listing: Listing) => {
    addToCart(listing);
    setRecentlyAdded((prev) => ({ ...prev, [listing.id]: true }));
    window.setTimeout(() => {
      setRecentlyAdded((prev) => ({ ...prev, [listing.id]: false }));
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      {/* Contextual Detail Header */}
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={() => navigate('marketplace')}
              aria-label="Back to Marketplace"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface hover:bg-surface-muted cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <span className="font-headline text-headline-md text-on-surface truncate">
              Student Storefront
            </span>
          </div>

          <div className="flex items-center gap-gutter-xs shrink-0">
            <button
              type="button"
              onClick={openNotifications}
              aria-label="Open notifications"
              className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface hover:bg-surface-muted cursor-pointer"
            >
              <Bell className="w-5 h-5" aria-hidden="true" />
              {unreadNotificationsCount > 0 && (
                <span
                  className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-accent"
                  aria-hidden="true"
                />
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('cart')}
              aria-label="View cart"
              className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface hover:bg-surface-muted cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-accent text-on-accent font-label text-label-sm tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-page-margin pt-gutter-lg uk-main-with-bottom-nav flex flex-col gap-gutter-lg">
        {/* Public Vendor Profile Card */}
        <section
          className="bg-surface-card border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"
          aria-label="Public vendor profile"
        >
          <div className="flex items-start justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md min-w-0">
              <SafeImage
                src={vendor.avatar}
                alt={`${vendor.name} profile photo`}
                className="w-16 h-16 rounded-full object-cover border border-outline-variant shrink-0"
              />
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <div className="flex flex-wrap items-center gap-gutter-xs">
                  <h1 className="font-headline text-headline-md text-on-surface">
                    {vendor.name}
                  </h1>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container">
                    <BadgeCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span className="font-label text-label-sm">Verified Student</span>
                  </span>
                </div>
                <p className="font-title text-title-md text-primary">{vendor.businessName}</p>
                <p className="font-body text-body-sm text-text-secondary">
                  {vendor.institution} • {vendor.dept}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md text-body-sm text-text-secondary">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{vendor.area}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-container text-on-accent-container">
              <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span className="font-label text-label-sm tabular-nums">
                {vendor.rating} ({vendor.reviewCount} reviews)
              </span>
            </span>
          </div>

          <p className="font-body text-body-md text-on-surface text-pretty">{vendor.bio}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            <button
              type="button"
              onClick={() =>
                openChatWithPartner(vendor.name, vendor.businessName, vendor.id)
              }
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-gutter-md rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer transition-colors duration-150"
            >
              <MessageSquare className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Message Seller</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('cart')}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-gutter-md rounded bg-surface-card text-primary border border-outline-variant hover:bg-surface-muted font-label text-label-lg cursor-pointer transition-colors duration-150"
            >
              <ShoppingCart className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>View Cart</span>
            </button>
          </div>
        </section>

        {/* Active Storefront Listings */}
        <section className="flex flex-col gap-gutter-md" aria-labelledby="store-listings-heading">
          <div className="flex items-baseline justify-between">
            <h2 id="store-listings-heading" className="font-headline text-headline-md text-on-surface">
              Active Listings
            </h2>
            <span className="font-mono text-label-sm text-text-secondary tabular-nums">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {items.map((item) => {
              const added = Boolean(recentlyAdded[item.id]);
              return (
                <article
                  key={item.id}
                  className="bg-surface-card border border-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <SafeImage
                      src={item.img}
                      alt={item.title}
                      fallbackLabel={item.title}
                      className="w-full aspect-[4/3] object-cover bg-surface-muted block"
                    />
                    <div className="p-gutter-md flex flex-col gap-gutter-xs">
                      <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                      <p className="font-mono text-mono-md text-primary tabular-nums">
                        {formatNaira(item.price)}
                      </p>
                      <p className="font-body text-body-sm text-text-secondary">
                        {item.stockNote || 'In stock • Ready for campus delivery'}
                      </p>
                    </div>
                  </div>
                  <footer className="px-gutter-md pb-gutter-md">
                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-gutter-md rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer transition-colors duration-150"
                    >
                      <ShoppingCart className="w-[18px] h-[18px]" aria-hidden="true" />
                      <span>{added ? 'Added to Cart ✓' : 'Add to Cart'}</span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </section>

        {/* Verified Student Reviews */}
        <section className="flex flex-col gap-gutter-md" aria-labelledby="reviews-heading">
          <h2 id="reviews-heading" className="font-headline text-headline-md text-on-surface">
            Student Reviews
          </h2>

          <div className="flex flex-col gap-gutter-sm">
            {vendor.reviews.map((rev) => (
              <article
                key={rev.id}
                className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-title text-title-md text-on-surface">{rev.reviewer}</span>
                  <span className="font-label text-label-sm text-on-accent-container bg-accent-container px-2 py-0.5 rounded-full tabular-nums">
                    {rev.rating}
                  </span>
                </div>
                <p className="font-body text-body-sm text-text-secondary">{rev.comment}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <MobileBottomNav thirdTab="post" active="marketplace" />
    </div>
  );
}
