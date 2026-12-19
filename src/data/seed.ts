import {
  ActivityEvent,
  CartItem,
  ChatThread,
  DirectoryUser,
  Listing,
  LostFoundItem,
  NotificationItem,
  TransactionRecord,
  UserProfile,
  VendorProfile,
} from '../types';

export const ADMIN_EMAIL = 'adolemichael001@gmail.com';
export const ADMIN_DEFAULT_NAME = 'Michael Adole';

export function isAdminEmail(email?: string | null): boolean {
  return (email || '').trim().toLowerCase() === ADMIN_EMAIL;
}

export const IMAGES = {
  meatpie:
    'https://lh3.googleusercontent.com/aida/ALJJyrDNEx7kiGWnL4mPh3Is-FmrxDPK2kN1vQwv27-nqTtrZnRRnBYOsNJNObiOuireOFgOrV4VUufX9r8b2EoD9cDHhIjvjKnHxh3DV7NZgy2AxFwn_mcb_bi-dToR4amG4-O9TVQS94qO-Ut1BNQ2HPNKIASzohk0IBZWyJTgjrTg0PTDTo69OuTiAytuCWVy9oxQKm3UaRpzwgvvvynnIxXbqA7eECr9iNz57Ey9_J0551blh9El',
  charger:
    'https://lh3.googleusercontent.com/aida/ALJJyrCbnlG5qN-dE9l8C482sZlltpdmo4NszMEVjD56HduWloGfqBUAuJj_ePxE12iEiNxYncTB-AObWjqt5SNYE7YWlEgd3OYch_JnYstQgqktR_E2Dv58KHppX7vntRqliEVltdhVD7NX4b6uNYPFqVVT8pv--V26BGz6_owNF2CFwshx9qgGf175JsB8V1zMb6PzQVz4CfnkH3q45j2Bntw7CMt1r5L4WHrCdIaxVdqoSj4oA2RmccGm',
  printing:
    'https://lh3.googleusercontent.com/aida/ALJJyrDxxh0kmb-Uk3w-t9R2eFECwnsiWynBO4-3HI-tKCfA7c_13FVJm2n8ti0N0i0oM46R4jVjeaXpJTCUIbv6-9_thWa-eewa-vVbVrxYi5bAyiLMhMgec7C_a8DnoREdSfl_Z_djLqnEutoxDUsAGm02NB_0q2p7T6VkxwVI74IzTwbDpoxcGJA3tJHTD2-nRusmwlD1c4bJ19jYE_4snhun4iInh92usPjunu3YoFisGDUaFkfJ7vOZ',
  thrift:
    'https://lh3.googleusercontent.com/aida/ALJJyrDKgESCpjiDNIqj7i5b9GZU_gqyB_2qzyFfIeVucn5PgjhfrNXGmvhq1GUn5Nz7ZNCdTgzxb1aC_7FmwmWmu6Y-gjasBUFInWWOSdWtfzGVMIQGgvsvGUXLxpC-LlgUpqG7EDGdp58iD4c92ioqs3KyJ96jmkq4oFSIVXjgfJltDQRDjy82hP2-AZJwyhcP5lMLDmzTAeghjY_Z7xRln3OzlAh4a1JCdDpwCiXSmaemI-8gyeGObwPY',
  avatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrBA3BUJugvoWVADwmq9I650vz8alB9U4AyghP3nt7Ewy0ZfmgTgt337n2pAG0P1R7LxRlV55IsjBkcaeI1TWgUklHM6cQcSgVEG23euxCmg0g9yk64KzyRrp2imQ1ptz6NfadVGF0l8YUi7jkhU4Eze2CiN3TTKRaeei021VRwnJAHG5ekQlU5d-wV9b_rMhKeNNQoG2QmffhExyMeOJQCKku8VsP8t_xWEdm3upxsyz_OYwqSGm04W',
  idCard:
    'https://lh3.googleusercontent.com/aida/ALJJyrD-Crh9jjB9W8-ehuudLjEuCD30Ikl5Gov-TdoxypUl4Pa_-NWvroujE7OxLs2OaYgIpzERA6pWgQ3QWRHNlJVkMfaSXx3B5tb3V22UJsrJPX0B3bpdf7_LthsC4t0lqkNVV3Bx0xkMY9jgdZP2Iyz7z7yWIuUGdjYVE9PnBEhKl-Wl1dWyJzBhkdBoXLoqAHugscFSMOQadX7WIEiV4P4KB_nvdpFb1ar9TSuK4bx3Uw0-OrsS',
  keys:
    'https://lh3.googleusercontent.com/aida/ALJJyrCzX9Pdl8pytzA32MxNlGvjiEErt2gblezJJpXRwxjNwATecOJZDtJsBIJF_FDnUXqbuEaMHORUepYpWzOrsge_Ya5XuXxzPU_whno5gDxoSowsEN992JEZi0Sm_jOSX8ZjqmgeSGggxzf8spQmgp7iTga0cnfhBKWArkLKP8ewUA3tvwOmI5hkOEMPVVSB57OPEltB99R3ITiLRNxUMY-Qs1N-K7auaw914NH6BOGmOSgk',
  powerbank:
    'https://lh3.googleusercontent.com/aida/ALJJyrDZ7iVE6BtG8MOYPtwfT6srzWCkc1ksJ59zaX97wyqxBsCFOEOlt5jgBj8oCB4XXZ9kJKi7IAkr5rOFLL55_S5Jj4Cxl_6f2NApGy84Gkz7WRqtZKaKdB0xaWSGkyHg32YdgFXeavX4IE7Qfjqdt8ZWjXDNHgmk3NKFPZ5-niOemRmd_WIxIvEQjfyBHDB0MiflqrY-hdoFz7MB4wJjE9XxU387SPikPsmQTNlJBUu7YnDdzREzHcsX',
};

