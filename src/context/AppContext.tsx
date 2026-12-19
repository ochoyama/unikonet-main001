import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  ADMIN_DEFAULT_NAME,
  ADMIN_EMAIL,
  AMINA_STOREFRONT_COMBO,
  CAMPUS_DELIVERY_FEE,
  INITIAL_ACTIVITY_LOG,
  INITIAL_CART,
  INITIAL_LISTINGS,
  INITIAL_LOST_FOUND,
  INITIAL_NOTIFICATIONS,
  INITIAL_THREADS,
  INITIAL_TRANSACTIONS,
  INITIAL_USER,
  INITIAL_VENDORS,
  calculatePlatformFee,
  formatNaira,
  isAdminEmail,
} from '../data/seed';
import {
  ActivityEvent,
  CartItem,
  ChatThread,
  Listing,
  LostFoundItem,
  NotificationItem,
  RouteId,
  TransactionRecord,
  TransactionStatus,
  UserProfile,
  VendorProfile,
} from '../types';

const STORAGE_KEY = 'uni_konet_state_v1';

interface PersistedState {
  listings: Listing[];
  lostFound: LostFoundItem[];
  cart: CartItem[];
  threads: ChatThread[];
  transactions: TransactionRecord[];
  notifications: NotificationItem[];
  activityLog: ActivityEvent[];
  user: UserProfile;
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        listings: Array.isArray(parsed.listings) && parsed.listings.length ? parsed.listings : INITIAL_LISTINGS,
        lostFound: Array.isArray(parsed.lostFound) && parsed.lostFound.length ? parsed.lostFound : INITIAL_LOST_FOUND,
        cart: Array.isArray(parsed.cart) ? parsed.cart : INITIAL_CART,
        threads: Array.isArray(parsed.threads) && parsed.threads.length ? parsed.threads : INITIAL_THREADS,
        transactions:
          Array.isArray(parsed.transactions) && parsed.transactions.length
            ? parsed.transactions.map((tx) => {
                const commission = calculatePlatformFee(tx.amount);
                return {
                  ...tx,
                  commission,
                  vendorNet: Math.max(0, tx.amount - commission),
                };
              })
            : INITIAL_TRANSACTIONS,
        notifications:
          Array.isArray(parsed.notifications) && parsed.notifications.length
            ? parsed.notifications.map((n) =>
                n.id === 'notif-2' && n.subtitle.includes('₦38 platform fee split')
                  ? { ...n, subtitle: '₦1,500 order confirmed (₦100 platform fee split)' }
                  : n
              )
            : INITIAL_NOTIFICATIONS,
        activityLog:
          Array.isArray(parsed.activityLog) && parsed.activityLog.length
            ? parsed.activityLog
            : INITIAL_ACTIVITY_LOG,
        user: parsed.user ? { ...INITIAL_USER, ...parsed.user } : INITIAL_USER,
      };
    }
  } catch {
    // Fallback to initial seed state if storage is unavailable or corrupted
  }
  return {
    listings: INITIAL_LISTINGS,
    lostFound: INITIAL_LOST_FOUND,
    cart: INITIAL_CART,
    threads: INITIAL_THREADS,
    transactions: INITIAL_TRANSACTIONS,
    notifications: INITIAL_NOTIFICATIONS,
    activityLog: INITIAL_ACTIVITY_LOG,
    user: INITIAL_USER,
  };
}

