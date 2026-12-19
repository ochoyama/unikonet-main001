import { useApp } from '../context/AppContext';
import { RouteId } from '../types';

interface DesktopTopNavProps {
  active: 'marketplace' | 'lost-and-found' | 'post' | 'profile' | 'admin';
}

const LINKS: { id: RouteId; label: string }[] = [
  { id: 'marketplace', label: 'Marketplace' },
  { id: 'lost-and-found', label: 'Lost & Found' },
  { id: 'post', label: 'Post / Report' },
  { id: 'profile', label: 'My Profile' },
];

export function DesktopTopNav({ active }: DesktopTopNavProps) {
  const { navigate, isAdmin } = useApp();

  const items = isAdmin ? [...LINKS, { id: 'admin' as RouteId, label: 'Admin' }] : LINKS;

  return (
    <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
      {items.map((link) => {
        const isCurrent = active === link.id;
        return (
          <button
            key={link.id}
            type="button"
            onClick={() => navigate(link.id)}
            aria-current={isCurrent ? 'page' : undefined}
            className={`font-label text-label-lg pb-1 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              isCurrent
                ? 'text-primary border-primary'
                : 'text-text-secondary border-transparent hover:text-primary'
            }`}
          >
            {link.label}
          </button>
        );
      })}
    </nav>
  );
}