export const INITIAL_USER: UserProfile = {
  fullName: 'Terhemba Iorpuu',
  email: 'terhemba.iorpuu@uam.edu.ng',
  institution: 'Joseph Sarwuan Tarka University, Makurdi (JOSTUM)',
  department: 'Computer Science',
  level: '400L',
  campusZone: 'North Core',
  matric: '21/58402/UE',
  session: '2025/2026',
  rating: '4.9',
  avatar: IMAGES.avatar,
  verified: true,
  signedIn: true,
};

export const INITIAL_VENDORS: VendorProfile[] = [
  {
    id: 'amina-yusuf',
    name: 'Amina Yusuf',
    businessName: "Amina's Campus Kitchen",
    dept: 'Food Science • 300L',
    institution: 'JOSTUM',
    area: 'Female Hostel Block C',
    avatar: IMAGES.avatar,
    rating: '4.9',
    reviewCount: 28,
    bio: 'Freshly baked beef meat pies, puff-puff, and chilled drinks prepared daily. Same-hour campus delivery to North Core, South Core, and Hostels.',
    reviews: [
      {
        id: 'rev-1',
        reviewer: 'Terna A. • Electrical Eng. 400L',
        rating: '5.0 ★',
        comment:
          '"Delivered to Engineering LT 1 in 15 mins, still hot. Paystack checkout was smooth."',
      },
      {
        id: 'rev-2',
        reviewer: 'Blessing A. • Agric Econ. 200L',
        rating: '4.9 ★',
        comment: '"Always neat packaging and fast response on campus."',
      },
    ],
  },
  {
    id: 'terna-agber',
    name: 'Terna Agber',
    businessName: 'Terna Tech & Adapters',
    dept: 'Electrical Eng. • 400L',
    institution: 'JOSTUM',
    area: 'North Core • Engineering',
    avatar: IMAGES.avatar,
    rating: '4.8',
    reviewCount: 19,
    bio: 'Tested original laptop chargers, power banks, and USB-C accessories with a 7-day campus swap warranty. Pick up beside Engineering LT 1.',
    reviews: [
      {
        id: 'rev-3',
        reviewer: 'Terhemba I. • Computer Sci. 400L',
        rating: '5.0 ★',
        comment: '"Original HP charger, charges fast with zero heating issues."',
      },
      {
        id: 'rev-4',
        reviewer: 'Chidi O. • Computer Sci. 500L',
        rating: '4.7 ★',
        comment: '"Met on time at North Core and tested it on my laptop first."',
      },
    ],
  },
  {
    id: 'chidi-okafor',
    name: 'Chidi Okafor',
    businessName: 'Annex Print & Bind',
    dept: 'Computer Science • 500L',
    institution: 'JOSTUM',
    area: 'South Core • Library Annex',
    avatar: IMAGES.avatar,
    rating: '5.0',
    reviewCount: 42,
    bio: 'Same-day thesis printing, spiral binding (₦800), and past-question handouts. Send PDF in chat and pick up between lectures.',
    reviews: [
      {
        id: 'rev-5',
        reviewer: 'Amina Y. • Food Science 300L',
        rating: '5.0 ★',
        comment: '"Saved me before my seminar presentation. Crisp binding!"',
      },
    ],
  },
  {
    id: 'blessing-adejoh',
    name: 'Blessing Adejoh',
    businessName: 'Campus Vintage Thrift',
    dept: 'Agric Economics • 200L',
    institution: 'JOSTUM',
    area: 'Old Boys Hostel Gate',
    avatar: IMAGES.avatar,
    rating: '4.7',
    reviewCount: 15,
    bio: 'Curated Grade-A thrifted denim jackets, cotton tees, and lecture-ready wardrobe essentials. All pieces washed and ironed.',
    reviews: [
      {
        id: 'rev-6',
        reviewer: 'I. Dooshima • Biochemistry 300L',
        rating: '4.8 ★',
        comment: '"Exact fit as described and smelled freshly washed."',
      },
    ],
  },
];

