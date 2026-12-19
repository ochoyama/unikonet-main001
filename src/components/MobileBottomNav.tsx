import { FileSearch, MessageSquare, SquarePlus, Store, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RouteId } from '../types';

interface MobileBottomNavProps {
  thirdTab?: 'post' | 'messages';
  active: 'marketplace' | 'lost-and-found' | 'post' | 'messages' | 'profile';
}

export function MobileBottomNav({ thirdTab = 'post', active }: MobileBottomNavProps) {
  const { navigate, unreadMessagesCount } = useApp();

  const items: { id: RouteId; label: string; Icon: typeof Store; badge?: boolean }[] = [
    { id: 'marketplace', label: 'Market', Icon: Store },
    { id: 'lost-and-found', label: 'Lost & Found', Icon: FileSearch },
    thirdTab === 'messages'
      ? { id: 'messages', label: 'Messages', Icon: MessageSquare, badge: unreadMessagesCount > 0 }
      : { id: 'post', label: 'Post', Icon: SquarePlus },
    { id: 'profile', label: 'Profile', Icon: User },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-30 bg-surface-card border-t border-outline-variant md:hidden pb-[env(safe-area-inset-bottom,0px)]"
    >
      <div className="grid grid-cols-4">
        {items.map(({ id, label, Icon, badge }) => {
          const isCurrent = active === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => navigate(id)}
              aria-current={isCurrent ? 'page' : undefined}
              className={`min-h-[56px] flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors duration-150 ${
                isCurrent ? 'text-primary' : 'text-text-secondary hover:text-primary'
              }`}
            >
              <span className="relative inline-flex">
                <Icon className="w-[22px] h-[22px]" aria-hidden="true" />
                {badge && (
                  <span
                    className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-accent"
                    aria-label="Unread messages"
                  />
                )}
              </span>
              <span className="font-label text-label-sm whitespace-nowrap">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
