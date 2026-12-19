import { useState } from 'react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  FileSearch,
  Store,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { IMAGES, LOST_FOUND_CATEGORIES, MARKETPLACE_CATEGORIES } from '../../data/seed';
import { CampusZone, Listing, LostFoundItem } from '../../types';
import { TopBrandLink } from '../BrandMark';
import { DesktopTopNav } from '../DesktopTopNav';
import { MobileBottomNav } from '../MobileBottomNav';

type PostMode = 'marketplace' | 'lostfound';

export function PostItemView() {
  const { addListing, addLostFoundReport, navigate } = useApp();

  const [mode, setMode] = useState<PostMode>('marketplace');
  const [lfStatus, setLfStatus] = useState<'lost' | 'found'>('lost');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [desc, setDesc] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoName, setPhotoName] = useState('');

  const [showError, setShowError] = useState(false);
  const [titleError, setTitleError] = useState(false);
  const [publishedType, setPublishedType] = useState<PostMode | null>(null);

  const isLF = mode === 'lostfound';

  const handleModeSwitch = (next: PostMode) => {
    setMode(next);
    setCategory('');
    setShowError(false);
    setTitleError(false);
    setPublishedType(null);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validTitle = title.trim().length > 2;
    const valid = validTitle && Boolean(category) && Boolean(location);
    setTitleError(!validTitle);
    setShowError(!valid);

    if (!valid) {
      setPublishedType(null);
      return;
    }

    if (isLF) {
      addLostFoundReport({
        status: lfStatus,
        title: title.trim(),
        cat: category as LostFoundItem['cat'],
        loc: location as CampusZone,
        desc,
        img: photoUrl || undefined,
      });
    } else {
      const fallbackImg =
        category === 'food'
          ? IMAGES.meatpie
          : category === 'fashion'
          ? IMAGES.thrift
          : category === 'printing'
          ? IMAGES.printing
          : IMAGES.charger;
      addListing({
        title: title.trim(),
        cat: category as Listing['cat'],
        price: Number(price) || 0,
        area: location,
        desc,
        img: photoUrl || fallbackImg,
      });
    }

    setPublishedType(mode);
    setTitle('');
    setCategory('');
    setPrice('');
    setLocation('');
    setDesc('');
    setPhotoUrl('');
    setPhotoName('');
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      {/* Shared Top Navigation */}
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
          <TopBrandLink />
          <DesktopTopNav active="post" />
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-page-margin pt-gutter-lg uk-main-with-bottom-nav flex flex-col gap-gutter-lg">
        <section className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-on-surface">Post to Uni Konet</h1>
          <p className="font-body text-body-md text-text-secondary">
            List an item for sale or report a lost/found item on JOSTUM campus.
          </p>
        </section>

        {/* Validation Error Alert */}
        {showError && (
          <div
            role="alert"
            className="bg-error-container text-on-error-container border border-error rounded-md p-gutter-md flex items-start gap-gutter-sm"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md">
                Please complete the required fields
              </span>
              <span className="font-body text-body-sm">
                Enter an item title, select a category, and specify a campus location before
                publishing.
              </span>
            </div>
          </div>
        )}

        {/* Success Alert */}
        {publishedType && (
          <div
            role="status"
            className="bg-success-container text-on-success-container border border-success rounded-md p-gutter-md flex items-start gap-gutter-sm"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-gutter-xs flex-1">
              <span className="font-title text-title-md">Published to JOSTUM Campus Feed</span>
              <span className="font-body text-body-sm">
                Your post is now live for verified students to view and contact you.
              </span>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    navigate(publishedType === 'lostfound' ? 'lost-and-found' : 'marketplace')
                  }
                  className="min-h-[38px] px-4 rounded bg-success text-on-success font-label text-label-sm cursor-pointer"
                >
                  {publishedType === 'lostfound'
                    ? 'View in Lost & Found'
                    : 'View in Marketplace'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-surface-card border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-lg"
        >
          {/* Mode Selector */}
          <fieldset className="flex flex-col gap-gutter-sm border-0 p-0 m-0">
            <legend className="font-label text-label-lg text-on-surface mb-2">
              What are you posting?
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                aria-pressed={!isLF}
                onClick={() => handleModeSwitch('marketplace')}
                className={`min-h-[48px] px-gutter-md py-gutter-sm rounded flex items-center justify-center gap-gutter-xs font-label text-label-lg cursor-pointer transition-colors duration-150 ${
                  !isLF
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface text-on-surface border border-outline-variant hover:bg-surface-muted'
                }`}
              >
                <Store className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Marketplace Listing</span>
              </button>
              <button
                type="button"
                aria-pressed={isLF}
                onClick={() => handleModeSwitch('lostfound')}
                className={`min-h-[48px] px-gutter-md py-gutter-sm rounded flex items-center justify-center gap-gutter-xs font-label text-label-lg cursor-pointer transition-colors duration-150 ${
                  isLF
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface text-on-surface border border-outline-variant hover:bg-surface-muted'
                }`}
              >
                <FileSearch className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Lost &amp; Found Report</span>
              </button>
            </div>
          </fieldset>

          {/* Lost / Found Sub-type */}
          {isLF && (
            <div className="grid grid-cols-2 gap-gutter-sm">
              <label className="flex items-center gap-gutter-sm p-gutter-md rounded border border-outline-variant bg-surface cursor-pointer">
                <input
                  type="radio"
                  name="lf_status"
                  value="lost"
                  checked={lfStatus === 'lost'}
                  onChange={() => setLfStatus('lost')}
                  className="accent-primary"
                />
                <span className="font-label text-label-lg text-on-surface">I Lost an Item</span>
              </label>
              <label className="flex items-center gap-gutter-sm p-gutter-md rounded border border-outline-variant bg-surface cursor-pointer">
                <input
                  type="radio"
                  name="lf_status"
                  value="found"
                  checked={lfStatus === 'found'}
                  onChange={() => setLfStatus('found')}
                  className="accent-primary"
                />
                <span className="font-label text-label-lg text-on-surface">I Found an Item</span>
              </label>
            </div>
          )}

          {/* Title */}
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-on-surface">Item Title *</span>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (titleError && e.target.value.trim().length > 2) setTitleError(false);
              }}
              placeholder="e.g. HP 65W Laptop Charger or JOSTUM ID Card"
              className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
            {titleError && (
              <span role="alert" className="font-body text-body-sm text-error">
                Please enter a clear title.
              </span>
            )}
          </label>

          {/* Category & Price Row */}
          <div className={`grid grid-cols-1 ${isLF ? '' : 'sm:grid-cols-2'} gap-gutter-md`}>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface">Category *</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface-card text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                <option value="">Select category</option>
                {(isLF ? LOST_FOUND_CATEGORIES : MARKETPLACE_CATEGORIES)
                  .filter((c) => c.id !== 'all')
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
              </select>
            </label>

            {!isLF && (
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Price (₦ Naira)</span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g. 3500"
                  className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-mono text-mono-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
            )}
          </div>

          {/* Campus Location / Area */}
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-on-surface">
              Campus Location / Area *
            </span>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface-card text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option value="">Choose JOSTUM area</option>
              <option value="North Core">North Core (Engineering / Science)</option>
              <option value="South Core">South Core (Admin / Agric)</option>
              <option value="Hostels">Hostels (Male / Female Blocks)</option>
              <option value="Library">University Library</option>
            </select>
          </label>

          {/* Description */}
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-on-surface">Description</span>
            <textarea
              rows={3}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Include condition, pick-up hours, or identifying marks..."
              className="w-full p-gutter-md rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </label>

          {/* Photo Upload Dropzone */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-on-surface">
              Photo (Compressed for low data)
            </span>
            {photoUrl ? (
              <div className="relative rounded-md overflow-hidden border border-outline-variant bg-surface p-2 flex items-center gap-3">
                <img
                  src={photoUrl}
                  alt="Upload preview"
                  className="w-20 h-20 rounded object-cover border border-outline-variant shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-label text-label-sm text-on-surface truncate">
                    {photoName || 'Uploaded photo'}
                  </p>
                  <p className="font-body text-body-sm text-text-secondary">
                    Ready to publish with post
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPhotoUrl('');
                    setPhotoName('');
                  }}
                  aria-label="Remove uploaded photo"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card border border-outline-variant text-text-secondary hover:text-error cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <label className="uk-dropzone p-gutter-lg flex flex-col items-center justify-center gap-gutter-xs text-center cursor-pointer">
                <Camera className="w-7 h-7 text-primary" aria-hidden="true" />
                <span className="font-label text-label-lg text-on-surface">
                  Tap to upload photo
                </span>
                <span className="font-body text-body-sm text-text-secondary">
                  JPG or PNG up to 2MB
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="sr-only"
                />
              </label>
            )}
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] px-gutter-lg rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer transition-colors duration-150"
          >
            {isLF ? 'Submit Lost & Found Report' : 'Publish Marketplace Listing'}
          </button>
        </form>
      </main>

      <MobileBottomNav thirdTab="post" active="post" />
    </div>
  );
}