function parseHashRoute(): { route: RouteId; vendorId: string } {
  const hash = (window.location.hash || '').replace(/^#\/?/, '').trim();
  if (!hash || hash === 'marketplace') return { route: 'marketplace', vendorId: 'amina-yusuf' };
  if (hash === 'lost-and-found') return { route: 'lost-and-found', vendorId: 'amina-yusuf' };
  if (hash.startsWith('vendor/')) {
    const vendorId = hash.slice('vendor/'.length) || 'amina-yusuf';
    return { route: 'vendor', vendorId };
  }
  if (hash === 'vendor') return { route: 'vendor', vendorId: 'amina-yusuf' };
  if (hash === 'messages') return { route: 'messages', vendorId: 'amina-yusuf' };
  if (hash === 'cart') return { route: 'cart', vendorId: 'amina-yusuf' };
  if (hash === 'transactions') return { route: 'transactions', vendorId: 'amina-yusuf' };
  if (hash === 'post') return { route: 'post', vendorId: 'amina-yusuf' };
  if (hash === 'profile') return { route: 'profile', vendorId: 'amina-yusuf' };
  if (hash === 'admin') return { route: 'admin', vendorId: 'amina-yusuf' };
  if (hash === 'auth') return { route: 'auth', vendorId: 'amina-yusuf' };
  return { route: 'marketplace', vendorId: 'amina-yusuf' };
}

function nowTimeLabel(): string {
  return new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

interface AppContextValue {
  route: RouteId;
  previousRoute: RouteId;
  activeVendorId: string;
  activeThreadId: string;
  selectedListing: Listing | null;
  notifModalOpen: boolean;
  toast: string | null;

  listings: Listing[];
  vendors: VendorProfile[];
  lostFound: LostFoundItem[];
  cart: CartItem[];
  threads: ChatThread[];
  transactions: TransactionRecord[];
  notifications: NotificationItem[];
  activityLog: ActivityEvent[];
  user: UserProfile;
  isAdmin: boolean;

  cartCount: number;
  unreadNotificationsCount: number;
  unreadMessagesCount: number;

  navigate: (nextRoute: RouteId, options?: { vendorId?: string; threadId?: string }) => void;
  goBack: (fallback?: RouteId) => void;
  openListingDetail: (listing: Listing) => void;
  closeListingDetail: () => void;
  openNotifications: () => void;
  closeNotifications: () => void;
  markAllNotificationsRead: () => void;
  showToast: (message: string) => void;

  getVendorById: (id: string) => VendorProfile;
  getVendorListings: (vendorId: string) => Listing[];

  addToCart: (listing: Listing) => void;
  updateCartQty: (listingId: string, delta: number) => void;
  removeCartItem: (listingId: string) => void;
  completeCartCheckout: (params: {
    channel: 'Card' | 'Bank' | 'USSD';
    deliveryZone: string;
    note: string;
  }) => { ref: string; total: number; summary: string };
  completeDirectCheckout: (params: {
    listing: Listing;
    channel: 'Card' | 'Bank' | 'USSD';
    deliveryZone: string;
    note: string;
  }) => { ref: string; total: number };

  setActiveThread: (threadId: string) => void;
  openChatWithPartner: (partnerName: string, itemContext: string, vendorId?: string) => void;
  sendMessage: (threadId: string, text: string, imageUrl?: string, imageAlt?: string) => void;

  submitClaimSighting: (item: LostFoundItem, note: string) => void;

  addListing: (input: {
    title: string;
    cat: Listing['cat'];
    price: number;
    area: string;
    desc: string;
    img: string;
  }) => Listing;
  addLostFoundReport: (input: {
    status: LostFoundItem['status'];
    title: string;
    cat: LostFoundItem['cat'];
    loc: LostFoundItem['loc'];
    desc: string;
    img?: string;
  }) => LostFoundItem;

  signIn: (identifier: string) => void;
  registerStudent: (input: {
    fullName: string;
    email: string;
    institution: string;
    campusZone: string;
    department: string;
  }) => void;
  updateProfile: (
    updates: Partial<
      Pick<
        UserProfile,
        'fullName' | 'email' | 'institution' | 'department' | 'level' | 'campusZone' | 'matric' | 'avatar'
      >
    >,
    toastMessage?: string
  ) => void;
  signOut: () => void;

  updateTransactionStatus: (txId: string, status: TransactionStatus) => void;
  deleteListing: (listingId: string) => void;
  deleteLostFoundReport: (reportId: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const initialHash = parseHashRoute();
  const [route, setRoute] = useState<RouteId>(initialHash.route);
  const [previousRoute, setPreviousRoute] = useState<RouteId>('marketplace');
  const [activeVendorId, setActiveVendorId] = useState<string>(initialHash.vendorId);
  const [activeThreadId, setActiveThreadId] = useState<string>('amina-yusuf');
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [notifModalOpen, setNotifModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors (e.g., very large uploaded images)
    }
  }, [state]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setRoute(next.route);
      if (next.route === 'vendor') {
        setActiveVendorId(next.vendorId);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3000);
    return () => window.clearTimeout(t);
  }, [toast]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  const navigate = useCallback(
    (nextRoute: RouteId, options?: { vendorId?: string; threadId?: string }) => {
      setSelectedListing(null);
      setNotifModalOpen(false);
      setRoute((prev) => {
        if (prev !== nextRoute) setPreviousRoute(prev);
        return nextRoute;
      });
      if (options?.vendorId) {
        setActiveVendorId(options.vendorId);
      }
      if (options?.threadId) {
        setActiveThreadId(options.threadId);
        setState((prev) => ({
          ...prev,
          threads: prev.threads.map((th) =>
            th.id === options.threadId ? { ...th, unread: false } : th
          ),
        }));
      }
      const hashTarget =
        nextRoute === 'vendor'
          ? `#/vendor/${options?.vendorId || activeVendorId}`
          : `#/${nextRoute}`;
      if (window.location.hash !== hashTarget) {
        window.history.pushState(null, '', hashTarget);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [activeVendorId]
  );

  const goBack = useCallback(
    (fallback: RouteId = 'marketplace') => {
      navigate(previousRoute && previousRoute !== route ? previousRoute : fallback);
    },
    [navigate, previousRoute, route]
  );

  const getVendorById = useCallback((id: string): VendorProfile => {
    return INITIAL_VENDORS.find((v) => v.id === id) || INITIAL_VENDORS[0];
  }, []);

  const getVendorListings = useCallback(
    (vendorId: string): Listing[] => {
      const own = state.listings.filter((l) => l.vendorId === vendorId);
      if (vendorId === 'amina-yusuf') {
        const hasCombo = own.some((l) => l.id === AMINA_STOREFRONT_COMBO.id);
        return hasCombo ? own : [...own, AMINA_STOREFRONT_COMBO];
      }
      return own;
    },
    [state.listings]
  );

  const openListingDetail = useCallback((listing: Listing) => {
    setSelectedListing(listing);
  }, []);

  const closeListingDetail = useCallback(() => {
    setSelectedListing(null);
  }, []);

  const openNotifications = useCallback(() => setNotifModalOpen(true), []);
  const closeNotifications = useCallback(() => setNotifModalOpen(false), []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
    setNotifModalOpen(false);
    showToast('All notifications marked as read');
  }, [showToast]);

  const addToCart = useCallback(
    (listing: Listing) => {
      setState((prev) => {
        const existing = prev.cart.find((item) => item.listingId === listing.id);
        const vendor = INITIAL_VENDORS.find((v) => v.id === listing.vendorId);
        const vendorLabel = vendor
          ? `${vendor.businessName}`
          : `${listing.vendorName} • ${listing.area}`;
        const nextCart = existing
          ? prev.cart.map((item) =>
              item.listingId === listing.id ? { ...item, qty: item.qty + 1 } : item
            )
          : [
              ...prev.cart,
              {
                listingId: listing.id,
                title: listing.title,
                vendorId: listing.vendorId,
                vendorLabel,
                unitPrice: listing.price,
                qty: 1,
                img: listing.img,
              },
            ];
        return { ...prev, cart: nextCart };
      });
      showToast(`${listing.title} added to cart`);
    },
    [showToast]
  );

  const updateCartQty = useCallback((listingId: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((item) =>
        item.listingId === listingId
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      ),
    }));
  }, []);

  const removeCartItem = useCallback(
    (listingId: string) => {
      setState((prev) => ({
        ...prev,
        cart: prev.cart.filter((item) => item.listingId !== listingId),
      }));
      showToast('Item removed from cart');
    },
    [showToast]
  );

  const completeCartCheckout = useCallback(
    ({
      channel,
      deliveryZone,
      note,
    }: {
      channel: 'Card' | 'Bank' | 'USSD';
      deliveryZone: string;
      note: string;
    }) => {
      const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
      const fee = calculatePlatformFee(subtotal);
      const total = subtotal > 0 ? subtotal + fee + CAMPUS_DELIVERY_FEE : 0;
      const ref = `PSK-UK-${Math.floor(90400 + Math.random() * 599)}`;
      const title =
        state.cart.length === 1
          ? state.cart[0].title
          : `${state.cart[0]?.title || 'Campus Order'} (+${state.cart.length - 1} more)`;

      const newTx: TransactionRecord = {
        id: `tx-${Date.now()}`,
        ref,
        title,
        status: 'In Transit',
        channel,
        deliveryZone,
        amount: subtotal,
        commission: fee,
        vendorNet: Math.max(0, subtotal - fee),
        role: 'buyer',
        createdAt: 'Just now',
      };

      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        title: 'Payment confirmed via Paystack',
        subtitle: `${formatNaira(total)} order (${formatNaira(fee)} platform fee) • ${deliveryZone}`,
        timeAgo: 'Just now',
        targetRoute: 'transactions',
        unread: true,
      };

      const newActivity: ActivityEvent = {
        id: `act-${Date.now()}`,
        type: 'order',
        actor: state.user.fullName,
        actorEmail: state.user.email,
        action: 'Completed Paystack cart checkout',
        detail: `${ref} • ${title} • ${formatNaira(subtotal)} (${formatNaira(fee)} app fee) • ${channel} • ${deliveryZone}`,
        timestamp: `Today, ${nowTimeLabel()}`,
        route: 'transactions',
      };

      setState((prev) => ({
        ...prev,
        cart: [],
        transactions: [newTx, ...prev.transactions],
        notifications: [newNotif, ...prev.notifications],
        activityLog: [newActivity, ...prev.activityLog].slice(0, 150),
      }));

      const summary = `Ref: ${ref} • Paid ${formatNaira(total)} via Paystack (${channel}) (includes ${formatNaira(fee)} platform fee) • Delivering to ${deliveryZone}${note ? ` (${note})` : ''}.`;
      return { ref, total, summary };
    },
    [state.cart, state.user]
  );

  const completeDirectCheckout = useCallback(
    ({
      listing,
      channel,
      deliveryZone,
    }: {
      listing: Listing;
      channel: 'Card' | 'Bank' | 'USSD';
      deliveryZone: string;
      note: string;
    }) => {
      const fee = calculatePlatformFee(listing.price);
      const total = listing.price + fee + CAMPUS_DELIVERY_FEE;
      const ref = `PSK-UK-${Math.floor(90400 + Math.random() * 599)}`;

      const newTx: TransactionRecord = {
        id: `tx-${Date.now()}`,
        ref,
        title: listing.title,
        status: 'In Transit',
        channel,
        deliveryZone,
        amount: listing.price,
        commission: fee,
        vendorNet: Math.max(0, listing.price - fee),
        role: 'buyer',
        createdAt: 'Just now',
      };

      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        title: 'Payment confirmed via Paystack',
        subtitle: `${formatNaira(total)} order (${formatNaira(fee)} platform fee) for ${listing.title}`,
        timeAgo: 'Just now',
        targetRoute: 'transactions',
        unread: true,
      };

      const newActivity: ActivityEvent = {
        id: `act-${Date.now()}`,
        type: 'order',
        actor: state.user.fullName,
        actorEmail: state.user.email,
        action: 'Completed direct Paystack order',
        detail: `${ref} • ${listing.title} • ${formatNaira(listing.price)} (${formatNaira(fee)} app fee) • ${channel} • ${deliveryZone}`,
        timestamp: `Today, ${nowTimeLabel()}`,
        route: 'transactions',
      };

      setState((prev) => ({
        ...prev,
        transactions: [newTx, ...prev.transactions],
        notifications: [newNotif, ...prev.notifications],
        activityLog: [newActivity, ...prev.activityLog].slice(0, 150),
      }));

      return { ref, total };
    },
    [state.user]
  );

  const setActiveThread = useCallback((threadId: string) => {
    setActiveThreadId(threadId);
    setState((prev) => ({
      ...prev,
      threads: prev.threads.map((th) =>
        th.id === threadId ? { ...th, unread: false } : th
      ),
    }));
  }, []);

  const openChatWithPartner = useCallback(
    (partnerName: string, itemContext: string, vendorId?: string) => {
      const threadId = partnerName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      setState((prev) => {
        const exists = prev.threads.find(
          (t) => t.id === threadId || t.partnerName.toLowerCase() === partnerName.toLowerCase()
        );
        if (exists) {
          return {
            ...prev,
            threads: prev.threads.map((t) =>
              t.id === exists.id ? { ...t, unread: false, itemContext } : t
            ),
          };
        }
        const newThread: ChatThread = {
          id: threadId,
          partnerName,
          vendorId,
          avatar: INITIAL_USER.avatar,
          itemContext,
          unread: false,
          messages: [
            {
              id: `msg-${Date.now()}`,
              sender: 'partner',
              text: `Hi! Thanks for reaching out about ${itemContext}. Let me know where on campus works for you.`,
              time: nowTimeLabel(),
            },
          ],
        };
        return { ...prev, threads: [newThread, ...prev.threads] };
      });
      const match = state.threads.find(
        (t) => t.id === threadId || t.partnerName.toLowerCase() === partnerName.toLowerCase()
      );
      navigate('messages', { threadId: match?.id || threadId });
    },
    [navigate, state.threads]
  );

  const sendMessage = useCallback(
    (threadId: string, text: string, imageUrl?: string, imageAlt?: string) => {
      const trimmed = text.trim();
      if (!trimmed && !imageUrl) return;
      const newMsg = {
        id: `msg-${Date.now()}`,
        sender: 'me' as const,
        text: trimmed || undefined,
        imageUrl,
        imageAlt,
        time: nowTimeLabel(),
        status: 'Sent',
      };
      setState((prev) => {
        const thread = prev.threads.find((t) => t.id === threadId);
        const activity: ActivityEvent = {
          id: `act-${Date.now()}`,
          type: 'message',
          actor: prev.user.fullName,
          actorEmail: prev.user.email,
          action: `Sent message to ${thread?.partnerName || 'Campus Member'}`,
          detail: trimmed || 'Shared an image attachment',
          timestamp: `Today, ${nowTimeLabel()}`,
          route: 'messages',
        };
        return {
          ...prev,
          threads: prev.threads.map((t) =>
            t.id === threadId ? { ...t, unread: false, messages: [...t.messages, newMsg] } : t
          ),
          activityLog: [activity, ...prev.activityLog].slice(0, 150),
        };
      });
    },
    []
  );

  const submitClaimSighting = useCallback(
    (item: LostFoundItem, note: string) => {
      const messageText =
        note.trim() ||
        (item.status === 'found'
          ? `Hi, I believe the "${item.title}" belongs to me. How can we verify and meet?`
          : `Hi, I spotted your "${item.title}" near ${item.loc}.`);

      const targetName = item.reporterName;
      const threadId = targetName.toLowerCase().replace(/[^a-z0-9]+/g, '-');

      setState((prev) => {
        const existing = prev.threads.find(
          (t) => t.id === threadId || t.partnerName.toLowerCase() === targetName.toLowerCase()
        );
        const outMsg = {
          id: `msg-${Date.now()}`,
          sender: 'me' as const,
          text: messageText,
          time: nowTimeLabel(),
          status: 'Sent',
        };
        const nextThreads = existing
          ? prev.threads.map((t) =>
              t.id === existing.id
                ? { ...t, itemContext: item.title, messages: [...t.messages, outMsg] }
                : t
            )
          : [
              {
                id: threadId,
                partnerName: targetName,
                vendorId: item.reporterVendorId,
                avatar: item.reporterAvatar,
                itemContext: `${item.status.toUpperCase()}: ${item.title}`,
                unread: false,
                messages: [outMsg],
              },
              ...prev.threads,
            ];

        const nextNotif: NotificationItem = {
          id: `notif-${Date.now()}`,
          title: item.status === 'found' ? 'Claim message sent' : 'Sighting reported',
          subtitle: `${item.title} • sent to ${targetName}`,
          timeAgo: 'Just now',
          targetRoute: 'messages',
          unread: true,
        };

        const nextActivity: ActivityEvent = {
          id: `act-${Date.now()}`,
          type: 'lost_found',
          actor: prev.user.fullName,
          actorEmail: prev.user.email,
          action: item.status === 'found' ? 'Submitted claim request' : 'Reported Lost item sighting',
          detail: `${item.title} • sent to ${targetName}`,
          timestamp: `Today, ${nowTimeLabel()}`,
          route: 'lost-and-found',
        };

        return {
          ...prev,
          threads: nextThreads,
          notifications: [nextNotif, ...prev.notifications],
          activityLog: [nextActivity, ...prev.activityLog].slice(0, 150),
        };
      });

      showToast(
        item.status === 'found'
          ? `Verified claim sent to ${targetName}`
          : `Sighting note sent to ${targetName}`
      );
    },
    [showToast]
  );

  const addListing = useCallback(
    (input: {
      title: string;
      cat: Listing['cat'];
      price: number;
      area: string;
      desc: string;
      img: string;
    }) => {
      const newListing: Listing = {
        id: `listing-${Date.now()}`,
        cat: input.cat,
        title: input.title.trim(),
        price: Math.max(0, input.price),
        vendorId: 'amina-yusuf',
        vendorName: state.user.fullName,
        dept: `${state.user.department} • ${state.user.level}`,
        area: input.area,
        rating: state.user.rating,
        reviews: 1,
        desc:
          input.desc.trim() ||
          `Listed on JOSTUM campus near ${input.area}. Message seller to arrange pick-up or delivery.`,
        img: input.img,
        stockNote: 'In stock • Listed just now',
        isOwnerPost: true,
      };
      const newActivity: ActivityEvent = {
        id: `act-${Date.now()}`,
        type: 'listing',
        actor: state.user.fullName,
        actorEmail: state.user.email,
        action: 'Published marketplace listing',
        detail: `${newListing.title} • ${formatNaira(newListing.price)} • ${newListing.area}`,
        timestamp: `Today, ${nowTimeLabel()}`,
        route: 'marketplace',
      };
      setState((prev) => ({
        ...prev,
        listings: [newListing, ...prev.listings],
        notifications: [
          {
            id: `notif-${Date.now()}`,
            title: 'Listing published',
            subtitle: `${newListing.title} is now live on Marketplace`,
            timeAgo: 'Just now',
            targetRoute: 'marketplace',
            unread: true,
          },
          ...prev.notifications,
        ],
        activityLog: [newActivity, ...prev.activityLog].slice(0, 150),
      }));
      return newListing;
    },
    [state.user]
  );

  const addLostFoundReport = useCallback(
    (input: {
      status: LostFoundItem['status'];
      title: string;
      cat: LostFoundItem['cat'];
      loc: LostFoundItem['loc'];
      desc: string;
      img?: string;
    }) => {
      const newReport: LostFoundItem = {
        id: `lf-${Date.now()}`,
        status: input.status,
        cat: input.cat,
        loc: input.loc,
        locationDetail: `${input.loc} • Reported on campus`,
        title: input.title.trim(),
        timestamp: `Today, ${nowTimeLabel()}`,
        reporterName: state.user.fullName,
        reporterAvatar: state.user.avatar,
        img: input.img,
        iconFallback: input.img ? undefined : input.cat === 'atm-card' ? 'credit_card' : 'id_card',
        desc: input.desc.trim(),
        isOwnerPost: true,
      };
      const newActivity: ActivityEvent = {
        id: `act-${Date.now()}`,
        type: 'lost_found',
        actor: state.user.fullName,
        actorEmail: state.user.email,
        action: `Published ${input.status === 'lost' ? 'Lost' : 'Found'} report`,
        detail: `${newReport.title} • ${input.loc}`,
        timestamp: `Today, ${nowTimeLabel()}`,
        route: 'lost-and-found',
      };
      setState((prev) => ({
        ...prev,
        lostFound: [newReport, ...prev.lostFound],
        notifications: [
          {
            id: `notif-${Date.now()}`,
            title: `${input.status === 'lost' ? 'Lost' : 'Found'} report published`,
            subtitle: `${newReport.title} • ${input.loc}`,
            timeAgo: 'Just now',
            targetRoute: 'lost-and-found',
            unread: true,
          },
          ...prev.notifications,
        ],
        activityLog: [newActivity, ...prev.activityLog].slice(0, 150),
      }));
      return newReport;
    },
    [state.user]
  );

  const signIn = useCallback(
    (identifier: string) => {
      const rawEmail = identifier.trim() || INITIAL_USER.email;
      const adminLogin = isAdminEmail(rawEmail);
      const email = adminLogin ? ADMIN_EMAIL : rawEmail;

      setState((prev) => {
        const nextName =
          adminLogin && !isAdminEmail(prev.user.email) ? ADMIN_DEFAULT_NAME : prev.user.fullName;
        const nextActivity: ActivityEvent = {
          id: `act-${Date.now()}`,
          type: 'auth',
          actor: nextName,
          actorEmail: email,
          action: adminLogin ? 'Admin signed in' : 'User signed in',
          detail: adminLogin
            ? `Opened monitoring session for ${ADMIN_EMAIL}`
            : `Signed into Uni Konet as ${email}`,
          timestamp: `Today, ${nowTimeLabel()}`,
          route: adminLogin ? 'admin' : 'marketplace',
        };
        return {
          ...prev,
          user: {
            ...prev.user,
            fullName: nextName,
            email,
            signedIn: true,
            verified: true,
          },
          activityLog: [nextActivity, ...prev.activityLog].slice(0, 150),
        };
      });
      showToast(adminLogin ? 'Signed in as Admin' : 'Signed in to Uni Konet');
      navigate(adminLogin ? 'admin' : 'marketplace');
    },
    [navigate, showToast]
  );

  const registerStudent = useCallback(
    (input: {
      fullName: string;
      email: string;
      institution: string;
      campusZone: string;
      department: string;
    }) => {
      const adminReg = isAdminEmail(input.email);
      setState((prev) => {
        const nextFullName = input.fullName.trim() || prev.user.fullName;
        const nextEmail = adminReg ? ADMIN_EMAIL : input.email.trim() || prev.user.email;
        const nextActivity: ActivityEvent = {
          id: `act-${Date.now()}`,
          type: 'auth',
          actor: nextFullName,
          actorEmail: nextEmail,
          action: 'Registered verified student account',
          detail: `${input.institution || prev.user.institution} • ${input.department.trim() || prev.user.department} • ${input.campusZone || prev.user.campusZone}`,
          timestamp: `Today, ${nowTimeLabel()}`,
          route: 'profile',
        };
        return {
          ...prev,
          user: {
            ...prev.user,
            fullName: nextFullName,
            email: nextEmail,
            institution: input.institution || prev.user.institution,
            campusZone: input.campusZone || prev.user.campusZone,
            department: input.department.trim() || prev.user.department,
            signedIn: true,
            verified: true,
          },
          activityLog: [nextActivity, ...prev.activityLog].slice(0, 150),
        };
      });
      showToast('Verified student account created');
      navigate(adminReg ? 'admin' : 'profile');
    },
    [navigate, showToast]
  );

  const updateProfile = useCallback(
    (
      updates: Partial<
        Pick<
          UserProfile,
          'fullName' | 'email' | 'institution' | 'department' | 'level' | 'campusZone' | 'matric' | 'avatar'
        >
      >,
      toastMessage = 'Profile updated'
    ) => {
      setState((prev) => {
        const nextUser: UserProfile = {
          ...prev.user,
          ...updates,
          fullName: updates.fullName !== undefined ? updates.fullName.trim() || prev.user.fullName : prev.user.fullName,
          email: updates.email !== undefined ? updates.email.trim() || prev.user.email : prev.user.email,
          department:
            updates.department !== undefined
              ? updates.department.trim() || prev.user.department
              : prev.user.department,
          matric: updates.matric !== undefined ? updates.matric.trim() || prev.user.matric : prev.user.matric,
        };

        const changedFields = Object.keys(updates).filter(
          (k) => updates[k as keyof typeof updates] !== undefined
        );
        const nextActivity: ActivityEvent = {
          id: `act-${Date.now()}`,
          type: 'profile',
          actor: nextUser.fullName,
          actorEmail: nextUser.email,
          action: changedFields.length === 1 && changedFields[0] === 'avatar' ? 'Updated profile picture' : 'Updated profile details',
          detail: `Fields: ${changedFields.join(', ')} • ${nextUser.institution}`,
          timestamp: `Today, ${nowTimeLabel()}`,
          route: 'profile',
        };

        return {
          ...prev,
          user: nextUser,
          lostFound: prev.lostFound.map((item) =>
            item.isOwnerPost
              ? {
                  ...item,
                  reporterAvatar: nextUser.avatar,
                  reporterName:
                    updates.fullName !== undefined ? nextUser.fullName : item.reporterName,
                }
              : item
          ),
          activityLog: [nextActivity, ...prev.activityLog].slice(0, 150),
        };
      });
      showToast(toastMessage);
    },
    [showToast]
  );

  const signOut = useCallback(() => {
    setState((prev) => {
      const nextActivity: ActivityEvent = {
        id: `act-${Date.now()}`,
        type: 'auth',
        actor: prev.user.fullName,
        actorEmail: prev.user.email,
        action: 'Signed out',
        detail: `Session ended for ${prev.user.email}`,
        timestamp: `Today, ${nowTimeLabel()}`,
        route: 'auth',
      };
      return {
        ...prev,
        user: { ...prev.user, signedIn: false },
        activityLog: [nextActivity, ...prev.activityLog].slice(0, 150),
      };
    });
    navigate('auth');
  }, [navigate]);

  const updateTransactionStatus = useCallback(
    (txId: string, status: TransactionStatus) => {
      setState((prev) => {
        const target = prev.transactions.find((t) => t.id === txId);
        if (!target) return prev;
        const nextActivity: ActivityEvent = {
          id: `act-${Date.now()}`,
          type: 'moderation',
          actor: prev.user.fullName,
          actorEmail: prev.user.email,
          action: `Updated order status to ${status}`,
          detail: `${target.ref} • ${target.title}`,
          timestamp: `Today, ${nowTimeLabel()}`,
          route: 'admin',
        };
        return {
          ...prev,
          transactions: prev.transactions.map((t) => (t.id === txId ? { ...t, status } : t)),
          activityLog: [nextActivity, ...prev.activityLog].slice(0, 150),
        };
      });
      showToast(`Order marked ${status}`);
    },
    [showToast]
  );

  const deleteListing = useCallback(
    (listingId: string) => {
      setState((prev) => {
        const target = prev.listings.find((l) => l.id === listingId);
        if (!target) return prev;
        const nextActivity: ActivityEvent = {
          id: `act-${Date.now()}`,
          type: 'moderation',
          actor: prev.user.fullName,
          actorEmail: prev.user.email,
          action: 'Removed marketplace listing',
          detail: `${target.title} by ${target.vendorName} (${formatNaira(target.price)})`,
          timestamp: `Today, ${nowTimeLabel()}`,
          route: 'admin',
        };
        return {
          ...prev,
          listings: prev.listings.filter((l) => l.id !== listingId),
          cart: prev.cart.filter((c) => c.listingId !== listingId),
          activityLog: [nextActivity, ...prev.activityLog].slice(0, 150),
        };
      });
      showToast('Listing removed by admin');
    },
    [showToast]
  );

  const deleteLostFoundReport = useCallback(
    (reportId: string) => {
      setState((prev) => {
        const target = prev.lostFound.find((r) => r.id === reportId);
        if (!target) return prev;
        const nextActivity: ActivityEvent = {
          id: `act-${Date.now()}`,
          type: 'moderation',
          actor: prev.user.fullName,
          actorEmail: prev.user.email,
          action: `Removed ${target.status.toUpperCase()} report`,
          detail: `${target.title} (${target.loc})`,
          timestamp: `Today, ${nowTimeLabel()}`,
          route: 'admin',
        };
        return {
          ...prev,
          lostFound: prev.lostFound.filter((r) => r.id !== reportId),
          activityLog: [nextActivity, ...prev.activityLog].slice(0, 150),
        };
      });
      showToast('Report removed by admin');
    },
    [showToast]
  );

  const isAdmin = isAdminEmail(state.user.email);
  const cartCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const unreadNotificationsCount = state.notifications.filter((n) => n.unread).length;
  const unreadMessagesCount = state.threads.filter((t) => t.unread).length;

  return (
    <AppContext.Provider
      value={{
        route,
        previousRoute,
        activeVendorId,
        activeThreadId,
        selectedListing,
        notifModalOpen,
        toast,
        listings: state.listings,
        vendors: INITIAL_VENDORS,
        lostFound: state.lostFound,
        cart: state.cart,
        threads: state.threads,
        transactions: state.transactions,
        notifications: state.notifications,
        activityLog: state.activityLog,
        user: state.user,
        isAdmin,
        cartCount,
        unreadNotificationsCount,
        unreadMessagesCount,
        navigate,
        goBack,
        openListingDetail,
        closeListingDetail,
        openNotifications,
        closeNotifications,
        markAllNotificationsRead,
        showToast,
        getVendorById,
        getVendorListings,
        addToCart,
        updateCartQty,
        removeCartItem,
        completeCartCheckout,
        completeDirectCheckout,
        setActiveThread,
        openChatWithPartner,
        sendMessage,
        submitClaimSighting,
        addListing,
        addLostFoundReport,
        signIn,
        registerStudent,
        updateProfile,
        signOut,
        updateTransactionStatus,
        deleteListing,
        deleteLostFoundReport,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
