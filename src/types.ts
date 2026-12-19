export type RouteId =
  | 'marketplace'
  | 'lost-and-found'
  | 'vendor'
  | 'messages'
  | 'cart'
  | 'transactions'
  | 'post'
  | 'profile'
  | 'admin'
  | 'auth';

export type MarketplaceCategory =
  | 'all'
  | 'food'
  | 'fashion'
  | 'gadgets'
  | 'printing'
  | 'academic'
  | 'services';

export type LostFoundCategory =
  | 'all'
  | 'id-card'
  | 'atm-card'
  | 'keys'
  | 'electronics'
  | 'documents'
  | 'bags';

export type LostFoundStatus = 'lost' | 'found';

export type CampusZone = 'North Core' | 'South Core' | 'Hostels' | 'Library';

export interface VendorReview {
  id: string;
  reviewer: string;
  rating: string;
  comment: string;
}

export interface VendorProfile {
  id: string;
  name: string;
  businessName: string;
  dept: string;
  institution: string;
  area: string;
  avatar: string;
  rating: string;
  reviewCount: number;
  bio: string;
  reviews: VendorReview[];
}

export interface Listing {
  id: string;
  cat: Exclude<MarketplaceCategory, 'all'>;
  title: string;
  price: number;
  vendorId: string;
  vendorName: string;
  dept: string;
  area: string;
  rating: string;
  reviews: number;
  desc: string;
  img: string;
  stockNote?: string;
  isOwnerPost?: boolean;
}

export interface LostFoundItem {
  id: string;
  status: LostFoundStatus;
  cat: Exclude<LostFoundCategory, 'all'>;
  loc: CampusZone;
  locationDetail: string;
  title: string;
  timestamp: string;
  reporterName: string;
  reporterVendorId?: string;
  reporterAvatar: string;
  img?: string;
  iconFallback?: 'credit_card' | 'id_card' | 'keys' | 'device' | 'doc' | 'bag';
  desc?: string;
  isOwnerPost?: boolean;
}

export interface CartItem {
  listingId: string;
  title: string;
  vendorId: string;
  vendorLabel: string;
  unitPrice: number;
  qty: number;
  img: string;
}

export interface ChatMessage {
  id: string;
  sender: 'partner' | 'me';
  text?: string;
  imageUrl?: string;
  imageAlt?: string;
  time: string;
  status?: string;
}

export interface ChatThread {
  id: string;
  partnerName: string;
  vendorId?: string;
  avatar: string;
  itemContext: string;
  unread: boolean;
  messages: ChatMessage[];
}

export type TransactionStatus = 'Completed' | 'In Transit' | 'Pending';
export type TransactionRole = 'vendor' | 'buyer' | 'owner';

export interface TransactionRecord {
  id: string;
  ref: string;
  title: string;
  status: TransactionStatus;
  channel: 'Card' | 'Bank' | 'USSD';
  deliveryZone: string;
  amount: number;
  commission: number;
  vendorNet: number;
  role: 'vendor' | 'buyer';
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  subtitle: string;
  timeAgo: string;
  targetRoute: RouteId;
  unread: boolean;
}

export interface UserProfile {
  fullName: string;
  email: string;
  institution: string;
  department: string;
  level: string;
  campusZone: string;
  matric: string;
  session: string;
  rating: string;
  avatar: string;
  verified: boolean;
  signedIn: boolean;
}

export type ActivityEventType =
  | 'auth'
  | 'order'
  | 'listing'
  | 'lost_found'
  | 'message'
  | 'profile'
  | 'moderation';

export interface ActivityEvent {
  id: string;
  type: ActivityEventType;
  actor: string;
  actorEmail: string;
  action: string;
  detail: string;
  timestamp: string;
  route?: RouteId;
}

export interface DirectoryUser {
  id: string;
  fullName: string;
  email: string;
  role: 'Admin' | 'Vendor' | 'Student';
  institution: string;
  department: string;
  campusZone: string;
  verified: boolean;
  avatar: string;
}