export const INITIAL_LISTINGS: Listing[] = [
  {
    id: 'listing-1',
    cat: 'food',
    title: 'Hot Beef Meat Pie & Puff-Puff Pack',
    price: 1500,
    vendorId: 'amina-yusuf',
    vendorName: 'Amina Yusuf',
    dept: 'Food Science • 300L',
    area: 'Female Hostel Block C',
    rating: '4.9',
    reviews: 28,
    desc: 'Freshly baked every morning at 8:00 AM. Two large beef meat pies + 6 puff-puff balls in a sealed pack. Delivery to North Core & Hostels.',
    img: IMAGES.meatpie,
    stockNote: 'In stock • Ready for campus delivery',
  },
  {
    id: 'listing-2',
    cat: 'gadgets',
    title: 'HP 65W USB-C Laptop Charger (Original)',
    price: 14500,
    vendorId: 'terna-agber',
    vendorName: 'Terna Agber',
    dept: 'Electrical Eng. • 400L',
    area: 'North Core • Engineering',
    rating: '4.8',
    reviews: 19,
    desc: 'Tested original 65W Type-C adapter compatible with HP EliteBook, Dell Latitude, and Lenovo ThinkPad. 7-day campus swap warranty.',
    img: IMAGES.charger,
    stockNote: 'In stock • 7-day swap warranty',
    isOwnerPost: true,
  },
  {
    id: 'listing-3',
    cat: 'printing',
    title: 'Project Spiral Binding & Fast Print',
    price: 800,
    vendorId: 'chidi-okafor',
    vendorName: 'Chidi Okafor',
    dept: 'Computer Science • 500L',
    area: 'South Core • Library Annex',
    rating: '5.0',
    reviews: 42,
    desc: 'Same-day thesis printing, spiral binding (₦800), and past-question handouts. Send PDF via chat and pick up between lectures.',
    img: IMAGES.printing,
    stockNote: 'Same-day turnaround • ₦50/pg print',
  },
  {
    id: 'listing-4',
    cat: 'fashion',
    title: 'Grade-A Vintage Denim Jacket (M/L)',
    price: 6500,
    vendorId: 'blessing-adejoh',
    vendorName: 'Blessing Adejoh',
    dept: 'Agric Economics • 200L',
    area: 'Old Boys Hostel Gate',
    rating: '4.7',
    reviews: 15,
    desc: 'Clean Grade-A thrifted denim jacket + crisp white cotton tee combo. Washed and ironed. Meet-up at Hostel Gate or South Core.',
    img: IMAGES.thrift,
    stockNote: '1 piece available • Size M/L',
  },
];

// Additional vendor storefront combo item shown on Amina Yusuf's storefront
export const AMINA_STOREFRONT_COMBO: Listing = {
  id: 'listing-amina-combo',
  cat: 'food',
  title: 'Lecture Break Combo (Pie + Zobo)',
  price: 2000,
  vendorId: 'amina-yusuf',
  vendorName: 'Amina Yusuf',
  dept: 'Food Science • 300L',
  area: 'Female Hostel Block C',
  rating: '4.9',
  reviews: 28,
  desc: 'Freshly baked beef meat pie paired with chilled spiced zobo drink. Delivered between lectures.',
  img: IMAGES.printing,
  stockNote: 'Delivered between 10 AM – 4 PM',
};

