import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function NotificationsModal() {
  const {
    notifModalOpen,
    closeNotifications,
    notifications,
    markAllNotificationsRead,
    navigate,
  } = useApp();

  if (!notifModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B1C30]/55 flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notif-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeNotifications();
      }}
    >
      <div className="w-full max-w-[520px] max-h-[90vh] overflow-y-auto bg-surface-card rounded-t-lg sm:rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 id="notif-title" className="font-headline text-headline-md text-on-surface">
            Notifications
          </h2>
          <button
            type="button"
            onClick={closeNotifications}
            aria-label="Close notifications"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface hover:bg-surface-muted cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {notifications.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.targetRoute)}
              className="w-full text-left bg-surface border border-outline-variant rounded-md p-gutter-md flex flex-col gap-1 hover:border-primary transition-colors duration-150 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-title text-title-md text-on-surface">{item.title}</span>
                {item.unread && (
                  <span
                    className="w-2 h-2 rounded-full bg-accent shrink-0"
                    aria-label="Unread notification"
                  />
                )}
              </div>
              <span className="font-body text-body-sm text-text-secondary">
                {item.subtitle} • {item.timeAgo}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={markAllNotificationsRead}
          className="w-full min-h-[44px] rounded bg-surface-muted text-on-surface-muted hover:bg-outline-variant/60 font-label text-label-lg cursor-pointer transition-colors duration-150"
        >
          Mark all as read
        </button>
      </div>
    </div>
  );
}
