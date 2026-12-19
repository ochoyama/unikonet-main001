import { CheckCircle2 } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { ListingDetailModal } from './components/ListingDetailModal';
import { NotificationsModal } from './components/NotificationsModal';
import { MarketplaceView } from './components/views/MarketplaceView';
import { LostAndFoundView } from './components/views/LostAndFoundView';
import { VendorStorefrontView } from './components/views/VendorStorefrontView';
import { MessagesView } from './components/views/MessagesView';
import { CartView } from './components/views/CartView';
import { TransactionsView } from './components/views/TransactionsView';
import { PostItemView } from './components/views/PostItemView';
import { ProfileView } from './components/views/ProfileView';
import { AdminPanelView } from './components/views/AdminPanelView';
import { OnboardingView } from './components/views/OnboardingView';

function AppShell() {
  const { route, toast } = useApp();

  const renderView = () => {
    switch (route) {
      case 'marketplace':
        return <MarketplaceView />;
      case 'lost-and-found':
        return <LostAndFoundView />;
      case 'vendor':
        return <VendorStorefrontView />;
      case 'messages':
        return <MessagesView />;
      case 'cart':
        return <CartView />;
      case 'transactions':
        return <TransactionsView />;
      case 'post':
        return <PostItemView />;
      case 'profile':
        return <ProfileView />;
      case 'admin':
        return <AdminPanelView />;
      case 'auth':
        return <OnboardingView />;
      default:
        return <MarketplaceView />;
    }
  };

  return (
    <>
      {renderView()}
      <ListingDetailModal />
      <NotificationsModal />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-on-surface text-surface-card px-4 py-2.5 rounded-full border border-outline-variant/20 shadow-md flex items-center gap-2 font-label text-label-sm whitespace-nowrap max-w-[92vw]"
        >
          <CheckCircle2 className="w-4 h-4 text-primary-container shrink-0" aria-hidden="true" />
          <span className="truncate">{toast}</span>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