export const INITIAL_LOST_FOUND: LostFoundItem[] = [
  {
    id: 'lf-1',
    status: 'found',
    cat: 'id-card',
    loc: 'Library',
    locationDetail: 'Library • Reading Room 2',
    title: 'JOSTUM Student ID Card (M. Terkura)',
    timestamp: 'Today, 10:15 AM',
    reporterName: 'Security Desk',
    reporterVendorId: 'amina-yusuf',
    reporterAvatar: IMAGES.avatar,
    img: IMAGES.idCard,
  },
  {
    id: 'lf-2',
    status: 'lost',
    cat: 'keys',
    loc: 'Hostels',
    locationDetail: 'Hostels • New Male Hostel Walkway',
    title: '3 Hostel Room Keys on Teal Lanyard',
    timestamp: 'Dec 10, 4:40 PM',
    reporterName: 'I. Dooshima',
    reporterAvatar: IMAGES.avatar,
    img: IMAGES.keys,
    isOwnerPost: true,
  },
  {
    id: 'lf-3',
    status: 'found',
    cat: 'electronics',
    loc: 'North Core',
    locationDetail: 'North Core • Engineering LT 1',
    title: 'Oraimo 20,000mAh Black Power Bank',
    timestamp: 'Dec 10, 1:20 PM',
    reporterName: 'Class Rep (400L)',
    reporterVendorId: 'terna-agber',
    reporterAvatar: IMAGES.avatar,
    img: IMAGES.powerbank,
  },
  {
    id: 'lf-4',
    status: 'lost',
    cat: 'atm-card',
    loc: 'South Core',
    locationDetail: 'South Core • Zenith ATM Stand',
    title: 'Access Bank Verve Card (S. Ogbole)',
    timestamp: 'Dec 09, 6:05 PM',
    reporterName: 'S. Ogbole',
    reporterAvatar: IMAGES.avatar,
    iconFallback: 'credit_card',
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    listingId: 'listing-1',
    title: 'Hot Beef Meat Pie & Puff-Puff Pack',
    vendorId: 'amina-yusuf',
    vendorLabel: "Amina's Campus Kitchen",
    unitPrice: 1500,
    qty: 1,
    img: IMAGES.meatpie,
  },
  {
    listingId: 'listing-3',
    title: 'Project Spiral Binding & Fast Print',
    vendorId: 'chidi-okafor',
    vendorLabel: 'Chidi Okafor • Library Annex',
    unitPrice: 800,
    qty: 1,
    img: IMAGES.printing,
  },
];

export const INITIAL_THREADS: ChatThread[] = [
  {
    id: 'amina-yusuf',
    partnerName: 'Amina Yusuf',
    vendorId: 'amina-yusuf',
    avatar: IMAGES.avatar,
    itemContext: 'Hot Beef Meat Pie Pack (₦1,500)',
    unread: false,
    messages: [
      {
        id: 'msg-1',
        sender: 'partner',
        text: 'Hi! Yes, fresh batch of meat pies is ready at Female Hostel Block C. Where on campus should I deliver?',
        time: '11:18 AM',
      },
      {
        id: 'msg-2',
        sender: 'me',
        text: "I'm at North Core Engineering LT 1. Can I pay via Paystack Card or Bank?",
        time: '11:20 AM',
        status: 'Read',
      },
      {
        id: 'msg-3',
        sender: 'partner',
        text: 'Both work! Checkout in your cart and select North Core so our rider brings it in 15 mins.',
        time: '11:21 AM',
      },
      {
        id: 'msg-4',
        sender: 'partner',
        imageUrl: IMAGES.meatpie,
        imageAlt: 'Fresh batch of meat pies and puff-puff packed for delivery',
        text: 'Just packed your batch!',
        time: '11:22 AM',
      },
    ],
  },
  {
    id: 'terna-agber',
    partnerName: 'Terna Agber',
    vendorId: 'terna-agber',
    avatar: IMAGES.avatar,
    itemContext: 'HP 65W Laptop Charger (₦14,500)',
    unread: true,
    messages: [
      {
        id: 'msg-t1',
        sender: 'partner',
        text: 'Is the 65W charger still available at North Core? I can meet beside Engineering LT 1 after the 2 PM lecture.',
        time: '10:45 AM',
      },
    ],
  },
  {
    id: 'i-dooshima',
    partnerName: 'I. Dooshima',
    avatar: IMAGES.avatar,
    itemContext: 'Lost: 3 Hostel Room Keys',
    unread: false,
    messages: [
      {
        id: 'msg-d1',
        sender: 'partner',
        text: 'Hello! If you spot 3 silver keys on a teal lanyard near New Male Hostel walkway, please message me here.',
        time: 'Yesterday, 5:10 PM',
      },
    ],
  },
];

