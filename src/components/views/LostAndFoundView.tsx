import { useMemo, useState } from 'react';
import { CreditCard, IdCard, MapPin, Megaphone, Search, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LOST_FOUND_CATEGORIES } from '../../data/seed';
import { LostFoundItem } from '../../types';
import { TopBrandLink } from '../BrandMark';
import { DesktopTopNav } from '../DesktopTopNav';
import { MobileBottomNav } from '../MobileBottomNav';
import { SafeImage } from '../SafeImage';

export function LostAndFoundView() {
  const { lostFound, navigate, submitClaimSighting } = useApp();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'lost' | 'found'>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [claimItem, setClaimItem] = useState<LostFoundItem | null>(null);
  const [claimNote, setClaimNote] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return lostFound.filter((item) => {
      const matchStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchCat = categoryFilter === 'all' || item.cat === categoryFilter;
      const matchLoc = locationFilter === 'all' || item.loc === locationFilter;
      const matchSearch =
        !q ||
        `${item.title} ${item.loc} ${item.locationDetail} ${item.reporterName}`
          .toLowerCase()
          .includes(q);
      return matchStatus && matchCat && matchLoc && matchSearch;
    });
  }, [lostFound, statusFilter, categoryFilter, locationFilter, search]);

  const handleSubmitClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!claimItem) return;
    submitClaimSighting(claimItem, claimNote);
    setClaimNote('');
    setClaimItem(null);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      {/* Shared Top Bar */}
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <TopBrandLink />
            <DesktopTopNav active="lost-and-found" />
          </div>

          <div className="flex items-center gap-gutter-sm">
            <label className="flex-1 flex flex-col min-w-0">
              <span className="sr-only">Search lost or found items</span>
              <div className="relative flex items-center">
                <Search
                  className="w-5 h-5 absolute left-3 text-text-secondary pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search ID card, ATM card, keys, Library..."
                  className="w-full min-h-[44px] pl-10 pr-gutter-md py-gutter-sm rounded-full border border-outline-variant bg-surface text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            </label>
            <button
              type="button"
              onClick={() => navigate('post')}
              aria-label="Report lost or found item"
              className="inline-flex items-center justify-center min-h-[44px] px-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-150 cursor-pointer shrink-0"
            >
              <Megaphone className="w-5 h-5" aria-hidden="true" />
              <span className="hidden sm:inline ml-1.5 font-label text-label-lg whitespace-nowrap">
                Report
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-page-margin pt-gutter-lg uk-main-with-bottom-nav flex flex-col gap-gutter-lg">
        {/* Heading & Filters */}
        <section className="flex flex-col gap-gutter-md" aria-labelledby="lf-heading">
          <div className="flex items-baseline justify-between gap-gutter-sm">
            <div>
              <h1 id="lf-heading" className="font-headline text-headline-lg text-on-surface">
                Lost &amp; Found Hub
              </h1>
              <p className="font-body text-body-sm text-text-secondary">
                Verified campus sightings &amp; recovery desk
              </p>
            </div>
            <span className="font-mono text-mono-md text-text-secondary tabular-nums whitespace-nowrap shrink-0">
              {filtered.length} {filtered.length === 1 ? 'report' : 'reports'}
            </span>
          </div>

          {/* Status Toggle */}
          <div
            className="grid grid-cols-3 gap-gutter-xs p-1 rounded bg-surface-muted border border-outline-variant"
            role="tablist"
            aria-label="Item status filter"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'lost', label: 'Lost Items' },
                { id: 'found', label: 'Found Items' },
              ] as const
            ).map((tab) => {
              const on = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`min-h-[40px] rounded font-label text-label-lg cursor-pointer transition-colors duration-150 whitespace-nowrap ${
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

          {/* Category & Campus Location Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-text-secondary">Category</span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface-card text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                {LOST_FOUND_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-text-secondary">Campus Location</span>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface-card text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                <option value="all">All Campus Areas</option>
                <option value="North Core">North Core</option>
                <option value="South Core">South Core</option>
                <option value="Hostels">Hostels</option>
                <option value="Library">Library</option>
              </select>
            </label>
          </div>
        </section>

        {/* Lost & Found Feed */}
        <section aria-label="Lost and found reports">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {filtered.map((item) => {
                const isFound = item.status === 'found';
                return (
                  <article
                    key={item.id}
                    className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-md"
                  >
                    <div className="flex gap-gutter-md">
                      {item.img ? (
                        <SafeImage
                          src={item.img}
                          alt={item.title}
                          fallbackLabel={item.title}
                          className="w-24 h-24 rounded object-cover bg-surface-muted shrink-0"
                        />
                      ) : (
                        <div className="w-24 h-24 rounded bg-surface-muted flex items-center justify-center border border-outline-variant shrink-0">
                          {item.iconFallback === 'credit_card' ? (
                            <CreditCard className="w-8 h-8 text-primary" aria-hidden="true" />
                          ) : (
                            <IdCard className="w-8 h-8 text-primary" aria-hidden="true" />
                          )}
                        </div>
                      )}

                      <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                        <div className="flex items-center justify-between gap-gutter-xs flex-wrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                              isFound
                                ? 'bg-success-container text-on-success-container'
                                : 'bg-error-container text-on-error-container'
                            }`}
                          >
                            {isFound ? 'FOUND' : 'LOST'}
                          </span>
                          <span className="font-mono text-label-sm text-text-secondary tabular-nums whitespace-nowrap">
                            {item.timestamp}
                          </span>
                        </div>
                        <h2 className="font-title text-title-md text-on-surface text-balance">
                          {item.title}
                        </h2>
                        <p className="font-body text-body-sm text-text-secondary flex items-center gap-1">
                          <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span className="truncate">{item.locationDetail}</span>
                        </p>
                      </div>
                    </div>

                    <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-outline-variant">
                      <button
                        type="button"
                        onClick={() =>
                          item.reporterVendorId
                            ? navigate('vendor', { vendorId: item.reporterVendorId })
                            : navigate('profile')
                        }
                        className="inline-flex items-center gap-gutter-xs text-on-surface hover:text-primary min-h-[36px] bg-transparent border-0 p-0 cursor-pointer text-left"
                      >
                        <SafeImage
                          src={item.reporterAvatar}
                          alt={`${item.reporterName} profile`}
                          className="w-7 h-7 rounded-full object-cover border border-outline-variant shrink-0"
                        />
                        <div className="flex flex-col">
                          <span className="font-label text-label-sm leading-tight">
                            {item.reporterName}
                          </span>
                          <span className="font-body text-body-sm text-primary leading-tight">
                            View profile
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setClaimItem(item);
                          setClaimNote('');
                        }}
                        className={`inline-flex items-center justify-center min-h-[44px] px-gutter-md rounded font-label text-label-lg cursor-pointer transition-colors duration-150 whitespace-nowrap shrink-0 ${
                          isFound
                            ? 'bg-primary text-on-primary hover:bg-primary-hover'
                            : 'bg-surface-card text-primary border border-outline-variant hover:bg-surface-muted'
                        }`}
                      >
                        {isFound ? 'Claim Item' : 'Report Sighting'}
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <h3 className="font-title text-title-md text-on-surface">
                No Lost &amp; Found reports match your filter
              </h3>
              <p className="font-body text-body-sm text-text-secondary">
                Try clearing your filters or submit a new campus report.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setStatusFilter('all');
                  setCategoryFilter('all');
                  setLocationFilter('all');
                }}
                className="min-h-[44px] px-gutter-lg rounded bg-surface-muted text-on-surface-muted font-label text-label-lg cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Claim / Sighting Confirmation Modal */}
      {claimItem && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1C30]/55 flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="claim-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setClaimItem(null);
          }}
        >
          <form
            onSubmit={handleSubmitClaim}
            className="w-full max-w-[520px] max-h-[90vh] overflow-y-auto bg-surface-card rounded-t-lg sm:rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between">
              <h2 id="claim-modal-title" className="font-headline text-headline-md text-on-surface">
                Verify &amp; Contact
              </h2>
              <button
                type="button"
                onClick={() => setClaimItem(null)}
                aria-label="Close modal"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface hover:bg-surface-muted cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <p className="font-title text-title-md text-primary">{claimItem.title}</p>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface">
                Identifying detail or sighting note
              </span>
              <textarea
                rows={3}
                value={claimNote}
                onChange={(e) => setClaimNote(e.target.value)}
                placeholder="Describe a unique mark, matric number, or where you saw it..."
                className="w-full p-gutter-md rounded border border-outline-variant bg-surface text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="w-full min-h-[44px] rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer transition-colors duration-150"
            >
              Send Verified Message
            </button>
          </form>
        </div>
      )}

      <MobileBottomNav thirdTab="post" active="lost-and-found" />
    </div>
  );
}
