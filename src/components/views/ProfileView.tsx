import { useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  MessageSquare,
  Pencil,
  ReceiptText,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  IMAGES,
  INSTITUTION_GROUPS,
  formatNaira,
  getInstitutionShortName,
} from '../../data/seed';
import { TopBrandLink } from '../BrandMark';
import { DesktopTopNav } from '../DesktopTopNav';
import { MobileBottomNav } from '../MobileBottomNav';
import { SafeImage } from '../SafeImage';

const LEVEL_OPTIONS = ['100L', '200L', '300L', '400L', '500L', 'Postgraduate'];
const CAMPUS_ZONES = ['North Core', 'South Core', 'Hostels', 'Off-Campus'];

function resizeImageFile(file: File, maxSize = 320): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        reject(new Error('Invalid image data'));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function ProfileView() {
  const {
    user,
    isAdmin,
    activityLog,
    listings,
    lostFound,
    unreadMessagesCount,
    navigate,
    updateProfile,
    signOut,
    showToast,
  } = useApp();

  const quickFileRef = useRef<HTMLInputElement | null>(null);
  const modalFileRef = useRef<HTMLInputElement | null>(null);

  const [editOpen, setEditOpen] = useState(false);
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [institution, setInstitution] = useState(user.institution);
  const [department, setDepartment] = useState(user.department);
  const [level, setLevel] = useState(user.level);
  const [campusZone, setCampusZone] = useState(user.campusZone);
  const [matric, setMatric] = useState(user.matric);
  const [avatarDraft, setAvatarDraft] = useState(user.avatar);
  const [formError, setFormError] = useState('');

  const myListings = listings.filter((l) => l.isOwnerPost);
  const myLostReports = lostFound.filter((r) => r.isOwnerPost);

  const activeListingCount = Math.max(3, myListings.length + 2);
  const lostReportCount = Math.max(1, myLostReports.length);
  const schoolShort = getInstitutionShortName(user.institution);

  const openEditModal = () => {
    setFullName(user.fullName);
    setEmail(user.email);
    setInstitution(user.institution);
    setDepartment(user.department);
    setLevel(user.level);
    setCampusZone(user.campusZone);
    setMatric(user.matric);
    setAvatarDraft(user.avatar);
    setFormError('');
    setEditOpen(true);
  };

  const handleQuickAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (JPG or PNG)');
      return;
    }
    try {
      const dataUrl = await resizeImageFile(file);
      updateProfile({ avatar: dataUrl }, 'Profile picture updated');
    } catch {
      showToast('Could not upload that image. Please try another photo.');
    } finally {
      if (quickFileRef.current) quickFileRef.current.value = '';
    }
  };

  const handleModalAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFormError('Please select a valid image file (JPG or PNG).');
      return;
    }
    try {
      const dataUrl = await resizeImageFile(file);
      setAvatarDraft(dataUrl);
      setFormError('');
    } catch {
      setFormError('Could not process that image. Please try another photo.');
    } finally {
      if (modalFileRef.current) modalFileRef.current.value = '';
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!email.trim()) {
      setFormError('Please enter your student email.');
      return;
    }
    if (!institution.trim()) {
      setFormError('Please select your university or institution.');
      return;
    }
    updateProfile(
      {
        fullName,
        email,
        institution,
        department,
        level,
        campusZone,
        matric,
        avatar: avatarDraft,
      },
      'Profile saved successfully'
    );
    setEditOpen(false);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      {/* Shared Top Bar */}
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
          <TopBrandLink />
          <DesktopTopNav active="profile" />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-page-margin pt-gutter-lg uk-main-with-bottom-nav flex flex-col gap-gutter-lg">
        {/* Student Identity Header */}
        <section className="bg-surface-card border border-outline-variant rounded-md p-gutter-lg flex items-start sm:items-center justify-between gap-gutter-md flex-wrap">
          <div className="flex items-center gap-gutter-md min-w-0">
            <div className="relative shrink-0">
              <SafeImage
                src={user.avatar}
                alt={`Profile photo of ${user.fullName}`}
                className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full object-cover border border-outline-variant block"
              />
              <button
                type="button"
                onClick={() => quickFileRef.current?.click()}
                aria-label="Upload profile picture"
                title="Change profile picture"
                className="absolute -bottom-1 -right-1 inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary text-on-primary border-2 border-surface-card hover:bg-primary-hover cursor-pointer transition-colors duration-150"
              >
                <Camera className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <input
                ref={quickFileRef}
                type="file"
                accept="image/*"
                onChange={handleQuickAvatarUpload}
                className="sr-only"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs min-w-0">
              <h1 className="font-headline text-headline-md text-on-surface">{user.fullName}</h1>
              <p className="font-body text-body-sm text-text-secondary flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span className="truncate">{user.institution}</span>
              </p>
              <p className="font-body text-body-sm text-text-secondary">
                {user.department} • {user.level} • {user.campusZone}
              </p>
              <span className="font-mono text-label-sm text-primary tabular-nums">
                MATRIC: {user.matric}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-gutter-xs shrink-0">
            <button
              type="button"
              onClick={openEditModal}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-gutter-md rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-sm cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-150"
            >
              <Pencil className="w-4 h-4" aria-hidden="true" />
              <span>Edit Profile</span>
            </button>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center justify-center min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface text-on-surface hover:bg-surface-muted font-label text-label-sm cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-150"
            >
              Sign Out
            </button>
          </div>
        </section>

        {/* Student Verification Status Card */}
        <article className="bg-surface-card border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <header className="flex items-start justify-between gap-gutter-sm flex-wrap">
            <div className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-container text-on-primary-container shrink-0">
                <ShieldCheck className="w-[22px] h-[22px]" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-title text-title-md text-on-surface">
                  Student Verification Status
                </h2>
                <p className="font-body text-body-sm text-text-secondary">
                  {schoolShort} Campus • Academic Session {user.session}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success-container text-on-success-container shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-label text-label-sm">Verified</span>
            </span>
          </header>
          <p className="font-body text-body-md text-text-secondary">
            Your student ID and {schoolShort} email ({user.email}) are confirmed. You can publish
            marketplace listings, display the Verified Student badge, and claim Lost &amp; Found
            items.
          </p>
        </article>

        {/* Quick Dashboard Metrics */}
        <section className="grid grid-cols-3 gap-gutter-sm" aria-label="Account summary">
          <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-mono text-headline-md text-primary tabular-nums">
              {activeListingCount}
            </span>
            <span className="font-body text-body-sm text-text-secondary">Active Listings</span>
          </div>
          <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-mono text-headline-md text-primary tabular-nums">
              {lostReportCount}
            </span>
            <span className="font-body text-body-sm text-text-secondary">Lost Reports</span>
          </div>
          <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-mono text-headline-md text-on-accent-container tabular-nums">
              {user.rating}
            </span>
            <span className="font-body text-body-sm text-text-secondary">Vendor Rating</span>
          </div>
        </section>

        {/* Quick Hub Links */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm" aria-label="Account tools">
          <button
            type="button"
            onClick={() => navigate('messages')}
            className="w-full text-left bg-surface-card border border-outline-variant hover:border-primary rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm cursor-pointer transition-colors duration-150"
          >
            <div className="flex items-center gap-gutter-sm min-w-0">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-container text-on-primary-container shrink-0">
                <MessageSquare className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-on-surface">Campus Messages</span>
                <span className="font-body text-body-sm text-text-secondary truncate">
                  {unreadMessagesCount > 0
                    ? `${unreadMessagesCount} unread buyer chat`
                    : 'View buyer & seller chats'}
                </span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-text-secondary shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => navigate('transactions')}
            className="w-full text-left bg-surface-card border border-outline-variant hover:border-primary rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm cursor-pointer transition-colors duration-150"
          >
            <div className="flex items-center gap-gutter-sm min-w-0">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent-container text-on-accent-container shrink-0">
                <ReceiptText className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-on-surface">
                  Transactions &amp; Payouts
                </span>
                <span className="font-body text-body-sm text-text-secondary truncate">
                  Orders, sales &amp; ₦50/₦100 fee
                </span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-text-secondary shrink-0" aria-hidden="true" />
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={() => navigate('admin')}
              className="sm:col-span-2 w-full text-left bg-primary text-on-primary border border-primary hover:bg-primary-hover rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm cursor-pointer transition-colors duration-150"
            >
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-card/15 text-on-primary shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-on-primary">Admin Panel</span>
                  <span className="font-body text-body-sm text-primary-container truncate">
                    Monitor {activityLog.length} logged activities, orders, listings &amp; users
                  </span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-on-primary shrink-0" aria-hidden="true" />
            </button>
          )}
        </section>

        {/* My Active Posts */}
        <section className="flex flex-col gap-gutter-md" aria-labelledby="my-posts-heading">
          <div className="flex items-center justify-between">
            <h2 id="my-posts-heading" className="font-headline text-headline-md text-on-surface">
              My Active Posts
            </h2>
            <button
              type="button"
              onClick={() => navigate('post')}
              className="font-label text-label-lg text-primary hover:underline cursor-pointer bg-transparent border-0 p-0"
            >
              + New Post
            </button>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {myListings.map((item) => (
              <article
                key={item.id}
                className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex items-center justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-title text-title-md text-on-surface truncate">
                    {item.title}
                  </span>
                  <span className="font-mono text-body-sm text-primary tabular-nums">
                    {formatNaira(item.price)} • Marketplace
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm shrink-0">
                  Live
                </span>
              </article>
            ))}

            {myLostReports.map((rep) => (
              <article
                key={rep.id}
                className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex items-center justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-title text-title-md text-on-surface truncate">
                    {rep.title}
                  </span>
                  <span className="font-body text-body-sm text-text-secondary">
                    {rep.loc} • Lost &amp; Found
                  </span>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full font-label text-label-sm shrink-0 ${
                    rep.status === 'found'
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-error-container text-on-error-container'
                  }`}
                >
                  {rep.status.toUpperCase()}
                </span>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Edit Profile Modal */}
      {editOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1C30]/55 flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-profile-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditOpen(false);
          }}
        >
          <form
            onSubmit={handleSaveProfile}
            className="w-full max-w-[540px] max-h-[90vh] overflow-y-auto bg-surface-card rounded-t-lg sm:rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 id="edit-profile-title" className="font-headline text-headline-md text-on-surface">
                Edit Profile
              </h2>
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                aria-label="Close edit profile"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface hover:bg-surface-muted cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {formError && (
              <div
                role="alert"
                className="bg-error-container text-on-error-container border border-error rounded-md p-gutter-sm font-body text-body-sm"
              >
                {formError}
              </div>
            )}

            {/* Profile Picture Uploader */}
            <div className="flex items-center gap-gutter-md p-gutter-md rounded-md bg-surface border border-outline-variant">
              <SafeImage
                src={avatarDraft}
                alt="Profile picture preview"
                className="w-16 h-16 rounded-full object-cover border border-outline-variant shrink-0"
              />
              <div className="flex flex-col gap-gutter-xs flex-1 min-w-0">
                <span className="font-label text-label-sm text-on-surface">Profile Picture</span>
                <div className="flex flex-wrap items-center gap-gutter-xs">
                  <button
                    type="button"
                    onClick={() => modalFileRef.current?.click()}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-sm cursor-pointer"
                  >
                    <Camera className="w-4 h-4" aria-hidden="true" />
                    <span>Upload Photo</span>
                  </button>
                  {avatarDraft !== IMAGES.avatar && (
                    <button
                      type="button"
                      onClick={() => setAvatarDraft(IMAGES.avatar)}
                      className="min-h-[38px] px-3 rounded border border-outline-variant bg-surface-card text-text-secondary hover:text-error font-label text-label-sm cursor-pointer"
                    >
                      Reset Default
                    </button>
                  )}
                </div>
                <span className="font-body text-body-sm text-text-secondary">
                  JPG or PNG, automatically resized for fast loading
                </span>
                <input
                  ref={modalFileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleModalAvatarUpload}
                  className="sr-only"
                />
              </div>
            </div>

            {/* Full Name */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface">Full Name *</span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="As on your student ID card"
                className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            {/* University / Institution */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface">
                University / Polytechnic / College *
              </span>
              <select
                required
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                className="w-full min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface-card text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                <option value="">Select your institution...</option>
                {INSTITUTION_GROUPS.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.options.map((opt) => (
                      <option key={opt.value} value={opt.label}>
                        {opt.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>

            {/* Email */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface">Student Email *</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@university.edu.ng"
                className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            {/* Department & Level */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Department</span>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="e.g. Computer Science"
                  className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Level</span>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface-card text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  {LEVEL_OPTIONS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Campus Zone & Matric Number */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Campus Zone</span>
                <select
                  value={campusZone}
                  onChange={(e) => setCampusZone(e.target.value)}
                  className="w-full min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface-card text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  {CAMPUS_ZONES.map((zone) => (
                    <option key={zone} value={zone}>
                      {zone}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Matric Number</span>
                <input
                  type="text"
                  value={matric}
                  onChange={(e) => setMatric(e.target.value)}
                  placeholder="e.g. 21/58402/UE"
                  className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-mono text-mono-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="flex-1 min-h-[46px] rounded border border-outline-variant bg-surface text-on-surface hover:bg-surface-muted font-label text-label-lg cursor-pointer transition-colors duration-150"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 min-h-[46px] rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer transition-colors duration-150"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      <MobileBottomNav thirdTab="post" active="profile" />
    </div>
  );
}