export const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'tx-1',
    ref: 'PSK-UK-90388',
    title: 'HP 65W USB-C Laptop Charger',
    status: 'Completed',
    channel: 'Card',
    deliveryZone: 'North Core',
    amount: 14500,
    commission: 100,
    vendorNet: 14400,
    role: 'vendor',
    createdAt: 'Today, 9:40 AM',
  },
  {
    id: 'tx-2',
    ref: 'PSK-UK-90402',
    title: 'Hot Beef Meat Pie & Puff-Puff Pack',
    status: 'In Transit',
    channel: 'Bank',
    deliveryZone: 'Library',
    amount: 1500,
    commission: 100,
    vendorNet: 1400,
    role: 'buyer',
    createdAt: '18m ago',
  },
  {
    id: 'tx-3',
    ref: 'PSK-UK-90291',
    title: 'Project Spiral Binding & Print',
    status: 'Completed',
    channel: 'USSD',
    deliveryZone: 'South Core',
    amount: 800,
    commission: 50,
    vendorNet: 750,
    role: 'buyer',
    createdAt: 'Yesterday',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'New message from Terna Agber',
    subtitle: '"Is the 65W charger still available at North Core?"',
    timeAgo: '2m ago',
    targetRoute: 'messages',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'Payment received via Paystack',
    subtitle: '₦1,500 order confirmed (₦100 platform fee split)',
    timeAgo: '18m ago',
    targetRoute: 'transactions',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'Lost & Found sighting reported',
    subtitle: 'Someone spotted keys near New Male Hostel',
    timeAgo: '1h ago',
    targetRoute: 'lost-and-found',
    unread: true,
  },
];

export const DELIVERY_ZONES = [
  { value: 'North Core', label: 'North Core (Engineering / Science)' },
  { value: 'South Core', label: 'South Core (Admin / Agric)' },
  { value: 'Female Hostel Block C', label: 'Female Hostel Block C' },
  { value: 'New Male Hostel', label: 'New Male Hostel' },
  { value: 'University Library', label: 'University Library Gate' },
];

export const MARKETPLACE_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'food', label: 'Food & Snacks' },
  { id: 'fashion', label: 'Fashion & Thrift' },
  { id: 'gadgets', label: 'Gadgets & Accessories' },
  { id: 'printing', label: 'Printing & Binding' },
  { id: 'academic', label: 'Academic & Tutoring' },
  { id: 'services', label: 'Services' },
] as const;

export const LOST_FOUND_CATEGORIES = [
  { id: 'all', label: 'All Categories' },
  { id: 'id-card', label: 'ID Card' },
  { id: 'atm-card', label: 'ATM / Bank Card' },
  { id: 'keys', label: 'Keys' },
  { id: 'electronics', label: 'Electronics / Gadgets' },
  { id: 'documents', label: 'Documents / Books' },
  { id: 'bags', label: 'Bags / Other' },
] as const;

