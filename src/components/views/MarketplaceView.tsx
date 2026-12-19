import { useMemo, useState } from 'react';
import {
  BadgeCheck,
  Bell,
  MapPin,
  Plus,
  Search,
  SearchX,
  ShoppingCart,
  Star,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MARKETPLACE_CATEGORIES, formatNaira, getInstitutionShortName } from '../../data/seed';
import { MarketplaceCategory } from '../../types';
import { TopBrandLink } from '../BrandMark';
import { DesktopTopNav } from '../DesktopTopNav';
import { MobileBottomNav } from '../MobileBottomNav';
import { SafeImage } from '../SafeImage';

export function MarketplaceView() {
  const {
    user,
    listings,
    cartCount,
    unreadNotificationsCount,
    navigate,
    openListingDetail,
    openNotifications,
  } = useApp();

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<MarketplaceCategory>('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return listings.filter((item) => {
      const catMatch = activeCategory === 'all' || item.cat === activeCategory;
      const textMatch =
        !q ||
        `${item.title} ${item.vendorName} ${item.area} ${item.desc}`.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [listings, activeCategory, search]);

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <TopBrandLink />
            <DesktopTopNav active="marketplace" />
          </div>

          {/* Search Bar & Header Actions */}
          <div className="flex items-center gap-gutter-sm">
            <label className="flex-1 flex flex-col min-w-0">
              <span className="sr-only">Search campus listings</span>
              <div className="relative flex items-center">
                <Search
                  className="w-5 h-5 absolute left-3 text-text-secondary pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search food, thrift, chargers, printing..."
                  className="w-full min-h-[44px] pl-10 pr-gutter-md py-gutter-sm rounded-full border border-outline-variant bg-surface text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            </label>

            <button
              type="button"
              onClick={openNotifications}
              aria-label="View notifications"
              className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface hover:bg-surface-muted cursor-pointer shrink-0 transition-colors duration-150"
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
              aria-label="View shopping cart"
              className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface hover:bg-surface-muted cursor-pointer shrink-0 transition-colors duration-150"
            >
              <ShoppingCart className="w-5 h-5" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-accent text-on-accent font-label text-label-sm tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate('post')}
              aria-label="Post a new listing"
              className="inline-flex items-center justify-center min-h-[44px] px-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-150 cursor-pointer shrink-0"
            >
              <Plus className="w-5 h-5" aria-hidden="true" />
              <span className="hidden sm:inline ml-1 font-label text-label-lg whitespace-nowrap">
                Post
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-page-margin pt-gutter-lg uk-main-with-bottom-nav flex flex-col gap-gutter-lg">
        {/* Section Header + Result Count + Category Filter Pills */}
        <section className="flex flex-col gap-gutter-md" aria-labelledby="marketplace-heading">
          <div className="flex items-baseline justify-between gap-gutter-sm">
            <div>
              <h1 id="marketplace-heading" className="font-headline text-headline-lg text-on-surface">
                Campus Marketplace
              </h1>
              <p className="font-body text-body-sm text-text-secondary">
                Verified {getInstitutionShortName(user.institution)} student vendors &amp; services
              </p>
            </div>
            <span className="font-mono text-mono-md text-text-secondary tabular-nums whitespace-nowrap shrink-0">
              {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="uk-scroll-strip" role="tablist" aria-label="Marketplace categories">
            {MARKETPLACE_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id as MarketplaceCategory)}
                  className={`shrink-0 min-h-10 px-gutter-md py-gutter-xs rounded-full font-label text-label-sm cursor-pointer transition-colors duration-150 whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-card text-on-surface border border-outline-variant hover:bg-surface-muted'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Listings Grid */}
        <section aria-label="Marketplace listings">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="h-full bg-surface-card text-on-surface-card border border-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => openListingDetail(item)}
                        className="block w-full p-0 border-0 bg-transparent cursor-pointer"
                        aria-label={`View details for ${item.title}`}
                      >
                        <SafeImage
                          src={item.img}
                          alt={item.title}
                          fallbackLabel={item.title}
                          className="w-full aspect-[4/3] object-cover bg-surface-muted block"
                        />
                      </button>
                      <span className="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-container text-on-accent-container">
                        <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span className="font-label text-label-sm tabular-nums">{item.rating}</span>
                      </span>
                    </div>

                    <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                      <h2 className="font-title text-title-md text-on-surface-card text-balance">
                        {item.title}
                      </h2>
                      <p className="font-mono text-mono-md text-primary tabular-nums">
                        {formatNaira(item.price)}
                      </p>
                      <div className="flex flex-wrap items-center gap-gutter-xs">
                        <button
                          type="button"
                          onClick={() => navigate('vendor', { vendorId: item.vendorId })}
                          className="font-body text-body-sm text-on-surface-card hover:text-primary hover:underline cursor-pointer bg-transparent border-0 p-0"
                        >
                          {item.vendorName}
                        </button>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container">
                          <BadgeCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span className="font-label text-label-sm">Verified Student</span>
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-text-secondary flex items-center gap-1">
                        <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.area}</span>
                      </p>
                    </div>
                  </div>

                  <footer className="px-gutter-lg pb-gutter-lg pt-gutter-xs">
                    <button
                      type="button"
                      onClick={() => openListingDetail(item)}
                      className="w-full inline-flex items-center justify-center min-h-[44px] px-gutter-md py-gutter-sm rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-150 font-label text-label-lg cursor-pointer"
                    >
                      Contact / View Details
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <SearchX className="w-9 h-9 text-text-secondary" aria-hidden="true" />
              <h3 className="font-title text-title-md text-on-surface">
                No campus listings match that filter
              </h3>
              <p className="font-body text-body-sm text-text-secondary">
                Try another keyword or reset to All categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setActiveCategory('all');
                }}
                className="mt-1 inline-flex items-center justify-center min-h-[44px] px-gutter-lg rounded bg-surface-muted text-on-surface-muted hover:bg-outline-variant/60 font-label text-label-lg cursor-pointer"
              >
                Show All Listings
              </button>
            </div>
          )}
        </section>
      </main>

      <MobileBottomNav thirdTab="post" active="marketplace" />
    </div>
  );
}
