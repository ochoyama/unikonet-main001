import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, BadgeCheck, ImagePlus, Send, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MobileBottomNav } from '../MobileBottomNav';
import { SafeImage } from '../SafeImage';

const QUICK_REPLIES = [
  'Is this still available?',
  "I'm at Library Gate",
  'Sent payment via Paystack',
];

export function MessagesView() {
  const { threads, activeThreadId, setActiveThread, sendMessage, navigate } = useApp();
  const [draft, setDraft] = useState('');
  const [pendingImageUrl, setPendingImageUrl] = useState('');
  const [pendingImageName, setPendingImageName] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const activeThread = threads.find((t) => t.id === activeThreadId) || threads[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages.length, activeThread?.id]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPendingImageUrl(reader.result);
        setPendingImageName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearPendingImage = () => {
    setPendingImageUrl('');
    setPendingImageName('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread) return;
    if (!draft.trim() && !pendingImageUrl) return;
    sendMessage(activeThread.id, draft, pendingImageUrl || undefined, pendingImageName || undefined);
    setDraft('');
    clearPendingImage();
  };

  if (!activeThread) return null;

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      {/* Contextual Header */}
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={() => navigate('marketplace')}
              aria-label="Back to Marketplace"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface hover:bg-surface-muted cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="flex flex-col min-w-0">
              <h1 className="font-headline text-headline-md text-on-surface">Messages</h1>
              <span className="font-body text-body-sm text-text-secondary truncate">
                Real-time buyer, seller &amp; Lost &amp; Found chat
              </span>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0">
            Live
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-page-margin pt-gutter-md uk-main-with-bottom-nav flex flex-col gap-gutter-md">
        {/* Conversation Switcher Strip */}
        <section aria-label="Active conversations" className="uk-scroll-strip">
          {threads.map((thread) => {
            const active = thread.id === activeThread.id;
            return (
              <button
                key={thread.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveThread(thread.id)}
                className={`shrink-0 flex items-center gap-2 px-gutter-md py-gutter-sm rounded-full font-label text-label-sm cursor-pointer transition-colors duration-150 whitespace-nowrap ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-card text-on-surface border border-outline-variant hover:bg-surface-muted'
                }`}
              >
                <SafeImage
                  src={thread.avatar}
                  alt={thread.partnerName}
                  className="w-6 h-6 rounded-full object-cover shrink-0"
                />
                <span>{thread.partnerName}</span>
                {thread.unread && !active && (
                  <span
                    className="w-2 h-2 rounded-full bg-accent shrink-0"
                    aria-label="Unread message"
                  />
                )}
              </button>
            );
          })}
        </section>

        {/* Active Chat Thread Card */}
        <section
          className="bg-surface-card border border-outline-variant rounded-md overflow-hidden flex flex-col"
          aria-label="Chat conversation"
        >
          {/* Thread Header */}
          <div className="p-gutter-md border-b border-outline-variant flex items-center justify-between gap-gutter-sm bg-surface">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <SafeImage
                src={activeThread.avatar}
                alt={activeThread.partnerName}
                className="w-10 h-10 rounded-full object-cover border border-outline-variant shrink-0"
              />
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1">
                  <span className="font-title text-title-md text-on-surface truncate">
                    {activeThread.partnerName}
                  </span>
                  <BadgeCheck className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                </div>
                <span className="font-body text-body-sm text-text-secondary truncate">
                  {activeThread.itemContext}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                activeThread.vendorId
                  ? navigate('vendor', { vendorId: activeThread.vendorId })
                  : navigate('profile')
              }
              className="font-label text-label-sm text-primary hover:underline cursor-pointer bg-transparent border-0 p-0 whitespace-nowrap shrink-0"
            >
              View Profile
            </button>
          </div>

          {/* Messages List */}
          <div className="p-gutter-md flex flex-col gap-gutter-md min-h-[300px] max-h-[520px] overflow-y-auto">
            {activeThread.messages.map((msg) => {
              const isMe = msg.sender === 'me';
              const hasImage = Boolean(msg.imageUrl);
              return (
                <div
                  key={msg.id}
                  className={`max-w-[82%] rounded-md flex flex-col ${
                    hasImage ? 'p-gutter-sm gap-1.5' : 'p-gutter-md gap-1'
                  } ${
                    isMe
                      ? 'self-end bg-primary text-on-primary'
                      : 'self-start bg-surface-muted text-on-surface-muted'
                  }`}
                >
                  {msg.imageUrl && (
                    <SafeImage
                      src={msg.imageUrl}
                      alt={msg.imageAlt || 'Shared photo'}
                      className={`w-full max-w-[220px] h-32 rounded object-cover border ${
                        isMe ? 'border-primary-container' : 'border-outline-variant'
                      }`}
                    />
                  )}
                  {msg.text && (
                    <p
                      className={
                        hasImage ? 'font-body text-body-sm px-1' : 'font-body text-body-md'
                      }
                    >
                      {msg.text}
                    </p>
                  )}
                  <span
                    className={`font-mono text-label-sm tabular-nums ${
                      hasImage ? 'px-1' : ''
                    } ${isMe ? 'text-primary-container' : 'text-text-secondary'}`}
                  >
                    {msg.time}
                    {msg.status ? ` • ${msg.status}` : ''}
                  </span>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-gutter-md pb-gutter-sm uk-scroll-strip">
            {QUICK_REPLIES.map((reply) => (
              <button
                key={reply}
                type="button"
                onClick={() => sendMessage(activeThread.id, reply)}
                className="shrink-0 px-gutter-md py-1.5 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-sm hover:bg-surface-muted cursor-pointer transition-colors duration-150 whitespace-nowrap"
              >
                {reply}
              </button>
            ))}
          </div>

          {/* Pending Image Preview */}
          {pendingImageUrl && (
            <div className="px-gutter-md py-gutter-sm border-t border-outline-variant bg-surface-muted flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <img
                  src={pendingImageUrl}
                  alt="Selected photo preview"
                  className="w-12 h-12 rounded object-cover border border-outline-variant shrink-0"
                />
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-sm text-on-surface truncate">
                    {pendingImageName || 'Photo attached'}
                  </span>
                  <span className="font-body text-body-sm text-text-secondary">
                    Ready to send in chat
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={clearPendingImage}
                aria-label="Remove attached photo"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface border border-outline-variant text-text-secondary hover:text-error cursor-pointer shrink-0"
              >
                <X className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-gutter-md border-t border-outline-variant flex items-center gap-gutter-sm bg-surface"
          >
            <label
              aria-label="Share a picture"
              title="Share a picture"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-card border border-outline-variant text-on-surface hover:bg-surface-muted hover:text-primary cursor-pointer shrink-0"
            >
              <ImagePlus className="w-5 h-5" aria-hidden="true" />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type a message or share a photo..."
              className="flex-1 min-w-0 min-h-[44px] px-gutter-md py-gutter-sm rounded-full border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary text-on-primary hover:bg-primary-hover cursor-pointer shrink-0 transition-colors duration-150"
            >
              <Send className="w-5 h-5" aria-hidden="true" />
            </button>
          </form>
        </section>
      </main>

      <MobileBottomNav thirdTab="messages" active="messages" />
    </div>
  );
}