export const INSTITUTION_GROUPS = [
  {
    label: 'Universities',
    options: [
      { value: 'jostum', label: 'Joseph Sarwuan Tarka University, Makurdi (JOSTUM)' },
      { value: 'bsu', label: 'Benue State University, Makurdi (BSU)' },
      { value: 'unilag', label: 'University of Lagos (UNILAG)' },
      { value: 'ui', label: 'University of Ibadan (UI)' },
      { value: 'abu', label: 'Ahmadu Bello University, Zaria (ABU)' },
      { value: 'unn', label: 'University of Nigeria, Nsukka (UNN)' },
      { value: 'oau', label: 'Obafemi Awolowo University, Ile-Ife (OAU)' },
      { value: 'futminna', label: 'Federal University of Technology, Minna (FUTMINNA)' },
      { value: 'uniabuja', label: 'University of Abuja (UNIABUJA)' },
      { value: 'covenant', label: 'Covenant University, Ota' },
    ],
  },
  {
    label: 'Polytechnics',
    options: [
      { value: 'benpoly', label: 'Benue State Polytechnic, Ugbokolo' },
      { value: 'yabatech', label: 'Yaba College of Technology (YABATECH)' },
      { value: 'fedpolynas', label: 'Federal Polytechnic, Nasarawa' },
      { value: 'kadpoly', label: 'Kaduna Polytechnic' },
      { value: 'auchipoly', label: 'Auchi Polytechnic' },
      { value: 'fedpolynek', label: 'Federal Polytechnic, Nekede' },
    ],
  },
  {
    label: 'Colleges of Education',
    options: [
      { value: 'coekatsinaala', label: 'College of Education, Katsina-Ala' },
      { value: 'coeoju', label: 'College of Education, Oju' },
      { value: 'fcetakoka', label: 'Federal College of Education (Tech), Akoka' },
      { value: 'fcezaria', label: 'Federal College of Education, Zaria' },
      { value: 'afued', label: 'Adeyemi Federal University of Education, Ondo' },
    ],
  },
];

export const CAMPUS_DELIVERY_FEE = 300;
export const PLATFORM_FEE_THRESHOLD = 1000;
export const PLATFORM_FEE_STANDARD = 100;
export const PLATFORM_FEE_LOW = 50;

export function calculatePlatformFee(amount: number): number {
  if (amount <= 0) return 0;
  return amount >= PLATFORM_FEE_THRESHOLD ? PLATFORM_FEE_STANDARD : PLATFORM_FEE_LOW;
}

export function formatNaira(amount: number): string {
  return '₦' + Math.round(amount).toLocaleString('en-NG');
}

export function getInstitutionShortName(institution: string): string {
  const match = institution.match(/\(([^)]+)\)/);
  if (match && match[1]) return match[1].trim();
  return institution || 'JOSTUM';
}

export const INITIAL_DIRECTORY_USERS: DirectoryUser[] = [
  {
    id: 'usr-admin',
    fullName: ADMIN_DEFAULT_NAME,
    email: ADMIN_EMAIL,
    role: 'Admin',
    institution: 'Joseph Sarwuan Tarka University, Makurdi (JOSTUM)',
    department: 'Platform Administration',
    campusZone: 'North Core',
    verified: true,
    avatar: IMAGES.avatar,
  },
  {
    id: 'usr-terhemba',
    fullName: 'Terhemba Iorpuu',
    email: 'terhemba.iorpuu@uam.edu.ng',
    role: 'Student',
    institution: 'Joseph Sarwuan Tarka University, Makurdi (JOSTUM)',
    department: 'Computer Science • 400L',
    campusZone: 'North Core',
    verified: true,
    avatar: IMAGES.avatar,
  },
  {
    id: 'usr-amina',
    fullName: 'Amina Yusuf',
    email: 'amina.yusuf@jostum.edu.ng',
    role: 'Vendor',
    institution: 'Joseph Sarwuan Tarka University, Makurdi (JOSTUM)',
    department: 'Food Science • 300L',
    campusZone: 'Hostels',
    verified: true,
    avatar: IMAGES.avatar,
  },
  {
    id: 'usr-terna',
    fullName: 'Terna Agber',
    email: 'terna.agber@jostum.edu.ng',
    role: 'Vendor',
    institution: 'Joseph Sarwuan Tarka University, Makurdi (JOSTUM)',
    department: 'Electrical Eng. • 400L',
    campusZone: 'North Core',
    verified: true,
    avatar: IMAGES.avatar,
  },
  {
    id: 'usr-chidi',
    fullName: 'Chidi Okafor',
    email: 'chidi.okafor@jostum.edu.ng',
    role: 'Vendor',
    institution: 'Joseph Sarwuan Tarka University, Makurdi (JOSTUM)',
    department: 'Computer Science • 500L',
    campusZone: 'South Core',
    verified: true,
    avatar: IMAGES.avatar,
  },
  {
    id: 'usr-blessing',
    fullName: 'Blessing Adejoh',
    email: 'blessing.adejoh@jostum.edu.ng',
    role: 'Vendor',
    institution: 'Joseph Sarwuan Tarka University, Makurdi (JOSTUM)',
    department: 'Agric Economics • 200L',
    campusZone: 'Hostels',
    verified: true,
    avatar: IMAGES.avatar,
  },
  {
    id: 'usr-dooshima',
    fullName: 'I. Dooshima',
    email: 'i.dooshima@jostum.edu.ng',
    role: 'Student',
    institution: 'Joseph Sarwuan Tarka University, Makurdi (JOSTUM)',
    department: 'Biochemistry • 300L',
    campusZone: 'Hostels',
    verified: true,
    avatar: IMAGES.avatar,
  },
  {
    id: 'usr-ogbole',
    fullName: 'S. Ogbole',
    email: 's.ogbole@jostum.edu.ng',
    role: 'Student',
    institution: 'Joseph Sarwuan Tarka University, Makurdi (JOSTUM)',
    department: 'Mechanical Eng. • 200L',
    campusZone: 'South Core',
    verified: true,
    avatar: IMAGES.avatar,
  },
];

export const INITIAL_ACTIVITY_LOG: ActivityEvent[] = [
  {
    id: 'act-1',
    type: 'order',
    actor: 'Terhemba Iorpuu',
    actorEmail: 'terhemba.iorpuu@uam.edu.ng',
    action: 'Completed Paystack checkout',
    detail: 'PSK-UK-90402 • Hot Beef Meat Pie & Puff-Puff Pack • ₦1,500 (₦100 app fee) • Library',
    timestamp: '18m ago',
    route: 'transactions',
  },
  {
    id: 'act-2',
    type: 'message',
    actor: 'Amina Yusuf',
    actorEmail: 'amina.yusuf@jostum.edu.ng',
    action: 'Sent message in campus chat',
    detail: 'Hot Beef Meat Pie Pack (₦1,500) • "Just packed your batch!"',
    timestamp: '26m ago',
    route: 'messages',
  },
  {
    id: 'act-3',
    type: 'lost_found',
    actor: 'Security Desk',
    actorEmail: 'security@jostum.edu.ng',
    action: 'Posted Found report',
    detail: 'JOSTUM Student ID Card (M. Terkura) • Library • Reading Room 2',
    timestamp: 'Today, 10:15 AM',
    route: 'lost-and-found',
  },
  {
    id: 'act-4',
    type: 'order',
    actor: 'Terna Agber',
    actorEmail: 'terna.agber@jostum.edu.ng',
    action: 'Settled vendor sale',
    detail: 'PSK-UK-90388 • HP 65W USB-C Laptop Charger • ₦14,500 (₦100 app fee)',
    timestamp: 'Today, 9:40 AM',
    route: 'transactions',
  },
  {
    id: 'act-5',
    type: 'listing',
    actor: 'Terna Agber',
    actorEmail: 'terna.agber@jostum.edu.ng',
    action: 'Published marketplace listing',
    detail: 'HP 65W USB-C Laptop Charger (Original) • ₦14,500 • North Core',
    timestamp: 'Yesterday, 6:20 PM',
    route: 'marketplace',
  },
  {
    id: 'act-6',
    type: 'lost_found',
    actor: 'I. Dooshima',
    actorEmail: 'i.dooshima@jostum.edu.ng',
    action: 'Posted Lost report',
    detail: '3 Hostel Room Keys on Teal Lanyard • New Male Hostel Walkway',
    timestamp: 'Dec 10, 4:40 PM',
    route: 'lost-and-found',
  },
  {
    id: 'act-7',
    type: 'order',
    actor: 'Chidi Okafor',
    actorEmail: 'chidi.okafor@jostum.edu.ng',
    action: 'Completed USSD order',
    detail: 'PSK-UK-90291 • Project Spiral Binding & Print • ₦800 (₦50 app fee)',
    timestamp: 'Yesterday',
    route: 'transactions',
  },
  {
    id: 'act-8',
    type: 'auth',
    actor: ADMIN_DEFAULT_NAME,
    actorEmail: ADMIN_EMAIL,
    action: 'Registered Admin Account',
    detail: `Platform monitoring enabled for ${ADMIN_EMAIL}`,
    timestamp: 'Dec 09, 9:00 AM',
    route: 'admin',
  },
];


