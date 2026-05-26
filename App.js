import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal as NativeModal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';
import {
  Award,
  Bell,
  Camera,
  ChevronDown,
  CheckCircle2,
  CircleUserRound,
  Clock,
  DoorOpen,
  Heart,
  ImagePlus,
  LocateFixed,
  MapPin,
  Minus,
  Navigation,
  PackageCheck,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  ThumbsDown,
  ThumbsUp,
  TrendingUp,
  UserCheck,
  UserPlus,
  UsersRound,
  X,
} from 'lucide-react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

const logo = require('./assets/tcgping-logo.png');
const logoCenterRed = '#ff0202';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const heatHours = [8, 9, 10, 11, 12, 13, 14, 15];
const XP_PER_LEVEL = 140;
const MAX_LISTING_IMAGES = 6;

const tcgOptions = ['Pokemon', 'One Piece', 'Lorcana', 'Magic', 'Yu-Gi-Oh!'];
const mapZoomLevels = ['local', 'regional', 'us'];
const marketRangeOptions = [10, 20, 50, 100];

const currentUser = {
  id: 'john-b',
  name: 'John B.',
  handle: '@johnbcollects',
  location: 'Charlotte, NC',
  favoriteTcg: 'Pokemon',
  collectorUrl: 'https://collectr.app/johnb',
  avatar: 'JB',
  photoUri: null,
  baseXp: 840,
  level: 7,
  trustScore: 92,
};

const stores = [
  {
    id: 'walmart-pineville',
    name: 'Walmart',
    neighborhood: 'Pineville',
    metro: 'charlotte',
    metroLabel: 'Charlotte, NC',
    region: 'southeast',
    regionLabel: 'Southeast',
    distance: 1.2,
    x: 45,
    y: 57,
    regionX: 48,
    regionY: 44,
    usX: 72,
    usY: 58,
    heat: 12,
    tone: '#ff3b32',
    address: 'Pineville-Matthews Rd, Pineville, NC',
    hours: [
      { day: 'Mon-Sun', time: '6:00 AM - 11:00 PM' },
      { day: 'Card counter', time: 'Customer service hours may vary' },
    ],
  },
  {
    id: 'target-matthews',
    name: 'Target',
    neighborhood: 'Matthews',
    metro: 'charlotte',
    metroLabel: 'Charlotte, NC',
    region: 'southeast',
    regionLabel: 'Southeast',
    distance: 3.4,
    x: 75,
    y: 64,
    regionX: 52,
    regionY: 46,
    usX: 73,
    usY: 59,
    heat: 6,
    tone: '#ff6f75',
    address: 'East Independence Blvd, Matthews, NC',
    hours: [
      { day: 'Mon-Sat', time: '8:00 AM - 10:00 PM' },
      { day: 'Sun', time: '8:00 AM - 9:00 PM' },
    ],
  },
  {
    id: 'gamestop-concord',
    name: 'GameStop',
    neighborhood: 'Concord',
    metro: 'charlotte',
    metroLabel: 'Charlotte, NC',
    region: 'southeast',
    regionLabel: 'Southeast',
    distance: 6.8,
    x: 55,
    y: 25,
    regionX: 50,
    regionY: 39,
    usX: 72,
    usY: 57,
    heat: 4,
    tone: '#ff9aa0',
    address: 'Concord Mills, Concord, NC',
    hours: [
      { day: 'Mon-Sat', time: '10:00 AM - 9:00 PM' },
      { day: 'Sun', time: '11:00 AM - 7:00 PM' },
    ],
  },
  {
    id: 'bestbuy-huntersville',
    name: 'Best Buy',
    neighborhood: 'Huntersville',
    metro: 'charlotte',
    metroLabel: 'Charlotte, NC',
    region: 'southeast',
    regionLabel: 'Southeast',
    distance: 8.1,
    x: 22,
    y: 40,
    regionX: 45,
    regionY: 40,
    usX: 71,
    usY: 57,
    heat: 5,
    tone: '#ff8188',
    address: 'Northlake Centre Pkwy, Huntersville, NC',
    hours: [
      { day: 'Mon-Sat', time: '10:00 AM - 8:00 PM' },
      { day: 'Sun', time: '11:00 AM - 7:00 PM' },
    ],
  },
  {
    id: 'target-raleigh',
    name: 'Target',
    neighborhood: 'Raleigh',
    metro: 'raleigh',
    metroLabel: 'Raleigh, NC',
    region: 'southeast',
    regionLabel: 'Southeast',
    distance: 167.4,
    x: 52,
    y: 46,
    regionX: 66,
    regionY: 39,
    usX: 76,
    usY: 57,
    heat: 7,
    tone: '#ff6972',
    address: 'Poyner Place, Raleigh, NC',
    hours: [
      { day: 'Mon-Sat', time: '8:00 AM - 10:00 PM' },
      { day: 'Sun', time: '8:00 AM - 9:00 PM' },
    ],
  },
  {
    id: 'walmart-atlanta',
    name: 'Walmart',
    neighborhood: 'Atlanta',
    metro: 'atlanta',
    metroLabel: 'Atlanta, GA',
    region: 'southeast',
    regionLabel: 'Southeast',
    distance: 244.8,
    x: 43,
    y: 58,
    regionX: 36,
    regionY: 70,
    usX: 69,
    usY: 66,
    heat: 10,
    tone: '#ff443d',
    address: 'Howell Mill Rd NW, Atlanta, GA',
    hours: [
      { day: 'Mon-Sun', time: '6:00 AM - 11:00 PM' },
      { day: 'Card counter', time: 'Ask electronics or customer service' },
    ],
  },
  {
    id: 'walmart-dallas',
    name: 'Walmart',
    neighborhood: 'Dallas',
    metro: 'dallas',
    metroLabel: 'Dallas, TX',
    region: 'texas',
    regionLabel: 'Texas',
    distance: 1028.0,
    x: 44,
    y: 50,
    regionX: 48,
    regionY: 35,
    usX: 48,
    usY: 68,
    heat: 11,
    tone: '#ff514b',
    address: 'Retail Rd, Dallas, TX',
    hours: [
      { day: 'Mon-Sun', time: '6:00 AM - 11:00 PM' },
      { day: 'Card counter', time: 'Customer service hours may vary' },
    ],
  },
  {
    id: 'target-plano',
    name: 'Target',
    neighborhood: 'Plano',
    metro: 'dallas',
    metroLabel: 'Dallas, TX',
    region: 'texas',
    regionLabel: 'Texas',
    distance: 1045.2,
    x: 62,
    y: 36,
    regionX: 53,
    regionY: 30,
    usX: 49,
    usY: 66,
    heat: 6,
    tone: '#ff7c82',
    address: 'Preston Rd, Plano, TX',
    hours: [
      { day: 'Mon-Sat', time: '8:00 AM - 10:00 PM' },
      { day: 'Sun', time: '8:00 AM - 9:00 PM' },
    ],
  },
  {
    id: 'gamestop-austin',
    name: 'GameStop',
    neighborhood: 'Austin',
    metro: 'austin',
    metroLabel: 'Austin, TX',
    region: 'texas',
    regionLabel: 'Texas',
    distance: 1168.5,
    x: 50,
    y: 56,
    regionX: 45,
    regionY: 63,
    usX: 47,
    usY: 73,
    heat: 5,
    tone: '#ff969b',
    address: 'South Lamar Blvd, Austin, TX',
    hours: [
      { day: 'Mon-Sat', time: '10:00 AM - 9:00 PM' },
      { day: 'Sun', time: '11:00 AM - 7:00 PM' },
    ],
  },
  {
    id: 'target-los-angeles',
    name: 'Target',
    neighborhood: 'Los Angeles',
    metro: 'los-angeles',
    metroLabel: 'Los Angeles, CA',
    region: 'west',
    regionLabel: 'West Coast',
    distance: 2410.2,
    x: 45,
    y: 60,
    regionX: 45,
    regionY: 61,
    usX: 15,
    usY: 60,
    heat: 9,
    tone: '#ff5e66',
    address: 'La Cienega Blvd, Los Angeles, CA',
    hours: [
      { day: 'Mon-Sat', time: '8:00 AM - 10:00 PM' },
      { day: 'Sun', time: '8:00 AM - 9:00 PM' },
    ],
  },
  {
    id: 'gamestop-anaheim',
    name: 'GameStop',
    neighborhood: 'Anaheim',
    metro: 'los-angeles',
    metroLabel: 'Los Angeles, CA',
    region: 'west',
    regionLabel: 'West Coast',
    distance: 2429.6,
    x: 58,
    y: 72,
    regionX: 49,
    regionY: 67,
    usX: 16,
    usY: 62,
    heat: 4,
    tone: '#ff9aa0',
    address: 'Harbor Blvd, Anaheim, CA',
    hours: [
      { day: 'Mon-Sat', time: '10:00 AM - 9:00 PM' },
      { day: 'Sun', time: '11:00 AM - 7:00 PM' },
    ],
  },
  {
    id: 'walmart-chicago',
    name: 'Walmart',
    neighborhood: 'Chicago',
    metro: 'chicago',
    metroLabel: 'Chicago, IL',
    region: 'midwest',
    regionLabel: 'Midwest',
    distance: 754.3,
    x: 52,
    y: 48,
    regionX: 55,
    regionY: 45,
    usX: 61,
    usY: 42,
    heat: 8,
    tone: '#ff666d',
    address: 'North Ave, Chicago, IL',
    hours: [
      { day: 'Mon-Sun', time: '6:00 AM - 11:00 PM' },
      { day: 'Card counter', time: 'Customer service hours may vary' },
    ],
  },
  {
    id: 'bestbuy-naperville',
    name: 'Best Buy',
    neighborhood: 'Naperville',
    metro: 'chicago',
    metroLabel: 'Chicago, IL',
    region: 'midwest',
    regionLabel: 'Midwest',
    distance: 780.1,
    x: 66,
    y: 62,
    regionX: 59,
    regionY: 49,
    usX: 62,
    usY: 43,
    heat: 5,
    tone: '#ff858b',
    address: 'Aurora Ave, Naperville, IL',
    hours: [
      { day: 'Mon-Sat', time: '10:00 AM - 8:00 PM' },
      { day: 'Sun', time: '11:00 AM - 7:00 PM' },
    ],
  },
  {
    id: 'target-brooklyn',
    name: 'Target',
    neighborhood: 'Brooklyn',
    metro: 'new-york',
    metroLabel: 'New York, NY',
    region: 'northeast',
    regionLabel: 'Northeast',
    distance: 633.2,
    x: 46,
    y: 62,
    regionX: 58,
    regionY: 61,
    usX: 84,
    usY: 37,
    heat: 7,
    tone: '#ff7078',
    address: 'Atlantic Ave, Brooklyn, NY',
    hours: [
      { day: 'Mon-Sat', time: '8:00 AM - 10:00 PM' },
      { day: 'Sun', time: '8:00 AM - 9:00 PM' },
    ],
  },
  {
    id: 'walmart-queens',
    name: 'Walmart',
    neighborhood: 'Queens',
    metro: 'new-york',
    metroLabel: 'New York, NY',
    region: 'northeast',
    regionLabel: 'Northeast',
    distance: 642.5,
    x: 61,
    y: 48,
    regionX: 62,
    regionY: 58,
    usX: 85,
    usY: 36,
    heat: 6,
    tone: '#ff8188',
    address: 'Queens Blvd, Queens, NY',
    hours: [
      { day: 'Mon-Sun', time: '6:00 AM - 11:00 PM' },
      { day: 'Card counter', time: 'Ask customer service' },
    ],
  },
  {
    id: 'target-seattle',
    name: 'Target',
    neighborhood: 'Seattle',
    metro: 'seattle',
    metroLabel: 'Seattle, WA',
    region: 'northwest',
    regionLabel: 'Northwest',
    distance: 2791.0,
    x: 43,
    y: 42,
    regionX: 37,
    regionY: 34,
    usX: 13,
    usY: 18,
    heat: 8,
    tone: '#ff626a',
    address: '2nd Ave, Seattle, WA',
    hours: [
      { day: 'Mon-Sat', time: '8:00 AM - 10:00 PM' },
      { day: 'Sun', time: '8:00 AM - 9:00 PM' },
    ],
  },
  {
    id: 'walmart-bellevue',
    name: 'Walmart',
    neighborhood: 'Bellevue',
    metro: 'seattle',
    metroLabel: 'Seattle, WA',
    region: 'northwest',
    regionLabel: 'Northwest',
    distance: 2802.4,
    x: 59,
    y: 52,
    regionX: 41,
    regionY: 39,
    usX: 14,
    usY: 19,
    heat: 5,
    tone: '#ff8e94',
    address: 'Factoria Blvd SE, Bellevue, WA',
    hours: [
      { day: 'Mon-Sun', time: '6:00 AM - 11:00 PM' },
      { day: 'Card counter', time: 'Customer service hours may vary' },
    ],
  },
];

const seedPings = [
  {
    id: 'ping-1',
    storeId: 'walmart-pineville',
    userId: 'john-b',
    user: 'John B.',
    userLevel: 7,
    avatar: 'JB',
    photoUri: null,
    pingType: 'restock',
    tcg: 'Pokemon',
    product: 'Booster Packs',
    stockStatus: 'in_stock',
    itemLocation: 'shelf',
    note: 'Two sealed booster trays near checkout lane 8.',
    timestamp: '2026-05-17T10:30:00',
    distance: 1.2,
    up: 12,
    down: 2,
    confirmed: true,
  },
  {
    id: 'ping-2',
    storeId: 'target-matthews',
    userId: 'friend-1',
    user: 'Alex R.',
    userLevel: 5,
    avatar: 'AR',
    photoUri: null,
    pingType: 'restock',
    tcg: 'One Piece',
    product: 'OP-06 Booster Box',
    stockStatus: 'in_stock',
    itemLocation: 'behind_counter',
    note: 'Customer service shelf had four boxes.',
    timestamp: '2026-05-17T09:20:00',
    distance: 3.4,
    up: 8,
    down: 1,
    confirmed: true,
  },
  {
    id: 'ping-3',
    storeId: 'gamestop-concord',
    userId: 'friend-2',
    user: 'Maya T.',
    userLevel: 4,
    avatar: 'MT',
    photoUri: null,
    pingType: 'restock',
    tcg: 'Lorcana',
    product: 'Starter Decks',
    stockStatus: 'in_stock',
    itemLocation: 'behind_counter',
    note: 'Restocked behind the counter. Ask staff.',
    timestamp: '2026-05-16T15:05:00',
    distance: 6.8,
    up: 5,
    down: 3,
    confirmed: false,
  },
  {
    id: 'ping-4',
    storeId: 'bestbuy-huntersville',
    userId: 'friend-3',
    user: 'Noah K.',
    userLevel: 6,
    avatar: 'NK',
    photoUri: null,
    pingType: 'line',
    tcg: 'Pokemon',
    product: 'Possible sealed restock',
    stockStatus: 'unknown',
    itemLocation: 'front_door',
    note: 'Five collectors lined up at the front doors before opening.',
    timestamp: '2026-05-17T07:42:00',
    distance: 8.1,
    up: 9,
    down: 1,
    confirmed: true,
  },
];

const seedRestockEvents = [
  { storeId: 'walmart-pineville', day: 'Mon', hour: 10, weight: 9 },
  { storeId: 'walmart-pineville', day: 'Mon', hour: 11, weight: 8 },
  { storeId: 'walmart-pineville', day: 'Tue', hour: 9, weight: 7 },
  { storeId: 'walmart-pineville', day: 'Tue', hour: 10, weight: 10 },
  { storeId: 'walmart-pineville', day: 'Wed', hour: 10, weight: 9 },
  { storeId: 'walmart-pineville', day: 'Thu', hour: 11, weight: 8 },
  { storeId: 'target-matthews', day: 'Mon', hour: 8, weight: 6 },
  { storeId: 'target-matthews', day: 'Wed', hour: 9, weight: 8 },
  { storeId: 'target-matthews', day: 'Fri', hour: 12, weight: 6 },
  { storeId: 'gamestop-concord', day: 'Thu', hour: 15, weight: 7 },
  { storeId: 'bestbuy-huntersville', day: 'Tue', hour: 11, weight: 6 },
];

const seedListings = [
  {
    id: 'market-1',
    title: '151 Booster Box',
    tcg: 'Pokemon',
    price: '$120',
    tradeValue: '',
    type: 'Sale',
    intents: ['sale'],
    condition: 'Sealed',
    description: 'Factory sealed 151 booster box. Can meet near Pineville after 5 PM.',
    location: 'Charlotte, NC',
    distance: 4.2,
    sellerId: 'friend-1',
    seller: 'Alex R.',
    status: 'active',
    saved: false,
    images: [],
    color: '#ff4c5f',
  },
  {
    id: 'market-2',
    title: 'OP-06 Booster Box',
    tcg: 'One Piece',
    price: '',
    tradeValue: 'Pokemon 151 or sealed OP packs',
    type: 'Trade',
    intents: ['trade'],
    condition: 'Sealed',
    description: 'Looking to trade for Pokemon sealed product or alternate art singles.',
    location: 'Pineville, NC',
    distance: 8.7,
    sellerId: 'friend-2',
    seller: 'Maya T.',
    status: 'active',
    saved: true,
    images: [],
    color: '#e3b45e',
  },
  {
    id: 'market-3',
    title: 'Charizard ex SIR',
    tcg: 'Pokemon',
    price: '$65',
    tradeValue: 'One Piece manga rares',
    type: 'Sale',
    intents: ['sale', 'trade'],
    condition: 'Near Mint',
    description: 'Sleeved immediately. Open to cash or One Piece trade offers.',
    location: 'Matthews, NC',
    distance: 24.5,
    sellerId: 'friend-3',
    seller: 'Noah K.',
    status: 'active',
    saved: false,
    images: [],
    color: '#ee766a',
  },
  {
    id: 'market-4',
    title: 'Lorcana Starter Set',
    tcg: 'Lorcana',
    price: '$24',
    tradeValue: '',
    type: 'Sale',
    intents: ['sale'],
    condition: 'New',
    description: 'Extra starter set from a local restock.',
    location: 'Charlotte, NC',
    distance: 2.6,
    sellerId: 'john-b',
    seller: 'John B.',
    status: 'active',
    saved: false,
    images: [],
    color: '#748cff',
  },
];

const seedFriends = [
  {
    id: 'friend-1',
    name: 'Alex R.',
    handle: '@alexrips',
    avatar: 'AR',
    photoUri: null,
    level: 5,
    favoriteTcg: 'Pokemon',
    location: 'Pineville, NC',
    status: 'pinged Target',
    lastSeen: '40 min ago',
    collectorUrl: 'https://collectr.app/alexr',
    trusted: true,
    trustScore: 90,
  },
  {
    id: 'friend-2',
    name: 'Maya T.',
    handle: '@mayatrades',
    avatar: 'MT',
    photoUri: null,
    level: 4,
    favoriteTcg: 'One Piece',
    location: 'Concord, NC',
    status: 'listed OP-06 Booster Box',
    lastSeen: '1 hr ago',
    collectorUrl: 'https://collectr.app/mayat',
    trusted: true,
    trustScore: 88,
  },
  {
    id: 'friend-3',
    name: 'Noah K.',
    handle: '@noahpulls',
    avatar: 'NK',
    photoUri: null,
    level: 6,
    favoriteTcg: 'Lorcana',
    location: 'Matthews, NC',
    status: 'confirmed Walmart',
    lastSeen: '2 hr ago',
    collectorUrl: 'https://collectr.app/noahk',
    trusted: false,
    trustScore: 76,
  },
];

const seedRatings = [
  {
    id: 'rating-1',
    ratedUserId: 'john-b',
    ratedUserName: 'John B.',
    reviewer: 'Alex R.',
    score: 5,
    item: '151 Booster Box',
    note: 'Fast meetup and item was exactly as described.',
    createdAt: '2026-05-11T18:15:00',
  },
  {
    id: 'rating-2',
    ratedUserId: 'john-b',
    ratedUserName: 'John B.',
    reviewer: 'Maya T.',
    score: 5,
    item: 'Pokemon binder trade',
    note: 'Packed everything safely and confirmed condition up front.',
    createdAt: '2026-05-09T13:40:00',
  },
  {
    id: 'rating-3',
    ratedUserId: 'john-b',
    ratedUserName: 'John B.',
    reviewer: 'Noah K.',
    score: 4,
    item: 'Lorcana deck trade',
    note: 'Good trade. A few minutes late but communicated well.',
    createdAt: '2026-05-04T16:05:00',
  },
  {
    id: 'rating-4',
    ratedUserId: 'friend-1',
    ratedUserName: 'Alex R.',
    reviewer: 'John B.',
    score: 5,
    item: '151 Booster Box',
    transactionId: 'txn-1',
    note: 'Clear photos and easy pickup.',
    createdAt: '2026-05-12T12:20:00',
  },
  {
    id: 'rating-5',
    ratedUserId: 'friend-2',
    ratedUserName: 'Maya T.',
    reviewer: 'John B.',
    score: 4,
    item: 'OP-06 Booster Box',
    note: 'Fair trade and quick replies.',
    createdAt: '2026-05-10T11:10:00',
  },
];

const seedCompletedTransactions = [
  {
    id: 'txn-1',
    listingId: 'market-1',
    sellerId: 'friend-1',
    sellerName: 'Alex R.',
    buyerId: 'john-b',
    buyerName: 'John B.',
    item: '151 Booster Box',
    completedAt: '2026-05-12T12:00:00',
    ratingId: 'rating-4',
  },
];

function storeFor(id) {
  return stores.find((store) => store.id === id) || stores[0];
}

function nextMapZoom(current, direction) {
  const index = mapZoomLevels.indexOf(current);
  const next = Math.max(0, Math.min(mapZoomLevels.length - 1, index + direction));
  return mapZoomLevels[next] || 'local';
}

function mapZoomLabel(value) {
  if (value === 'us') return 'US';
  if (value === 'regional') return 'Region';
  return 'Local';
}

function visibleStoresForMap(selectedStore, zoom) {
  const selected = storeFor(selectedStore);
  if (zoom === 'us') return stores;
  if (zoom === 'regional') return stores.filter((store) => store.region === selected.region);
  return stores.filter((store) => store.metro === selected.metro);
}

function mapPointForStore(store, zoom) {
  if (zoom === 'us') return { x: store.usX, y: store.usY };
  if (zoom === 'regional') return { x: store.regionX, y: store.regionY };
  return { x: store.x, y: store.y };
}

function mapContextLabel(selectedStore, zoom) {
  const selected = storeFor(selectedStore);
  if (zoom === 'us') return 'United States';
  if (zoom === 'regional') return selected.regionLabel;
  return selected.metroLabel;
}

function mapLabels(selectedStore, zoom) {
  const selected = storeFor(selectedStore);
  if (zoom === 'us') {
    return [
      { label: 'West Coast', top: 62, left: 18 },
      { label: 'Texas', top: 178, left: 128 },
      { label: 'Midwest', top: 88, right: 112 },
      { label: 'Northeast', top: 72, right: 28 },
      { label: 'Southeast', bottom: 52, right: 58 },
    ];
  }
  if (zoom === 'regional') {
    return [
      { label: selected.regionLabel, top: 28, left: 18 },
      { label: 'Nearby metros', bottom: 32, left: 30 },
      { label: 'Store clusters', top: 86, right: 28 },
    ];
  }
  return [
    { label: selected.metroLabel, top: 35, left: 18 },
    { label: selected.neighborhood, top: 85, right: 35 },
    { label: 'Near you', bottom: 36, left: 34 },
  ];
}

function formatTime(value) {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value));
}

function formatReviewDate(value) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}

function timeAgo(value) {
  const minutes = Math.max(1, Math.round((Date.now() - new Date(value).getTime()) / 60000));
  if (minutes < 60) return `${minutes} min ago`;
  if (minutes < 1440) return `${Math.round(minutes / 60)} hr ago`;
  return `${Math.round(minutes / 1440)} day ago`;
}

function hourLabel(hour) {
  if (hour === 12) return '12p';
  if (hour > 12) return `${hour - 12}p`;
  return `${hour}a`;
}

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .replace('.', '');
}

function ratingSummary(ratings, userId) {
  const matches = ratings.filter((rating) => rating.ratedUserId === userId);
  if (!matches.length) return { average: 0, count: 0 };
  return {
    average: matches.reduce((sum, rating) => sum + rating.score, 0) / matches.length,
    count: matches.length,
  };
}

function userIdFromName(name) {
  return (name || 'collector').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'collector';
}

function handleFromName(name) {
  return `@${(name || 'collector').toLowerCase().replace(/[^a-z0-9]/g, '') || 'collector'}`;
}

function currentProfileForView(profile, levelProgress) {
  return {
    ...profile,
    avatar: profile.avatar || initials(profile.name),
    photoUri: profile.photoUri || null,
    level: levelProgress.level,
    trustScore: profile.trustScore,
    status: 'Managing your local collector network',
    lastSeen: 'now',
    isCurrentUser: true,
    isFriend: false,
  };
}

function friendProfileForView(friend) {
  return {
    ...friend,
    avatar: friend.avatar || initials(friend.name),
    photoUri: friend.photoUri || null,
    handle: friend.handle || handleFromName(friend.name),
    level: friend.level || 1,
    trustScore: friend.trustScore ?? (friend.trusted ? 90 : 74),
    isCurrentUser: false,
    isFriend: true,
  };
}

function isFriendWithUser(state, user) {
  return state.friends.some((friend) => friend.id === user.id || friend.name === user.name);
}

function profileForUser(state, userId, fallbackName) {
  if (userId === state.profile.id || fallbackName === state.profile.name) {
    return currentProfileForView(state.profile, state.levelProgress);
  }

  const friend = state.friends.find((item) => item.id === userId || item.name === fallbackName);
  if (friend) return friendProfileForView(friend);

  const listing = state.listings.find((item) => sellerIdForListing(item) === userId || item.seller === fallbackName);
  if (listing) {
    const name = listing.seller;
    const user = {
      id: sellerIdForListing(listing),
      name,
      handle: handleFromName(name),
      avatar: initials(name),
      photoUri: listing.sellerPhotoUri || null,
      level: 2,
      favoriteTcg: listing.tcg,
      location: listing.location,
      collectorUrl: '',
      status: `Listed ${listing.title}`,
      lastSeen: 'recently',
      trustScore: 72,
      trusted: false,
      isCurrentUser: false,
    };
    return { ...user, isFriend: isFriendWithUser(state, user) };
  }

  const ping = state.pings.find((item) => item.userId === userId || item.user === fallbackName);
  if (ping) {
    const name = ping.user;
    const user = {
      id: ping.userId || userIdFromName(name),
      name,
      handle: handleFromName(name),
      avatar: ping.avatar || initials(name),
      photoUri: ping.photoUri || null,
      level: ping.userLevel || 1,
      favoriteTcg: ping.tcg,
      location: `${storeFor(ping.storeId).neighborhood}, NC`,
      collectorUrl: '',
      status: isLinePing(ping) ? 'Tagged a line forming' : 'Tagged a restock',
      lastSeen: timeAgo(ping.timestamp),
      trustScore: confidenceFor(ping),
      trusted: ping.confirmed,
      isCurrentUser: false,
    };
    return { ...user, isFriend: isFriendWithUser(state, user) };
  }

  const name = fallbackName || 'Collector';
  const user = {
    id: userId || userIdFromName(name),
    name,
    handle: handleFromName(name),
    avatar: initials(name),
    photoUri: null,
    level: 1,
    favoriteTcg: 'Pokemon',
    location: state.profile.location,
    collectorUrl: '',
    status: 'Local collector',
    lastSeen: 'recently',
    trustScore: 70,
    trusted: false,
    isCurrentUser: false,
  };
  return { ...user, isFriend: isFriendWithUser(state, user) };
}

function sellerIdForListing(listing) {
  return listing.sellerId || listing.seller.toLowerCase().replaceAll(' ', '-').replaceAll('.', '');
}

function listingIntents(listing) {
  if (listing.intents?.length) return listing.intents;
  return listing.type === 'Trade' ? ['trade'] : ['sale'];
}

function listingIntentLabel(listing) {
  const intents = listingIntents(listing);
  if (intents.includes('sale') && intents.includes('trade')) return 'Sale + Trade';
  if (intents.includes('trade')) return 'For Trade';
  return 'For Sale';
}

function listingPrimaryValue(listing) {
  const intents = listingIntents(listing);
  if (intents.includes('sale') && listing.price) return listing.price;
  if (intents.includes('trade') && listing.tradeValue) return 'Trade';
  return intents.includes('sale') ? 'Make offer' : 'Trade';
}

function completedTransactionForListing(transactions, listing, profile) {
  return transactions.find(
    (transaction) =>
      transaction.listingId === listing.id &&
      transaction.sellerId === sellerIdForListing(listing) &&
      transaction.buyerId === profile.id,
  );
}

function ratingForTransaction(ratings, transactionId) {
  return ratings.find((rating) => rating.transactionId === transactionId);
}

function passwordMeetsRequirements(value) {
  return value.length >= 12 && /[A-Za-z]/.test(value) && /\d/.test(value) && /[^A-Za-z0-9]/.test(value);
}

function isLinePing(ping) {
  return ping.pingType === 'line';
}

function itemLocationLabel(value) {
  if (value === 'behind_counter') return 'Behind counter';
  if (value === 'shelf') return 'On shelf';
  if (value === 'front_door') return 'Front door';
  return 'Location unknown';
}

function itemLocationDetail(value) {
  if (value === 'behind_counter') return 'Ask an employee to purchase';
  if (value === 'shelf') return 'Customer pickup shelf';
  if (value === 'front_door') return 'Line forming before open';
  return 'Needs detail';
}

function confidenceFor(ping) {
  const total = ping.up + ping.down;
  if (!total) return 68;
  const lift = ping.confirmed ? 12 : 4;
  return Math.max(24, Math.min(97, Math.round(((ping.up + lift) / (total + lift)) * 100)));
}

function levelProgressFor(profile, pings, listings, ratings, friends) {
  const userPings = pings.filter((ping) => ping.user === profile.name);
  const userListings = listings.filter((listing) => sellerIdForListing(listing) === profile.id);
  const soldListings = userListings.filter((listing) => ['sold', 'completed'].includes(listing.status));
  const receivedRatings = ratings.filter((rating) => rating.ratedUserId === profile.id);
  const givenRatings = ratings.filter((rating) => rating.reviewer === profile.name);
  const sources = [
    { id: 'pings', label: 'Store pings', count: userPings.length, xp: userPings.length * 35 },
    { id: 'sales', label: 'Sales', count: soldListings.length, xp: soldListings.length * 90 },
    {
      id: 'listings',
      label: 'Listings',
      count: userListings.length - soldListings.length,
      xp: (userListings.length - soldListings.length) * 25,
    },
    { id: 'reviews', label: 'Reviews', count: receivedRatings.length, xp: receivedRatings.length * 30 },
    { id: 'community', label: 'Community', count: givenRatings.length + friends.length, xp: (givenRatings.length + friends.length) * 18 },
  ];
  const activityXp = sources.reduce((sum, source) => sum + source.xp, 0);
  const totalXp = profile.baseXp + activityXp;
  const level = Math.floor(totalXp / XP_PER_LEVEL) + 1;
  const currentLevelXp = (level - 1) * XP_PER_LEVEL;
  const progressPercent = Math.round(((totalXp - currentLevelXp) / XP_PER_LEVEL) * 100);

  return {
    level,
    totalXp,
    activityXp,
    nextLevel: level + 1,
    xpToNext: level * XP_PER_LEVEL - totalXp,
    progressPercent,
    sources,
  };
}

function buildHeatMap(events, selectedStore) {
  const scores = new Map();
  events
    .filter((event) => event.storeId === selectedStore)
    .forEach((event) => {
      const key = `${event.day}-${event.hour}`;
      scores.set(key, Math.max(scores.get(key) || 0, event.weight));
    });
  return scores;
}

function AppShell() {
  const insets = useSafeAreaInsets();
  const [authenticated, setAuthenticated] = useState(false);
  const [view, setView] = useState('map');
  const [profile, setProfile] = useState(currentUser);
  const [pings, setPings] = useState(seedPings);
  const [restockEvents, setRestockEvents] = useState(seedRestockEvents);
  const [listings, setListings] = useState(seedListings);
  const [friends, setFriends] = useState(seedFriends);
  const [ratings, setRatings] = useState(seedRatings);
  const [completedTransactions, setCompletedTransactions] = useState(seedCompletedTransactions);
  const [selectedStore, setSelectedStore] = useState('walmart-pineville');
  const [mapZoom, setMapZoom] = useState('local');
  const [selectedProfileId, setSelectedProfileId] = useState(currentUser.id);
  const [selectedProfileName, setSelectedProfileName] = useState(currentUser.name);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [pingOpen, setPingOpen] = useState(false);
  const [listingOpen, setListingOpen] = useState(false);
  const [ratingTarget, setRatingTarget] = useState(null);

  const levelProgress = useMemo(
    () => levelProgressFor(profile, pings, listings, ratings, friends),
    [profile, pings, listings, ratings, friends],
  );

  function votePing(id, type) {
    const ping = pings.find((item) => item.id === id);
    setPings((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              up: type === 'up' ? item.up + 1 : item.up,
              down: type === 'down' ? item.down + 1 : item.down,
            }
          : item,
      ),
    );
    if (ping) {
      const date = new Date(ping.timestamp);
      setRestockEvents((items) => [
        ...items,
        {
          storeId: ping.storeId,
          day: days[(date.getDay() + 6) % 7],
          hour: date.getHours(),
          weight: type === 'up' ? 3 : 1,
        },
      ]);
    }
  }

  function selectStore(storeId) {
    setProfileMenuOpen(false);
    setSelectedStore(storeId);
  }

  function zoomMap(direction) {
    setMapZoom((current) => nextMapZoom(current, direction));
  }

  function createPing(form) {
    const now = new Date();
    const store = storeFor(form.storeId);
    const nextPings = [
      {
        id: `ping-${now.getTime()}`,
        storeId: form.storeId,
        userId: profile.id,
        user: profile.name,
        userLevel: levelProgress.level,
        avatar: profile.avatar,
        photoUri: profile.photoUri,
        pingType: form.pingType,
        tcg: form.tcg,
        product: form.product || (form.pingType === 'line' ? 'Possible TCG restock' : 'Booster Packs'),
        stockStatus: form.pingType === 'line' ? 'unknown' : 'in_stock',
        itemLocation: form.pingType === 'line' ? 'front_door' : form.itemLocation,
        note:
          form.note ||
          (form.pingType === 'line'
            ? 'A line is starting to form near the front door before opening.'
            : 'Fresh product spotted in store.'),
        timestamp: now.toISOString(),
        distance: store.distance,
        up: 1,
        down: 0,
        confirmed: Boolean(form.coords),
      },
      ...pings,
    ];
    setPings(nextPings);
    setRestockEvents((items) => [
      ...items,
      {
          storeId: form.storeId,
          day: days[(now.getDay() + 6) % 7],
          hour: now.getHours(),
          weight: form.pingType === 'line' ? 2 : form.coords ? 5 : 4,
        },
      ]);
    setSelectedStore(form.storeId);
    setMapZoom('local');
    setView('map');
    setPingOpen(false);
  }

  function createListing(form) {
    const now = new Date();
    setListings((items) => [
      {
        id: `market-${now.getTime()}`,
        title: form.title || 'Booster Bundle',
        tcg: form.tcg,
        price: form.price || '$45',
        tradeValue: form.tradeValue || '',
        type: form.intents.includes('trade') && !form.intents.includes('sale') ? 'Trade' : 'Sale',
        intents: form.intents,
        condition: form.condition || 'Near Mint',
        description: form.description || 'Message me if you want more details.',
        location: profile.location,
        distance: 1.0,
        sellerId: profile.id,
        seller: profile.name,
        sellerPhotoUri: profile.photoUri,
        status: 'active',
        saved: false,
        images: form.images,
        color: form.tcg === 'One Piece' ? '#e3b45e' : form.tcg === 'Lorcana' ? '#748cff' : '#ff4c5f',
      },
      ...items,
    ]);
    setListingOpen(false);
    setView('market');
  }

  function markSold(id) {
    setListings((items) => items.map((listing) => (listing.id === id ? { ...listing, status: 'sold' } : listing)));
  }

  function completeTransaction(listing) {
    const sellerId = sellerIdForListing(listing);
    const existing = completedTransactionForListing(completedTransactions, listing, profile);
    if (existing || sellerId === profile.id) return;

    const now = new Date();
    const transaction = {
      id: `txn-${now.getTime()}`,
      listingId: listing.id,
      sellerId,
      sellerName: listing.seller,
      buyerId: profile.id,
      buyerName: profile.name,
      item: listing.title,
      completedAt: now.toISOString(),
      ratingId: null,
    };
    setCompletedTransactions((items) => [transaction, ...items]);
    setListings((items) =>
      items.map((item) => (item.id === listing.id ? { ...item, status: 'completed' } : item)),
    );
  }

  function addFriend() {
    setFriends((items) => [
      {
        id: `friend-${Date.now()}`,
        name: 'Sam P.',
        handle: '@sampcollects',
        avatar: 'SP',
        photoUri: null,
        level: 3,
        favoriteTcg: 'Pokemon',
        location: profile.location,
        status: 'joined your local circle',
        lastSeen: 'now',
        collectorUrl: 'https://collectr.app/samp',
        trusted: false,
        trustScore: 73,
      },
      ...items,
    ]);
  }

  function openUserProfile(userId, fallbackName) {
    const lookupState = { profile, pings, listings, friends, ratings, levelProgress };
    const selected = profileForUser(lookupState, userId, fallbackName);
    setSelectedProfileId(selected.id);
    setSelectedProfileName(selected.name);
    setProfileMenuOpen(false);
    setView('profile');
  }

  function openOwnProfile() {
    openUserProfile(profile.id, profile.name);
  }

  function addFriendFromProfile(user) {
    if (!user || user.isCurrentUser || isFriendWithUser({ friends }, user)) return;
    setFriends((items) => [
      {
        id: user.id,
        name: user.name,
        handle: user.handle || handleFromName(user.name),
        avatar: user.avatar || initials(user.name),
        photoUri: user.photoUri || null,
        level: user.level || 1,
        favoriteTcg: user.favoriteTcg || 'Pokemon',
        location: user.location || profile.location,
        status: 'added from profile',
        lastSeen: user.lastSeen || 'recently',
        collectorUrl: user.collectorUrl || '',
        trusted: false,
        trustScore: user.trustScore || 72,
      },
      ...items,
    ]);
  }

  async function pickProfilePhoto() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.status !== 'granted') return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });
    if (result.canceled || !result.assets?.[0]?.uri) return;

    setProfile((current) => ({ ...current, photoUri: result.assets[0].uri }));
  }

  function submitRating(form) {
    if (!form.transactionId) {
      setRatingTarget(null);
      return;
    }
    const now = new Date();
    const ratingId = `rating-${now.getTime()}`;
    setRatings((items) => [
      {
        id: ratingId,
        ratedUserId: form.ratedUserId,
        ratedUserName: form.ratedUserName,
        reviewerId: profile.id,
        reviewer: profile.name,
        score: form.score,
        item: form.item,
        transactionId: form.transactionId,
        note: form.note || 'Completed transaction through TCGping.',
        createdAt: now.toISOString(),
      },
      ...items,
    ]);
    setCompletedTransactions((items) =>
      items.map((transaction) =>
        transaction.id === form.transactionId ? { ...transaction, ratingId } : transaction,
      ),
    );
    setRatingTarget(null);
  }

  const state = {
    profile,
    pings,
    restockEvents,
    listings,
    friends,
    ratings,
    completedTransactions,
    selectedStore,
    mapZoom,
    selectedProfileId,
    selectedProfileName,
    profileMenuOpen,
    levelProgress,
  };
  const actions = {
    setView: (nextView) => {
      setProfileMenuOpen(false);
      setView(nextView);
    },
    setSelectedStore: selectStore,
    zoomMap,
    setMapZoom,
    votePing,
    createPing,
    createListing,
    markSold,
    completeTransaction,
    addFriend,
    addFriendFromProfile,
    setProfile,
    pickProfilePhoto,
    openUserProfile,
    openOwnProfile,
    toggleProfileMenu: () => setProfileMenuOpen((open) => !open),
    closeProfileMenu: () => setProfileMenuOpen(false),
    openPing: () => {
      setProfileMenuOpen(false);
      setPingOpen(true);
    },
    openListing: () => {
      setProfileMenuOpen(false);
      setListingOpen(true);
    },
    openRating: setRatingTarget,
  };

  if (!authenticated) {
    return <AuthScreen insets={insets} onEnter={() => setAuthenticated(true)} />;
  }

  return (
    <View style={styles.app}>
      <StatusBar style="light" />
      <View style={{ flex: 1 }}>
        {view === 'map' && <MapScreen state={state} actions={actions} />}
        {view === 'pings' && <PingsScreen state={state} actions={actions} />}
        {view === 'market' && <MarketScreen state={state} actions={actions} />}
        {view === 'friends' && <FriendsScreen state={state} actions={actions} />}
        {view === 'profile' && <ProfileScreen state={state} actions={actions} />}
      </View>
      <BottomNav
        view={view}
        setView={(nextView) => {
          setProfileMenuOpen(false);
          setView(nextView);
        }}
        insets={insets}
        openPing={actions.openPing}
      />
      <PingModal
        visible={pingOpen}
        pings={pings}
        selectedStore={selectedStore}
        onClose={() => setPingOpen(false)}
        onCreate={createPing}
      />
      <ListingModal
        visible={listingOpen}
        profile={profile}
        onClose={() => setListingOpen(false)}
        onCreate={createListing}
      />
      <RatingModal
        visible={Boolean(ratingTarget)}
        target={ratingTarget}
        onClose={() => setRatingTarget(null)}
        onSubmit={submitRating}
      />
    </View>
  );
}

function AuthScreen({ insets, onEnter }) {
  const [mode, setMode] = useState('signin');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberDevice, setRememberDevice] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [authMessage, setAuthMessage] = useState('');

  function changeMode(nextMode) {
    setMode(nextMode);
    setAuthMessage('');
  }

  function handleEnter() {
    if (mode === 'create') {
      if (!firstName.trim() || !lastName.trim() || !email.trim() || !password || !confirmPassword) {
        setAuthMessage('Please complete every account field.');
        return;
      }
      if (!passwordMeetsRequirements(password)) {
        setAuthMessage('Password must be at least 12 characters and include a letter, number, and special character.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthMessage('Passwords do not match.');
        return;
      }
    }
    onEnter({ mode, email, rememberDevice });
  }

  return (
    <KeyboardAvoidingView style={styles.authShell} behavior="padding">
      <StatusBar style="light" />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[styles.authContent, { paddingTop: insets.top + 36, paddingBottom: insets.bottom + 32 }]}
      >
        <View style={styles.authBrand}>
          <Image source={logo} style={styles.authLogo} />
          <BrandTitle size="large" />
          <Text style={styles.authSubtitle} selectable>
            THE COLLECTOR'S NETWORK
          </Text>
        </View>
        <View style={styles.authPanel}>
          <View style={styles.segment}>
            {['signin', 'create'].map((item) => (
              <Pressable
                key={item}
                style={[styles.segmentButton, mode === item && styles.segmentButtonActive]}
                onPress={() => changeMode(item)}
              >
                <Text style={[styles.segmentText, mode === item && styles.segmentTextActive]}>
                  {item === 'signin' ? 'Sign In' : 'Create Account'}
                </Text>
              </Pressable>
            ))}
          </View>
          {mode === 'create' && (
            <View style={styles.nameFieldRow}>
              <View style={styles.nameFieldRowField}>
                <Field value={firstName} onChangeText={setFirstName} placeholder="First Name" />
              </View>
              <View style={styles.nameFieldRowField}>
                <Field value={lastName} onChangeText={setLastName} placeholder="Last Name" />
              </View>
            </View>
          )}
          <Field value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" autoCapitalize="none" />
          <Field value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry />
          {mode === 'create' && (
            <Field
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm password"
              secureTextEntry
            />
          )}
          {mode === 'create' && password && !passwordMeetsRequirements(password) && (
            <Text style={styles.passwordHintWarning}>
              Password must be 12+ characters with a letter, number, and special character.
            </Text>
          )}
          {authMessage ? <Text style={styles.authMessage}>{authMessage}</Text> : null}
          <View style={styles.authRow}>
            <Pressable
              style={styles.rememberControl}
              onPress={() => setRememberDevice((value) => !value)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: rememberDevice }}
            >
              <View style={[styles.checkbox, rememberDevice && styles.checkboxActive]}>
                {rememberDevice && <CheckCircle2 size={14} color="#f3f6ff" />}
              </View>
              <Text style={styles.mutedText}>Remember this device</Text>
            </Pressable>
            <Pressable style={styles.forgotButton} onPress={() => setForgotOpen(true)}>
              <Text style={styles.authLinkText}>Forgot password?</Text>
            </Pressable>
          </View>
          <PrimaryButton label={mode === 'signin' ? 'Sign In' : 'Create Account'} onPress={handleEnter} icon={Navigation} />
          <Text style={styles.dividerLabel}>OR CONTINUE WITH</Text>
          <View style={styles.providerRow}>
            <Pressable style={styles.providerButton}>
              <CircleUserRound color="#f3f6ff" size={18} />
              <Text style={styles.providerText}>Google</Text>
            </Pressable>
            <Pressable style={styles.providerButton}>
              <ShoppingBag color="#f3f6ff" size={18} />
              <Text style={styles.providerText}>Apple</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
      <ForgotPasswordSheet visible={forgotOpen} email={email} onClose={() => setForgotOpen(false)} />
    </KeyboardAvoidingView>
  );
}

function ForgotPasswordSheet({ visible, email, onClose }) {
  const [resetEmail, setResetEmail] = useState(email);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (visible) {
      setResetEmail(email);
      setSent(false);
    }
  }, [email, visible]);

  return (
    <Sheet visible={visible} title="Reset Password" onClose={onClose}>
      <Text style={styles.bodyText}>Enter your account email and TCGping will send a reset link.</Text>
      <Field
        value={resetEmail}
        onChangeText={(value) => {
          setResetEmail(value);
          setSent(false);
        }}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      {sent ? (
        <Text style={styles.authMessage}>Reset link queued for {resetEmail || 'your email'}.</Text>
      ) : null}
      <PrimaryButton label="Send Reset Link" onPress={() => setSent(true)} icon={Navigation} />
    </Sheet>
  );
}

function Screen({ children }) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={styles.screen}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.screenContent, { paddingTop: 8, paddingBottom: insets.bottom + 118 }]}
    >
      {children}
    </ScrollView>
  );
}

function UserAvatar({ user, size = 40, style }) {
  const label = user?.avatar || initials(user?.name || 'TCG');
  const radius = size / 2;

  return (
    <View style={[styles.userAvatar, { width: size, height: size, borderRadius: radius }, style]}>
      {user?.photoUri ? (
        <Image source={{ uri: user.photoUri }} style={{ width: size, height: size, borderRadius: radius }} />
      ) : (
        <Text style={[styles.avatarText, size >= 60 && styles.avatarHeroText]}>{label}</Text>
      )}
    </View>
  );
}

function AppHeader({ state, actions }) {
  const profile = state.profile;
  return (
    <View style={styles.header}>
      <View style={styles.brandRow}>
        <Image source={logo} style={styles.headerLogo} />
        <BrandTitle size="header" />
      </View>
      <View style={styles.locationPill}>
        <MapPin size={15} color="#aebcff" />
        <Text style={styles.locationText}>{profile.location}</Text>
      </View>
      <Pressable style={styles.avatarMenuButton} onPress={actions.toggleProfileMenu}>
        <UserAvatar user={profile} size={34} />
        <ChevronDown size={12} color="#cdd5ff" />
      </Pressable>
      {state.profileMenuOpen && (
        <View style={styles.profileMenu}>
          <Pressable style={styles.profileMenuItem} onPress={actions.openOwnProfile}>
            <CircleUserRound size={17} color="#b8c5ff" />
            <View>
              <Text style={styles.profileMenuText}>My Profile</Text>
              <Text style={styles.profileMenuSubtext}>Edit account and photo</Text>
            </View>
          </Pressable>
          <Pressable style={styles.profileMenuItem} onPress={() => actions.setView('friends')}>
            <UsersRound size={17} color="#b8c5ff" />
            <View>
              <Text style={styles.profileMenuText}>Friends</Text>
              <Text style={styles.profileMenuSubtext}>Local collector circle</Text>
            </View>
          </Pressable>
        </View>
      )}
    </View>
  );
}

function BrandTitle({ size = 'header' }) {
  const large = size === 'large';
  const textStyle = large ? styles.brandTitleLarge : styles.brandTitleHeader;
  const dotStyle = large ? styles.brandTitleDotLarge : styles.brandTitleDotHeader;

  return (
    <View
      style={[styles.brandTitleWordmark, large ? styles.brandTitleWordmarkLarge : styles.brandTitleWordmarkHeader]}
      accessibilityRole="header"
      accessibilityLabel="TCGping"
      accessible
    >
      <Text style={[styles.brandTitleText, textStyle]}>TCGp</Text>
      <View style={[styles.brandTitleIWrap, large ? styles.brandTitleIWrapLarge : styles.brandTitleIWrapHeader]}>
        <Text style={[styles.brandTitleText, textStyle, styles.brandTitleIText]}>i</Text>
        <View pointerEvents="none" style={[styles.brandTitleIDot, dotStyle]} />
      </View>
      <Text style={[styles.brandTitleText, textStyle]}>ng</Text>
    </View>
  );
}

function MapScreen({ state, actions }) {
  const selected = storeFor(state.selectedStore);
  return (
    <Screen>
      <AppHeader state={state} actions={actions} />
      <MapSurface
        pings={state.pings}
        selectedStore={state.selectedStore}
        mapZoom={state.mapZoom}
        onSelectStore={actions.setSelectedStore}
        onZoomIn={() => actions.zoomMap(-1)}
        onZoomOut={() => actions.zoomMap(1)}
        onSetZoom={actions.setMapZoom}
      />
      <StoreSummary store={selected} />
      <PingCard
        ping={state.pings[0]}
        user={profileForUser(state, state.pings[0].userId, state.pings[0].user)}
        onVote={actions.votePing}
        onOpenUser={actions.openUserProfile}
      />
      <RestockInsights events={state.restockEvents} selectedStore={state.selectedStore} />
      <LocalMarketPreview state={state} actions={actions} />
    </Screen>
  );
}

function MapSurface({ pings, selectedStore, mapZoom, onSelectStore, onZoomIn, onZoomOut, onSetZoom }) {
  const { width } = useWindowDimensions();
  const compact = width < 380;
  const selected = storeFor(selectedStore);
  const visibleStores = visibleStoresForMap(selectedStore, mapZoom);
  const context = mapContextLabel(selectedStore, mapZoom);
  const labels = mapLabels(selectedStore, mapZoom);

  return (
    <View style={styles.mapCard}>
      <View style={styles.mapTopBar}>
        <Pressable
          style={styles.mapTool}
          onPress={() => {
            onSelectStore('walmart-pineville');
            onSetZoom('local');
          }}
        >
          <LocateFixed size={16} color="#cdd5ff" />
          <Text style={styles.mapToolText}>Near me</Text>
        </Pressable>
        <View style={styles.mapZoomPill}>
          <Text style={styles.mapZoomText}>{mapZoomLabel(mapZoom)}</Text>
          <Text style={styles.mapContextText}>{context}</Text>
        </View>
        <Pressable style={styles.mapTool} onPress={() => onSetZoom('us')}>
          <TrendingUp size={16} color="#cdd5ff" />
          <Text style={styles.mapToolText}>US</Text>
        </Pressable>
      </View>
      <Pressable style={[styles.mapGrid, compact && { height: 230 }]} onPress={onZoomIn}>
        <View style={[styles.road, styles.roadOne]} />
        <View style={[styles.road, styles.roadTwo]} />
        <View style={[styles.road, styles.roadThree]} />
        {labels.map((label) => (
          <Text key={label.label} style={[styles.cityLabel, label]}>
            {label.label}
          </Text>
        ))}
        {visibleStores.map((store) => {
          const count = pings.filter((ping) => ping.storeId === store.id).length + store.heat;
          const point = mapPointForStore(store, mapZoom);
          const isSelected = selectedStore === store.id;
          return (
            <Pressable
              key={store.id}
              style={[
                styles.heatPin,
                { left: `${point.x}%`, top: `${point.y}%`, backgroundColor: store.tone },
                isSelected && styles.heatPinSelected,
              ]}
              onPress={() => onSelectStore(store.id)}
            >
              <Text style={styles.heatPinText}>{count}</Text>
            </Pressable>
          );
        })}
        {mapZoom === 'local' && selected.metro === 'charlotte' && <View style={styles.youPin} />}
        <View style={styles.mapZoomControls}>
          <Pressable style={styles.mapZoomButton} onPress={onZoomIn}>
            <Plus size={18} color="#f3f6ff" />
          </Pressable>
          <Pressable style={styles.mapZoomButton} onPress={onZoomOut}>
            <Minus size={18} color="#f3f6ff" />
          </Pressable>
        </View>
      </Pressable>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.mapMarketRow}>
        {stores
          .filter((store, index, all) => all.findIndex((item) => item.metro === store.metro) === index)
          .map((store) => (
            <Pressable
              key={store.metro}
              style={[styles.mapMarketChip, selected.metro === store.metro && styles.mapMarketChipActive]}
              onPress={() => {
                onSelectStore(store.id);
                onSetZoom('local');
              }}
            >
              <Text style={[styles.mapMarketText, selected.metro === store.metro && styles.mapMarketTextActive]}>
                {store.metroLabel}
              </Text>
            </Pressable>
          ))}
      </ScrollView>
    </View>
  );
}

function StoreSummary({ store }) {
  const [showHours, setShowHours] = useState(false);

  useEffect(() => {
    setShowHours(false);
  }, [store.id]);

  return (
    <View style={styles.storeSummary}>
      <View style={styles.storeSummaryInfo}>
        <View>
          <Text style={styles.eyebrow}>Selected store</Text>
          <Text style={styles.cardTitle} selectable>
            {store.name} {store.neighborhood}
          </Text>
          <Text style={styles.bodyText}>{store.address}</Text>
        </View>
        <View style={styles.storeMetaRow}>
          <Text style={styles.storeMetaText}>{store.metroLabel}</Text>
          <Pressable style={styles.hoursButton} onPress={() => setShowHours((visible) => !visible)}>
            <Clock size={14} color="#b8c5ff" />
            <Text style={styles.hoursButtonText}>{showHours ? 'Hide hours' : 'Hours'}</Text>
          </Pressable>
        </View>
        {showHours && (
          <View style={styles.hoursPanel}>
            {store.hours.map((row) => (
              <View key={`${store.id}-${row.day}`} style={styles.hoursRow}>
                <Text style={styles.hoursDay}>{row.day}</Text>
                <Text style={styles.hoursTime}>{row.time}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
      <View style={styles.distanceBadge}>
        <Text style={styles.distanceValue}>{store.distance.toFixed(1)}</Text>
        <Text style={styles.badgeLabel}>mi</Text>
      </View>
    </View>
  );
}

function PingCard({ ping, user, onVote, onOpenUser, compact = false }) {
  const store = storeFor(ping.storeId);
  const confidence = confidenceFor(ping);
  const lineAlert = isLinePing(ping);
  const displayUser = user || { id: ping.userId, name: ping.user, avatar: ping.avatar, photoUri: ping.photoUri };

  return (
    <View style={styles.pingCard}>
      <View style={styles.rowBetween}>
        <Pressable style={styles.personRow} onPress={() => onOpenUser?.(displayUser.id, displayUser.name)}>
          <UserAvatar user={displayUser} size={40} />
          <View>
            <View style={styles.nameLine}>
              <Text style={styles.personName}>{displayUser.name}</Text>
              <Text style={styles.levelChip}>Level {ping.userLevel}</Text>
            </View>
            <Text style={styles.bodyText}>{timeAgo(ping.timestamp)} | {ping.distance.toFixed(1)} mi</Text>
          </View>
        </Pressable>
        <View style={styles.confidenceBadge}>
          <ShieldCheck size={18} color="#7ff1b2" />
          <Text style={styles.confidenceText}>{confidence}%</Text>
        </View>
      </View>
      <Text style={styles.pingTitle} selectable>
        {lineAlert
          ? `tagged a line forming at ${store.name} before opening at ${formatTime(ping.timestamp)}`
          : `tagged this ${store.name} back in stock at ${formatTime(ping.timestamp)}`}
      </Text>
      <Text style={styles.productLine}>{ping.tcg} | {ping.product}</Text>
      <View style={styles.pingBadgeRow}>
        {lineAlert ? (
          <>
            <PingBadge icon={Clock} label="Line forming" tone="warning" />
            <PingBadge icon={DoorOpen} label="Front door" detail="Before store opens" />
          </>
        ) : (
          <>
            <PingBadge icon={PackageCheck} label="In stock" tone="success" />
            <PingBadge label={itemLocationLabel(ping.itemLocation)} detail={itemLocationDetail(ping.itemLocation)} />
          </>
        )}
      </View>
      {!compact && <Text style={styles.noteText}>{ping.note}</Text>}
      <View style={styles.voteRow}>
        <VoteButton icon={ThumbsUp} label={`${ping.up}`} onPress={() => onVote(ping.id, 'up')} />
        <VoteButton icon={ThumbsDown} label={`${ping.down}`} onPress={() => onVote(ping.id, 'down')} />
        <View style={styles.flexSpacer} />
        <Text style={styles.verifiedText}>{ping.confirmed ? 'Location verified' : 'Needs confirmations'}</Text>
      </View>
    </View>
  );
}

function PingBadge({ icon: Icon, label, detail, tone = 'default' }) {
  return (
    <View style={[styles.pingStatusBadge, tone === 'success' && styles.pingStatusBadgeSuccess, tone === 'warning' && styles.pingStatusBadgeWarning]}>
      {Icon && <Icon size={14} color={tone === 'success' ? '#7ff1b2' : tone === 'warning' ? '#ffd37a' : '#cdd5ff'} />}
      <View style={{ flexShrink: 1 }}>
        <Text style={[styles.pingStatusText, tone === 'success' && styles.pingStatusTextSuccess, tone === 'warning' && styles.pingStatusTextWarning]}>
          {label}
        </Text>
        {detail ? <Text style={styles.pingStatusDetail}>{detail}</Text> : null}
      </View>
    </View>
  );
}

function RestockInsights({ events, selectedStore }) {
  const heat = useMemo(() => buildHeatMap(events, selectedStore), [events, selectedStore]);
  const store = storeFor(selectedStore);
  const topTimes = useMemo(() => {
    const grouped = new Map();
    events
      .filter((event) => event.storeId === selectedStore)
      .forEach((event) => grouped.set(event.hour, (grouped.get(event.hour) || 0) + event.weight));
    return [...grouped.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([hour, score]) => ({ hour, score: Math.min(96, 52 + score * 4) }));
  }, [events, selectedStore]);

  return (
    <View style={styles.panel}>
      <SectionHeading title="Restock Insights" subtitle={`${store.name} | ${store.neighborhood}`} />
      <View style={styles.heatHeader}>
        <Text style={styles.heatCorner}>Day</Text>
        {heatHours.map((hour) => (
          <Text key={hour} style={styles.heatHour}>
            {hourLabel(hour)}
          </Text>
        ))}
      </View>
      {days.map((day) => (
        <View key={day} style={styles.heatRow}>
          <Text style={styles.heatDay}>{day}</Text>
          {heatHours.map((hour) => {
            const score = heat.get(`${day}-${hour}`) || Math.max(0, 4 - Math.abs(hour - 12));
            return <View key={`${day}-${hour}`} style={[styles.heatCell, { opacity: 0.18 + score / 12 }]} />;
          })}
        </View>
      ))}
      <View style={styles.topTimesRow}>
        {topTimes.map((time, index) => (
          <View key={time.hour} style={styles.topTimePill}>
            <Text style={styles.topTimeRank}>#{index + 1}</Text>
            <Text style={styles.topTimeText}>{hourLabel(time.hour)}</Text>
            <Text style={styles.topTimeScore}>{time.score}%</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function LocalMarketPreview({ state, actions }) {
  return (
    <View style={styles.panel}>
      <SectionHeading title="Local Market Near You" subtitle="Fresh listings from collectors" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
        {state.listings.slice(0, 4).map((listing) => (
          <ListingCard
            key={listing.id}
            listing={listing}
            ratings={state.ratings}
            compact
            onOpenUser={actions.openUserProfile}
            onSave={() => {}}
          />
        ))}
      </ScrollView>
    </View>
  );
}

function PingsScreen({ state, actions }) {
  return (
    <Screen>
      <AppHeader state={state} actions={actions} />
      <ScreenHeading icon={Bell} title="Live Pings" action="Ping Store" onAction={actions.openPing} />
      <View style={styles.chipRow}>
        {['All', 'Line forming', 'Pokemon', 'One Piece', 'Lorcana'].map((chip) => (
          <View key={chip} style={[styles.filterChip, chip === 'All' && styles.filterChipActive]}>
            <Text style={[styles.filterText, chip === 'All' && styles.filterTextActive]}>{chip}</Text>
          </View>
        ))}
      </View>
      {state.pings.map((ping) => (
        <PingCard
          key={ping.id}
          ping={ping}
          user={profileForUser(state, ping.userId, ping.user)}
          onVote={actions.votePing}
          onOpenUser={actions.openUserProfile}
          compact
        />
      ))}
    </Screen>
  );
}

function MarketScreen({ state, actions }) {
  const [rangeMiles, setRangeMiles] = useState(20);
  const visibleListings = state.listings.filter((listing) => (listing.distance ?? 0) <= rangeMiles);

  return (
    <Screen>
      <AppHeader state={state} actions={actions} />
      <ScreenHeading icon={ShoppingBag} title="Local Market" action="List Item" onAction={actions.openListing} />
      <PrimaryButton label="List Item" onPress={actions.openListing} icon={Plus} />
      <View style={styles.searchBox}>
        <Search size={18} color="#697186" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search cards, sealed boxes, trades"
          placeholderTextColor="#697186"
        />
      </View>
      <View style={styles.marketRangePanel}>
        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.eyebrow}>Mileage range</Text>
            <Text style={styles.bodyText}>Showing listings within {rangeMiles} miles</Text>
          </View>
          <Text style={styles.rangeCountText}>{visibleListings.length}/{state.listings.length}</Text>
        </View>
        <ChipSelect
          options={marketRangeOptions.map((miles) => ({ label: `${miles} mi`, value: miles }))}
          value={rangeMiles}
          onChange={setRangeMiles}
        />
      </View>
      {visibleListings.length ? visibleListings.map((listing) => {
        const sellerId = sellerIdForListing(listing);
        const ownListing = sellerId === state.profile.id;
        const transaction = completedTransactionForListing(state.completedTransactions, listing, state.profile);
        const existingRating = transaction ? ratingForTransaction(state.ratings, transaction.id) : null;
        return (
          <ListingCard
            key={listing.id}
            listing={listing}
            ratings={state.ratings}
            onOpenUser={actions.openUserProfile}
            onSave={() => {}}
            footer={
              ownListing ? (
                <Pressable style={styles.outlineButton} onPress={() => actions.markSold(listing.id)}>
                  <Text style={styles.outlineButtonText}>{listing.status === 'sold' ? 'Sold' : 'Mark Sold'}</Text>
                </Pressable>
              ) : !transaction ? (
                <Pressable
                  style={styles.outlineButton}
                  onPress={() => actions.completeTransaction(listing)}
                >
                  <Text style={styles.outlineButtonText}>Complete Deal</Text>
                </Pressable>
              ) : existingRating ? (
                <View style={styles.completedPill}>
                  <CheckCircle2 size={15} color="#7ff1b2" />
                  <Text style={styles.completedPillText}>Rated</Text>
                </View>
              ) : (
                <Pressable
                  style={styles.outlineButton}
                  onPress={() =>
                    actions.openRating({
                      ratedUserId: sellerId,
                      ratedUserName: listing.seller,
                      item: listing.title,
                      transactionId: transaction.id,
                    })
                  }
                >
                  <Text style={styles.outlineButtonText}>Rate Seller</Text>
                </Pressable>
              )
            }
          />
        );
      }) : (
        <View style={styles.emptyMarketPanel}>
          <ShoppingBag size={22} color="#8f99ad" />
          <Text style={styles.cardTitle}>No listings in range</Text>
          <Text style={styles.bodyText}>Increase your mileage range to see more Local Market listings.</Text>
        </View>
      )}
    </Screen>
  );
}

function FriendsScreen({ state, actions }) {
  return (
    <Screen>
      <AppHeader state={state} actions={actions} />
      <ScreenHeading icon={UsersRound} title="Friends" action="Add" onAction={actions.addFriend} />
      {state.friends.map((friend) => (
        <Pressable key={friend.id} style={styles.friendCard} onPress={() => actions.openUserProfile(friend.id, friend.name)}>
          <View style={styles.personRow}>
            <UserAvatar user={friend} size={40} />
            <View style={styles.friendInfo}>
              <View style={styles.nameLine}>
                <Text style={styles.personName}>{friend.name}</Text>
                <Text style={styles.levelChip}>Level {friend.level}</Text>
              </View>
              <Text style={styles.bodyText}>{friend.status} | {friend.lastSeen}</Text>
              <Text style={styles.bodyText}>{friend.favoriteTcg} | {friend.location}</Text>
              <RatingBadge summary={ratingSummary(state.ratings, friend.id)} />
            </View>
          </View>
          <View style={friend.trusted ? styles.trustedPill : styles.watchPill}>
            <Text style={styles.pillText}>{friend.trusted ? 'Trusted' : 'Watching'}</Text>
          </View>
        </Pressable>
      ))}
      <Pressable style={styles.friendInvite} onPress={actions.addFriend}>
        <UserPlus size={20} color="#aebcff" />
        <Text style={styles.friendInviteText}>Add another local collector</Text>
      </Pressable>
    </Screen>
  );
}

function ProfileScreen({ state, actions }) {
  const [tab, setTab] = useState('overview');
  const viewedProfile = profileForUser(state, state.selectedProfileId, state.selectedProfileName);
  const isOwnProfile = viewedProfile.isCurrentUser;
  const alreadyFriends = !isOwnProfile && isFriendWithUser(state, viewedProfile);
  const profileRating = ratingSummary(state.ratings, viewedProfile.id);
  const reviewHistory = state.ratings
    .filter((rating) => rating.ratedUserId === viewedProfile.id)
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const breakdown = [5, 4, 3, 2, 1].map((score) => {
    const count = reviewHistory.filter((rating) => rating.score === score).length;
    return {
      score,
      count,
      percent: reviewHistory.length ? Math.round((count / reviewHistory.length) * 100) : 0,
    };
  });

  return (
    <Screen>
      <AppHeader state={state} actions={actions} />
      <ScreenHeading
        icon={CircleUserRound}
        title={isOwnProfile ? 'Profile' : viewedProfile.name}
        action={isOwnProfile ? 'Save' : alreadyFriends ? 'Friends' : 'Add Friend'}
        onAction={() => {
          if (isOwnProfile) actions.setProfile({ ...state.profile });
          else actions.addFriendFromProfile(viewedProfile);
        }}
        actionDisabled={!isOwnProfile && alreadyFriends}
      />
      <View style={styles.profileCard}>
        <View style={styles.profileTop}>
          <Pressable
            style={styles.avatarHeroWrap}
            onPress={isOwnProfile ? actions.pickProfilePhoto : undefined}
            disabled={!isOwnProfile}
          >
            <UserAvatar user={viewedProfile} size={64} />
            {isOwnProfile && (
              <View style={styles.avatarEditBadge}>
                <Camera size={14} color="#f3f6ff" />
              </View>
            )}
          </Pressable>
          <View style={{ flex: 1 }}>
            <View style={styles.nameLine}>
              <Text style={styles.profileName} selectable>
                {viewedProfile.name}
              </Text>
              <LevelBadge level={viewedProfile.level} />
            </View>
            <Text style={styles.bodyText}>{viewedProfile.handle}</Text>
            <View style={styles.trustTrack}>
              <View style={[styles.trustFill, { width: `${viewedProfile.trustScore}%` }]} />
            </View>
          </View>
        </View>
        {!isOwnProfile && (
          <Pressable
            style={[styles.profileFriendButton, alreadyFriends && styles.profileFriendButtonDisabled]}
            onPress={() => actions.addFriendFromProfile(viewedProfile)}
            disabled={alreadyFriends}
          >
            {alreadyFriends ? <UserCheck size={18} color="#7ff1b2" /> : <UserPlus size={18} color="#f3f6ff" />}
            <Text style={[styles.profileFriendButtonText, alreadyFriends && styles.profileFriendButtonTextDisabled]}>
              {alreadyFriends ? 'Friends' : 'Add Friend'}
            </Text>
          </Pressable>
        )}
        <View style={styles.levelPanel}>
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.eyebrow}>Level Progress</Text>
              <Text style={styles.levelRank}>Level {viewedProfile.level}</Text>
            </View>
            <Text style={styles.xpText}>
              {isOwnProfile ? `${state.levelProgress.xpToNext} XP to Level ${state.levelProgress.nextLevel}` : `${viewedProfile.status} | ${viewedProfile.lastSeen}`}
            </Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${isOwnProfile ? state.levelProgress.progressPercent : Math.min(96, viewedProfile.level * 12)}%` }]} />
          </View>
          {isOwnProfile ? (
            <View style={styles.xpGrid}>
              {state.levelProgress.sources.map((source) => (
                <View key={source.id} style={styles.xpCell}>
                  <Text style={styles.xpCellValue}>{source.count}</Text>
                  <Text style={styles.xpCellLabel}>{source.label}</Text>
                  <Text style={styles.xpCellBonus}>+{source.xp} XP</Text>
                </View>
              ))}
            </View>
          ) : (
            <ProfileStats user={viewedProfile} />
          )}
        </View>
        <View style={styles.profileTabs}>
          {['overview', 'reviews'].map((item) => (
            <Pressable
              key={item}
              style={[styles.profileTab, tab === item && styles.profileTabActive]}
              onPress={() => setTab(item)}
            >
              <Text style={[styles.profileTabText, tab === item && styles.profileTabTextActive]}>
                {item === 'overview' ? 'Overview' : 'Review History'}
              </Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.ratingSummary}>
          <View>
            <Text style={styles.eyebrow}>Transaction Rating</Text>
            <Text style={styles.ratingValue}>{profileRating.count ? profileRating.average.toFixed(1) : 'New'}</Text>
            <Text style={styles.bodyText}>{profileRating.count} completed ratings</Text>
          </View>
          <RatingStars value={profileRating.average || 0} />
        </View>
        {tab === 'overview' ? (
          <ProfileOverview
            profile={isOwnProfile ? state.profile : viewedProfile}
            setProfile={actions.setProfile}
            onPickPhoto={actions.pickProfilePhoto}
            editable={isOwnProfile}
          />
        ) : (
          <ReviewHistory reviews={reviewHistory} breakdown={breakdown} onOpenUser={actions.openUserProfile} />
        )}
      </View>
    </Screen>
  );
}

function ProfileStats({ user }) {
  return (
    <View style={styles.xpGrid}>
      <View style={styles.xpCell}>
        <Text style={styles.xpCellValue}>Lv {user.level}</Text>
        <Text style={styles.xpCellLabel}>Collector level</Text>
      </View>
      <View style={styles.xpCell}>
        <Text style={styles.xpCellValue}>{user.trustScore}%</Text>
        <Text style={styles.xpCellLabel}>Trust score</Text>
      </View>
      <View style={styles.xpCell}>
        <Text style={styles.xpCellValue}>{user.favoriteTcg}</Text>
        <Text style={styles.xpCellLabel}>Favorite TCG</Text>
      </View>
    </View>
  );
}

function ProfileOverview({ profile, setProfile, onPickPhoto, editable }) {
  if (!editable) {
    return (
      <View style={styles.profileDetails}>
        <Text style={styles.detailText}>Favorite TCG: {profile.favoriteTcg || 'Not listed'}</Text>
        <Text style={styles.detailText}>Location: {profile.location || 'Not listed'}</Text>
        <Text style={styles.detailText}>Collector app: {profile.collectorUrl || 'Not linked'}</Text>
      </View>
    );
  }

  return (
    <View style={styles.formStack}>
      <Pressable style={styles.photoButton} onPress={onPickPhoto}>
        <ImagePlus size={18} color="#b8c5ff" />
        <Text style={styles.photoButtonText}>{profile.photoUri ? 'Change Profile Picture' : 'Add Profile Picture'}</Text>
      </Pressable>
      <EditableField label="Name" value={profile.name} onChangeText={(value) => setProfile({ ...profile, name: value })} />
      <EditableField label="Favorite TCG" value={profile.favoriteTcg} onChangeText={(value) => setProfile({ ...profile, favoriteTcg: value })} />
      <EditableField label="Location" value={profile.location} onChangeText={(value) => setProfile({ ...profile, location: value })} />
      <EditableField label="Collector app URL" value={profile.collectorUrl} onChangeText={(value) => setProfile({ ...profile, collectorUrl: value })} />
    </View>
  );
}

function ReviewHistory({ reviews, breakdown, onOpenUser }) {
  return (
    <View style={styles.reviewPanel}>
      <View style={styles.reviewHeader}>
        <Text style={styles.eyebrow}>Public History</Text>
        <Text style={styles.cardTitle}>{reviews.length} reviews</Text>
        <Text style={styles.bodyText}>Collectors can view transaction feedback before buying or trading.</Text>
      </View>
      <View style={styles.breakdownStack}>
        {breakdown.map((row) => (
          <View key={row.score} style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>{row.score} star</Text>
            <View style={styles.breakdownTrack}>
              <View style={[styles.breakdownFill, { width: `${row.percent}%` }]} />
            </View>
            <Text style={styles.breakdownCount}>{row.count}</Text>
          </View>
        ))}
      </View>
      {reviews.map((review) => (
        <View key={review.id} style={styles.reviewCard}>
          <View style={styles.rowBetween}>
            <View>
              <RatingStars value={review.score} small />
              <Pressable onPress={() => onOpenUser?.(review.reviewerId, review.reviewer)}>
                <Text style={styles.personName}>{review.reviewer}</Text>
              </Pressable>
            </View>
            <Text style={styles.bodyText}>{formatReviewDate(review.createdAt)}</Text>
          </View>
          <Text style={styles.noteText}>{review.note}</Text>
          <Text style={styles.productLine}>{review.item} | {review.score}/5</Text>
        </View>
      ))}
    </View>
  );
}

function ListingCard({ listing, ratings, compact = false, onSave, onOpenUser, footer }) {
  const sellerRating = ratingSummary(ratings, sellerIdForListing(listing));
  const images = listing.images || [];
  const intents = listingIntents(listing);

  return (
    <View style={[styles.listingCard, compact && styles.listingCardCompact]}>
      {images.length > 0 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listingImageRow}>
          {images.map((image, index) => (
            <Image
              key={`${image.uri}-${index}`}
              source={{ uri: image.uri }}
              style={[styles.listingImage, compact && styles.listingImageCompact]}
            />
          ))}
        </ScrollView>
      ) : (
        <View style={[styles.listingArt, { backgroundColor: listing.color }]}>
          <Text style={styles.listingArtText}>{listing.tcg}</Text>
        </View>
      )}
      <View style={styles.listingBody}>
        <View style={styles.rowBetween}>
          <Text style={styles.priceText}>{listingPrimaryValue(listing)}</Text>
          <View style={styles.intentPillRow}>
            {intents.map((intent) => (
              <View key={intent} style={styles.typePill}>
                <Text style={styles.typePillText}>{intent === 'sale' ? 'Sale' : 'Trade'}</Text>
              </View>
            ))}
          </View>
        </View>
        <Text style={styles.listingTitle} selectable>
          {listing.title}
        </Text>
        <View style={styles.metaRow}>
          <Pressable onPress={() => onOpenUser?.(sellerIdForListing(listing), listing.seller)}>
            <Text style={styles.personName}>{listing.seller}</Text>
          </Pressable>
          <Text style={styles.bodyText}>| {listing.location}</Text>
          <Text style={styles.distanceChip}>{(listing.distance ?? 0).toFixed(1)} mi</Text>
        </View>
        {!compact && (
          <View style={styles.listingDetails}>
            <Text style={styles.detailText}>Intent: {listingIntentLabel(listing)}</Text>
            <Text style={styles.detailText}>Condition: {listing.condition || 'Not listed'}</Text>
            {intents.includes('sale') && <Text style={styles.detailText}>Asking price: {listing.price || 'Make offer'}</Text>}
            {intents.includes('trade') && <Text style={styles.detailText}>Looking for: {listing.tradeValue || 'Open to offers'}</Text>}
            <Text style={styles.noteText}>{listing.description}</Text>
          </View>
        )}
        <RatingBadge summary={sellerRating} />
        <View style={styles.listingActions}>
          <Pressable style={styles.iconButton} onPress={onSave}>
            <Heart size={17} color={listing.saved ? '#ff6f75' : '#aeb4c8'} fill={listing.saved ? '#ff6f75' : 'transparent'} />
          </Pressable>
          {footer}
        </View>
      </View>
    </View>
  );
}

function defaultPingForm(storeId) {
  return {
    storeId,
    pingType: 'restock',
    tcg: 'Pokemon',
    product: 'Booster Packs',
    itemLocation: 'shelf',
    note: '',
    coords: null,
  };
}

function PingModal({ visible, pings, selectedStore, onClose, onCreate }) {
  const [step, setStep] = useState('map');
  const [candidateStore, setCandidateStore] = useState(selectedStore);
  const [pickerZoom, setPickerZoom] = useState('local');
  const [form, setForm] = useState(() => defaultPingForm(selectedStore));
  const [locationStatus, setLocationStatus] = useState('Tap to verify phone location');
  const selectedLocation = storeFor(candidateStore);

  useEffect(() => {
    if (visible) {
      setStep('map');
      setCandidateStore(selectedStore);
      setPickerZoom('local');
      setForm(defaultPingForm(selectedStore));
      setLocationStatus('Tap to verify phone location');
    }
  }, [visible, selectedStore]);

  function chooseStore(storeId) {
    setCandidateStore(storeId);
    setForm((current) => ({ ...current, storeId }));
  }

  function continueToDetails() {
    setForm((current) => ({ ...current, storeId: candidateStore }));
    setStep('details');
  }

  async function tagLocation() {
    setLocationStatus('Checking location...');
    const permission = await Location.requestForegroundPermissionsAsync();
    if (permission.status !== 'granted') {
      setLocationStatus('Location permission was not granted');
      return;
    }
    const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    const coords = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
    };
    setForm((current) => ({ ...current, coords }));
    setLocationStatus(`Verified ${coords.latitude.toFixed(3)}, ${coords.longitude.toFixed(3)}`);
  }

  return (
    <Sheet visible={visible} title={step === 'map' ? 'Select Store' : 'Ping Store'} onClose={onClose}>
      {step === 'map' ? (
        <>
          <View style={styles.pingPickerHeader}>
            <Text style={styles.eyebrow}>Retail location</Text>
            <Text style={styles.cardTitle}>Choose the store you are pinging</Text>
            <Text style={styles.bodyText}>Tap a store pin on the map, zoom out to browse other areas, then continue.</Text>
          </View>
          <MapSurface
            pings={pings}
            selectedStore={candidateStore}
            mapZoom={pickerZoom}
            onSelectStore={chooseStore}
            onZoomIn={() => setPickerZoom((current) => nextMapZoom(current, -1))}
            onZoomOut={() => setPickerZoom((current) => nextMapZoom(current, 1))}
            onSetZoom={setPickerZoom}
          />
          <View style={styles.selectedPingStoreCard}>
            <MapPin size={18} color="#b8c5ff" />
            <View style={{ flex: 1 }}>
              <Text style={styles.inputLabel}>Selected store</Text>
              <Text style={styles.cardTitle}>{selectedLocation.name} {selectedLocation.neighborhood}</Text>
              <Text style={styles.bodyText}>{selectedLocation.address}</Text>
            </View>
          </View>
          <PrimaryButton label="Continue" onPress={continueToDetails} icon={Navigation} />
        </>
      ) : (
        <>
          <View style={styles.selectedPingStoreCard}>
            <MapPin size={18} color="#b8c5ff" />
            <View style={{ flex: 1 }}>
              <Text style={styles.inputLabel}>Retail location</Text>
              <Text style={styles.cardTitle}>{selectedLocation.name} {selectedLocation.neighborhood}</Text>
              <Text style={styles.bodyText}>{selectedLocation.address}</Text>
            </View>
            <Pressable style={styles.changeStoreButton} onPress={() => setStep('map')}>
              <Text style={styles.changeStoreText}>Change</Text>
            </Pressable>
          </View>
      <Text style={styles.inputLabel}>What are you tagging?</Text>
      <ChipSelect
        options={[
          { label: 'Restock spotted', value: 'restock' },
          { label: 'Line forming', value: 'line' },
        ]}
        value={form.pingType}
        onChange={(value) =>
          setForm({
            ...form,
            pingType: value,
            product: value === 'line' ? 'Possible TCG restock' : form.product,
            itemLocation: value === 'line' ? 'front_door' : form.itemLocation === 'front_door' ? 'shelf' : form.itemLocation,
          })
        }
      />
      <Text style={styles.inputLabel}>TCG</Text>
      <ChipSelect
        options={tcgOptions.map((tcg) => ({ label: tcg, value: tcg }))}
        value={form.tcg}
        onChange={(value) => setForm({ ...form, tcg: value })}
      />
      <Field
        value={form.product}
        onChangeText={(product) => setForm({ ...form, product })}
        placeholder={form.pingType === 'line' ? 'Expected product or TCG' : 'Product'}
      />
      {form.pingType === 'restock' && (
        <>
          <Text style={styles.inputLabel}>Where is the item?</Text>
          <ChipSelect
            options={[
              { label: 'On shelf', value: 'shelf' },
              { label: 'Behind counter', value: 'behind_counter' },
            ]}
            value={form.itemLocation}
            onChange={(value) => setForm({ ...form, itemLocation: value })}
          />
        </>
      )}
      {form.pingType === 'line' && (
        <View style={styles.lineAlertInfo}>
          <DoorOpen size={17} color="#ffd37a" />
          <Text style={styles.lineAlertInfoText}>This tags a line forming at the front door before the store opens.</Text>
        </View>
      )}
      <Field
        value={form.note}
        onChangeText={(note) => setForm({ ...form, note })}
        placeholder={form.pingType === 'line' ? 'How many people are in line?' : 'Shelf or counter note'}
        multiline
      />
      <Pressable style={styles.locationButton} onPress={tagLocation}>
        <LocateFixed size={18} color="#aebcff" />
        <Text style={styles.locationButtonText}>{locationStatus}</Text>
      </Pressable>
      <PrimaryButton label="Submit Ping" onPress={() => onCreate(form)} icon={Navigation} />
        </>
      )}
    </Sheet>
  );
}

function ListingModal({ visible, profile, onClose, onCreate }) {
  const [form, setForm] = useState({
    title: 'Booster Bundle',
    tcg: profile.favoriteTcg,
    price: '$45',
    tradeValue: '',
    condition: 'Near Mint',
    description: '',
    intents: ['sale'],
    images: [],
  });

  function toggleIntent(intent) {
    setForm((current) => {
      const hasIntent = current.intents.includes(intent);
      const nextIntents = hasIntent
        ? current.intents.filter((item) => item !== intent)
        : [...current.intents, intent];
      return { ...current, intents: nextIntents.length ? nextIntents : [intent] };
    });
  }

  async function addImages() {
    const remaining = MAX_LISTING_IMAGES - form.images.length;
    if (remaining <= 0) return;

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.status !== 'granted') return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: remaining,
      quality: 0.8,
    });
    if (result.canceled) return;

    const picked = result.assets
      .slice(0, remaining)
      .map((asset) => ({ id: `${asset.uri}-${Date.now()}`, uri: asset.uri }));
    setForm((current) => ({ ...current, images: [...current.images, ...picked].slice(0, MAX_LISTING_IMAGES) }));
  }

  function removeImage(id) {
    setForm((current) => ({ ...current, images: current.images.filter((image) => image.id !== id) }));
  }

  return (
    <Sheet visible={visible} title="New Listing" onClose={onClose}>
      <Field value={form.title} onChangeText={(title) => setForm({ ...form, title })} placeholder="Item" />
      <Text style={styles.inputLabel}>Listing intent</Text>
      <View style={styles.intentToggleRow}>
        {[
          { id: 'sale', label: 'For Sale' },
          { id: 'trade', label: 'For Trade' },
        ].map((intent) => {
          const active = form.intents.includes(intent.id);
          return (
            <Pressable
              key={intent.id}
              style={[styles.intentToggle, active && styles.intentToggleActive]}
              onPress={() => toggleIntent(intent.id)}
            >
              <Text style={[styles.intentToggleText, active && styles.intentToggleTextActive]}>{intent.label}</Text>
            </Pressable>
          );
        })}
      </View>
      {form.intents.includes('sale') && (
        <Field value={form.price} onChangeText={(price) => setForm({ ...form, price })} placeholder="Asking price" />
      )}
      {form.intents.includes('trade') && (
        <Field
          value={form.tradeValue}
          onChangeText={(tradeValue) => setForm({ ...form, tradeValue })}
          placeholder="What do you want in trade?"
        />
      )}
      <Text style={styles.inputLabel}>TCG</Text>
      <ChipSelect
        options={tcgOptions.map((tcg) => ({ label: tcg, value: tcg }))}
        value={form.tcg}
        onChange={(tcg) => setForm({ ...form, tcg })}
      />
      <Field value={form.condition} onChangeText={(condition) => setForm({ ...form, condition })} placeholder="Condition" />
      <Field
        value={form.description}
        onChangeText={(description) => setForm({ ...form, description })}
        placeholder="Item details"
        multiline
      />
      <View style={styles.imagePickerHeader}>
        <View>
          <Text style={styles.inputLabel}>Item images</Text>
          <Text style={styles.bodyText}>{form.images.length}/{MAX_LISTING_IMAGES} selected</Text>
        </View>
        <Pressable
          style={[styles.addImageButton, form.images.length >= MAX_LISTING_IMAGES && styles.addImageButtonDisabled]}
          onPress={addImages}
        >
          <ImagePlus size={17} color="#cdd5ff" />
          <Text style={styles.addImageText}>Add</Text>
        </Pressable>
      </View>
      {form.images.length > 0 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.selectedImageRow}>
          {form.images.map((image) => (
            <View key={image.id} style={styles.selectedImageWrap}>
              <Image source={{ uri: image.uri }} style={styles.selectedImage} />
              <Pressable style={styles.removeImageButton} onPress={() => removeImage(image.id)}>
                <X size={14} color="#f3f6ff" />
              </Pressable>
            </View>
          ))}
        </ScrollView>
      )}
      <PrimaryButton label="Publish Listing" onPress={() => onCreate(form)} icon={ShoppingBag} />
    </Sheet>
  );
}

function RatingModal({ visible, target, onClose, onSubmit }) {
  const [score, setScore] = useState(0);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (visible) {
      setScore(0);
      setNote('');
    }
  }, [visible, target?.transactionId]);

  if (!target) return null;

  return (
    <Sheet visible={visible} title="Rate Transaction" onClose={onClose}>
      <View style={styles.ratingTarget}>
        <Text style={styles.eyebrow}>Rating for</Text>
        <Text style={styles.cardTitle}>{target.ratedUserName}</Text>
        <Text style={styles.bodyText}>{target.item}</Text>
      </View>
      <View style={styles.ratingPicker}>
        <RatingStars value={score} onChange={setScore} large />
      </View>
      <Field value={note} onChangeText={setNote} placeholder="How did the sale or trade go?" multiline />
      <PrimaryButton
        label={score ? 'Submit Rating' : 'Select a Rating'}
        onPress={() => onSubmit({ ...target, score, note })}
        icon={Star}
        disabled={!score}
      />
    </Sheet>
  );
}

function Sheet({ visible, title, children, onClose }) {
  const insets = useSafeAreaInsets();
  return (
    <NativeModal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView style={styles.sheetOverlay} behavior="padding">
        <View style={[styles.sheetPanel, { paddingBottom: insets.bottom + 18 }]}>
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>{title}</Text>
            <Pressable style={styles.iconButton} onPress={onClose}>
              <X size={20} color="#f3f6ff" />
            </Pressable>
          </View>
          <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.sheetBody}>
            {children}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </NativeModal>
  );
}

function BottomNav({ view, setView, openPing, insets }) {
  const tabs = [
    { id: 'map', label: 'Map', Icon: MapPin },
    { id: 'pings', label: 'Pings', Icon: Bell },
    { id: 'market', label: 'Market', Icon: Store },
    { id: 'friends', label: 'Friends', Icon: UsersRound },
  ];

  return (
    <View style={[styles.bottomNav, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      <View style={styles.navSide}>
        {tabs.slice(0, 2).map((item) => (
          <NavItem key={item.id} item={item} active={view === item.id} onPress={() => setView(item.id)} />
        ))}
      </View>
      <Pressable style={styles.pingFab} onPress={openPing}>
        <Plus size={26} color="#061018" />
        <Text style={styles.pingFabText}>Ping</Text>
      </Pressable>
      <View style={styles.navSide}>
        {tabs.slice(2).map((item) => (
          <NavItem key={item.id} item={item} active={view === item.id} onPress={() => setView(item.id)} />
        ))}
      </View>
    </View>
  );
}

function NavItem({ item, active, onPress }) {
  const Icon = item.Icon;
  return (
    <Pressable style={styles.navItem} onPress={onPress}>
      <Icon size={20} color={active ? '#b8c5ff' : '#697186'} strokeWidth={active ? 2.8 : 2.2} />
      <Text style={[styles.navText, active && styles.navTextActive]}>{item.label}</Text>
    </Pressable>
  );
}

function ScreenHeading({ icon: Icon, title, action, onAction, actionDisabled = false }) {
  return (
    <View style={styles.screenHeading}>
      <View style={styles.headingLeft}>
        <Icon size={22} color="#b8c5ff" />
        <Text style={styles.screenTitle} selectable>
          {title}
        </Text>
      </View>
      <Pressable style={[styles.headingAction, actionDisabled && styles.headingActionDisabled]} onPress={onAction} disabled={actionDisabled}>
        <Text style={styles.headingActionText}>{action}</Text>
      </Pressable>
    </View>
  );
}

function SectionHeading({ title, subtitle }) {
  return (
    <View style={styles.sectionHeading}>
      <View>
        <Text style={styles.cardTitle} selectable>
          {title}
        </Text>
        <Text style={styles.bodyText}>{subtitle}</Text>
      </View>
    </View>
  );
}

function RatingStars({ value, onChange, small = false, large = false }) {
  const rounded = Math.round(value);
  const starSize = small ? 14 : large ? 34 : 19;
  return (
    <View style={[styles.starsRow, large && styles.starsRowLarge]}>
      {[1, 2, 3, 4, 5].map((score) => {
        const active = score <= rounded;
        const star = <Star size={starSize} color={active ? '#ffdd74' : '#5a647b'} fill={active ? '#ffdd74' : 'transparent'} />;
        if (onChange) {
          return (
            <Pressable
              key={score}
              style={[styles.starButton, large && styles.starButtonLarge]}
              onPress={() => onChange(score)}
              hitSlop={large ? 12 : 8}
            >
              {star}
            </Pressable>
          );
        }
        return <View key={score}>{star}</View>;
      })}
    </View>
  );
}

function RatingBadge({ summary }) {
  return (
    <View style={styles.ratingBadge}>
      <RatingStars value={summary.average || 0} small />
      <Text style={styles.ratingBadgeText}>
        {summary.count ? `${summary.average.toFixed(1)} (${summary.count})` : 'New seller'}
      </Text>
    </View>
  );
}

function LevelBadge({ level }) {
  return (
    <View style={styles.levelBadge}>
      <Award size={14} color="#fff4b8" />
      <Text style={styles.levelBadgeText}>Level {level}</Text>
    </View>
  );
}

function VoteButton({ icon: Icon, label, onPress }) {
  return (
    <Pressable style={styles.voteButton} onPress={onPress}>
      <Icon size={17} color="#cdd5ff" />
      <Text style={styles.voteText}>{label}</Text>
    </Pressable>
  );
}

function PrimaryButton({ label, onPress, icon: Icon, disabled = false }) {
  return (
    <Pressable style={[styles.primaryButton, disabled && styles.primaryButtonDisabled]} onPress={onPress} disabled={disabled}>
      <Text style={[styles.primaryButtonText, disabled && styles.primaryButtonTextDisabled]}>{label}</Text>
      {Icon && <Icon size={18} color={disabled ? '#78829f' : '#c8d1ff'} />}
    </Pressable>
  );
}

function Field(props) {
  return (
    <TextInput
      {...props}
      style={[styles.field, props.multiline && styles.fieldMultiline]}
      placeholderTextColor="#697186"
      selectionColor="#aebcff"
    />
  );
}

function EditableField({ label, value, onChangeText }) {
  return (
    <View style={styles.editField}>
      <Text style={styles.inputLabel}>{label}</Text>
      <Field value={value} onChangeText={onChangeText} />
    </View>
  );
}

function ChipSelect({ options, value, onChange }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
      {options.map((option) => {
        const active = value === option.value;
        return (
          <Pressable
            key={option.value}
            style={[styles.filterChip, active && styles.filterChipActive]}
            onPress={() => onChange(option.value)}
          >
            <Text style={[styles.filterText, active && styles.filterTextActive]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppShell />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#071017',
  },
  authShell: {
    flex: 1,
    backgroundColor: '#071017',
  },
  authContent: {
    flexGrow: 1,
    paddingHorizontal: 18,
    gap: 26,
  },
  authBrand: {
    alignItems: 'center',
    gap: 8,
  },
  authLogo: {
    width: 88,
    height: 88,
  },
  authTitle: {
    color: '#aebcff',
    fontSize: 48,
    fontWeight: '600',
    letterSpacing: 0,
  },
  brandTitleWordmark: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  brandTitleWordmarkLarge: {
    height: 56,
  },
  brandTitleWordmarkHeader: {
    height: 34,
  },
  brandTitleText: {
    color: '#f3f6ff',
    fontWeight: '800',
    letterSpacing: 0,
    includeFontPadding: false,
  },
  brandTitleLarge: {
    fontSize: 48,
    lineHeight: 56,
  },
  brandTitleHeader: {
    fontSize: 28,
    lineHeight: 34,
  },
  brandTitleIWrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  brandTitleIWrapLarge: {
    width: 14,
    height: 56,
  },
  brandTitleIWrapHeader: {
    width: 8,
    height: 34,
  },
  brandTitleIText: {
    textAlign: 'center',
  },
  brandTitleIDot: {
    position: 'absolute',
    left: '50%',
    backgroundColor: logoCenterRed,
    borderRadius: 999,
    zIndex: 2,
  },
  brandTitleDotLarge: {
    width: 9,
    height: 9,
    top: 8,
    transform: [{ translateX: -4.5 }],
  },
  brandTitleDotHeader: {
    width: 5.5,
    height: 5.5,
    top: 4.5,
    transform: [{ translateX: -2.75 }],
  },
  authSubtitle: {
    color: '#e5e9ff',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
  },
  authPanel: {
    backgroundColor: '#151a1d',
    borderColor: '#263e8e',
    borderWidth: 1,
    borderRadius: 8,
    padding: 24,
    gap: 16,
  },
  segment: {
    flexDirection: 'row',
    backgroundColor: '#101518',
    borderRadius: 8,
    padding: 3,
  },
  segmentButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 7,
  },
  segmentButtonActive: {
    backgroundColor: '#222b46',
  },
  segmentText: {
    color: '#7f89a3',
    fontWeight: '700',
  },
  segmentTextActive: {
    color: '#b8c5ff',
  },
  authRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  nameFieldRow: {
    flexDirection: 'row',
    gap: 10,
  },
  nameFieldRowField: {
    flex: 1,
  },
  rememberControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    flexShrink: 1,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderColor: '#4d556b',
    borderWidth: 1,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: '#263e8e',
    borderColor: '#8b98ff',
  },
  mutedText: {
    color: '#c3c8d6',
    fontSize: 13,
  },
  forgotButton: {
    marginLeft: 'auto',
    paddingVertical: 8,
    paddingLeft: 8,
  },
  authLinkText: {
    color: '#cdd5ff',
    fontSize: 13,
    fontWeight: '800',
  },
  authMessage: {
    color: '#ffb4b8',
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 18,
  },
  passwordHintWarning: {
    color: '#ffb4b8',
    fontSize: 12,
    fontWeight: '800',
    lineHeight: 17,
  },
  dividerLabel: {
    color: '#c3c8d6',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.6,
    textAlign: 'center',
  },
  providerRow: {
    flexDirection: 'row',
    gap: 12,
  },
  providerButton: {
    flex: 1,
    minHeight: 42,
    borderRadius: 7,
    backgroundColor: '#24292d',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  providerText: {
    color: '#f3f6ff',
    fontWeight: '700',
  },
  screen: {
    flex: 1,
    backgroundColor: '#071017',
  },
  screenContent: {
    paddingHorizontal: 16,
    gap: 14,
  },
  header: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    zIndex: 4,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  headerLogo: {
    width: 36,
    height: 36,
  },
  headerTitle: {
    color: '#b8c5ff',
    fontSize: 25,
    fontWeight: '600',
    letterSpacing: 0,
  },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 8,
    backgroundColor: '#111920',
    borderColor: '#223044',
    borderWidth: 1,
    borderRadius: 999,
  },
  locationText: {
    maxWidth: 92,
    color: '#cdd5ff',
    fontSize: 12,
    fontWeight: '700',
  },
  avatarMenuButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    padding: 3,
    borderRadius: 999,
    backgroundColor: '#111920',
    borderColor: '#223044',
    borderWidth: 1,
  },
  userAvatar: {
    backgroundColor: '#263e8e',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarText: {
    color: '#f3f6ff',
    fontSize: 12,
    fontWeight: '800',
  },
  profileMenu: {
    position: 'absolute',
    top: 48,
    right: 0,
    width: 226,
    backgroundColor: '#151a1d',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    padding: 6,
    gap: 4,
    zIndex: 8,
    elevation: 8,
  },
  profileMenuItem: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 7,
    paddingHorizontal: 10,
  },
  profileMenuText: {
    color: '#f3f6ff',
    fontSize: 14,
    fontWeight: '900',
  },
  profileMenuSubtext: {
    color: '#8f99ad',
    fontSize: 11,
    fontWeight: '700',
  },
  mapCard: {
    backgroundColor: '#10161c',
    borderRadius: 8,
    borderColor: '#213046',
    borderWidth: 1,
    overflow: 'hidden',
  },
  mapTopBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    gap: 8,
  },
  mapTool: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#182130',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
  },
  mapZoomPill: {
    flex: 1,
    minHeight: 38,
    backgroundColor: '#111920',
    borderColor: '#223044',
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  mapZoomText: {
    color: '#f3f6ff',
    fontSize: 13,
    fontWeight: '900',
  },
  mapContextText: {
    color: '#8f99ad',
    fontSize: 10,
    fontWeight: '800',
  },
  mapToolText: {
    color: '#cdd5ff',
    fontSize: 12,
    fontWeight: '700',
  },
  mapGrid: {
    height: 270,
    position: 'relative',
    backgroundColor: '#0b1218',
  },
  mapZoomControls: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    gap: 8,
  },
  mapZoomButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#202a49',
    borderColor: '#4b5b8e',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapMarketRow: {
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  mapMarketChip: {
    borderRadius: 999,
    backgroundColor: '#151d25',
    borderColor: '#263143',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  mapMarketChipActive: {
    backgroundColor: '#263e8e',
    borderColor: '#6e82ff',
  },
  mapMarketText: {
    color: '#9ca6bd',
    fontSize: 12,
    fontWeight: '800',
  },
  mapMarketTextActive: {
    color: '#ffffff',
  },
  road: {
    position: 'absolute',
    backgroundColor: '#1c2838',
    borderRadius: 999,
  },
  roadOne: {
    width: '105%',
    height: 9,
    top: 78,
    left: -12,
    transform: [{ rotate: '-14deg' }],
  },
  roadTwo: {
    width: 10,
    height: '105%',
    top: -8,
    left: '48%',
    transform: [{ rotate: '18deg' }],
  },
  roadThree: {
    width: '110%',
    height: 8,
    bottom: 68,
    left: -20,
    transform: [{ rotate: '10deg' }],
  },
  cityLabel: {
    position: 'absolute',
    color: '#465069',
    fontSize: 12,
    fontWeight: '700',
  },
  heatPin: {
    position: 'absolute',
    width: 42,
    height: 42,
    marginLeft: -21,
    marginTop: -21,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#ffd6d8',
    borderWidth: 2,
  },
  heatPinSelected: {
    transform: [{ scale: 1.12 }],
    borderColor: '#ffffff',
  },
  heatPinText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 13,
  },
  youPin: {
    position: 'absolute',
    left: '50%',
    top: '52%',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#b8c5ff',
    borderColor: '#ffffff',
    borderWidth: 2,
  },
  storeSummary: {
    backgroundColor: '#151a1d',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  storeSummaryInfo: {
    flex: 1,
    gap: 10,
  },
  storeMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  storeMetaText: {
    color: '#9ca6bd',
    fontSize: 12,
    fontWeight: '800',
    flex: 1,
  },
  hoursButton: {
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 999,
    backgroundColor: '#202a49',
    paddingHorizontal: 11,
  },
  hoursButtonText: {
    color: '#cdd5ff',
    fontSize: 12,
    fontWeight: '900',
  },
  hoursPanel: {
    backgroundColor: '#10161c',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    gap: 7,
  },
  hoursRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  hoursDay: {
    color: '#f3f6ff',
    fontSize: 12,
    fontWeight: '900',
  },
  hoursTime: {
    color: '#c5ccdc',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'right',
    flex: 1,
  },
  distanceBadge: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 58,
    borderRadius: 8,
    backgroundColor: '#202a49',
  },
  distanceValue: {
    color: '#f3f6ff',
    fontSize: 21,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  badgeLabel: {
    color: '#b8c5ff',
    fontSize: 11,
    fontWeight: '800',
  },
  panel: {
    backgroundColor: '#151a1d',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    padding: 14,
    gap: 12,
  },
  cardTitle: {
    color: '#f3f6ff',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0,
  },
  bodyText: {
    color: '#9ca6bd',
    fontSize: 13,
    lineHeight: 18,
  },
  eyebrow: {
    color: '#8b98ff',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pingCard: {
    backgroundColor: '#151a1d',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    padding: 14,
    gap: 12,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  personRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#263e8e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  personName: {
    color: '#f3f6ff',
    fontSize: 15,
    fontWeight: '800',
  },
  levelChip: {
    color: '#b8c5ff',
    fontSize: 11,
    fontWeight: '800',
    backgroundColor: '#202a49',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 999,
    overflow: 'hidden',
  },
  confidenceBadge: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    minWidth: 56,
  },
  confidenceText: {
    color: '#7ff1b2',
    fontSize: 12,
    fontWeight: '900',
  },
  pingTitle: {
    color: '#f3f6ff',
    fontSize: 21,
    lineHeight: 28,
    fontWeight: '800',
    letterSpacing: 0,
  },
  productLine: {
    color: '#b8c5ff',
    fontSize: 13,
    fontWeight: '800',
  },
  pingBadgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pingStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: '#202a49',
    borderColor: '#354365',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    maxWidth: '100%',
  },
  pingStatusBadgeSuccess: {
    backgroundColor: '#123629',
    borderColor: '#255a42',
  },
  pingStatusBadgeWarning: {
    backgroundColor: '#3a2a12',
    borderColor: '#70522a',
  },
  pingStatusText: {
    color: '#cdd5ff',
    fontSize: 12,
    fontWeight: '900',
  },
  pingStatusTextSuccess: {
    color: '#7ff1b2',
  },
  pingStatusTextWarning: {
    color: '#ffd37a',
  },
  pingStatusDetail: {
    color: '#9ca6bd',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 1,
  },
  noteText: {
    color: '#c5ccdc',
    fontSize: 14,
    lineHeight: 20,
  },
  voteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  voteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 8,
    backgroundColor: '#1c2431',
    borderRadius: 999,
  },
  voteText: {
    color: '#cdd5ff',
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  flexSpacer: {
    flex: 1,
  },
  verifiedText: {
    color: '#7ff1b2',
    fontSize: 12,
    fontWeight: '800',
  },
  heatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  heatCorner: {
    width: 34,
    color: '#697186',
    fontSize: 10,
    fontWeight: '800',
  },
  heatHour: {
    flex: 1,
    textAlign: 'center',
    color: '#697186',
    fontSize: 10,
    fontWeight: '800',
  },
  heatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  heatDay: {
    width: 34,
    color: '#c5ccdc',
    fontSize: 11,
    fontWeight: '800',
  },
  heatCell: {
    flex: 1,
    height: 20,
    borderRadius: 5,
    backgroundColor: '#ff3840',
  },
  topTimesRow: {
    flexDirection: 'row',
    gap: 8,
  },
  topTimePill: {
    flex: 1,
    backgroundColor: '#202a49',
    borderRadius: 8,
    padding: 9,
    gap: 2,
  },
  topTimeRank: {
    color: '#8b98ff',
    fontSize: 11,
    fontWeight: '900',
  },
  topTimeText: {
    color: '#f3f6ff',
    fontSize: 15,
    fontWeight: '900',
  },
  topTimeScore: {
    color: '#7ff1b2',
    fontSize: 11,
    fontWeight: '900',
  },
  horizontalList: {
    gap: 12,
    paddingRight: 2,
  },
  listingCard: {
    backgroundColor: '#151a1d',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    gap: 12,
  },
  listingCardCompact: {
    width: 205,
  },
  listingImageRow: {
    gap: 8,
  },
  listingImage: {
    width: 148,
    height: 124,
    borderRadius: 8,
    backgroundColor: '#10161c',
  },
  listingImageCompact: {
    width: 181,
    height: 116,
  },
  listingArt: {
    minHeight: 104,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  listingArtText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '900',
  },
  listingBody: {
    gap: 8,
  },
  priceText: {
    color: '#f3f6ff',
    fontSize: 20,
    fontWeight: '900',
  },
  typePill: {
    backgroundColor: '#202a49',
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  typePillText: {
    color: '#b8c5ff',
    fontSize: 11,
    fontWeight: '900',
  },
  intentPillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: 6,
    flexShrink: 1,
  },
  listingTitle: {
    color: '#f3f6ff',
    fontSize: 16,
    fontWeight: '800',
  },
  distanceChip: {
    color: '#7ff1b2',
    fontSize: 11,
    fontWeight: '900',
    backgroundColor: '#123629',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    overflow: 'hidden',
  },
  listingActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  listingDetails: {
    backgroundColor: '#10161c',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    gap: 5,
  },
  detailText: {
    color: '#c5ccdc',
    fontSize: 12,
    fontWeight: '700',
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#20262e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineButton: {
    flex: 1,
    borderColor: '#3d4b68',
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  outlineButtonText: {
    color: '#cdd5ff',
    fontWeight: '800',
  },
  completedPill: {
    flex: 1,
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#123629',
    borderRadius: 8,
  },
  completedPillText: {
    color: '#7ff1b2',
    fontWeight: '900',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ratingBadgeText: {
    color: '#c5ccdc',
    fontSize: 12,
    fontWeight: '700',
  },
  ratingPicker: {
    alignItems: 'center',
    paddingVertical: 6,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  starsRowLarge: {
    gap: 10,
  },
  starButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  starButtonLarge: {
    width: 46,
    height: 46,
    borderRadius: 23,
  },
  chipRow: {
    flexDirection: 'row',
    gap: 8,
  },
  filterChip: {
    borderRadius: 999,
    backgroundColor: '#151d25',
    borderColor: '#263143',
    borderWidth: 1,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  filterChipActive: {
    backgroundColor: '#263e8e',
    borderColor: '#6e82ff',
  },
  filterText: {
    color: '#aeb4c8',
    fontWeight: '800',
    fontSize: 13,
  },
  filterTextActive: {
    color: '#ffffff',
  },
  marketRangePanel: {
    backgroundColor: '#151a1d',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    gap: 10,
  },
  rangeCountText: {
    color: '#b8c5ff',
    fontSize: 13,
    fontWeight: '900',
  },
  emptyMarketPanel: {
    backgroundColor: '#151a1d',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    padding: 18,
    alignItems: 'center',
    gap: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#10161c',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    minHeight: 48,
  },
  searchInput: {
    color: '#f3f6ff',
    flex: 1,
    fontSize: 15,
  },
  friendCard: {
    backgroundColor: '#151a1d',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    padding: 14,
    gap: 12,
  },
  friendInfo: {
    flex: 1,
    gap: 4,
  },
  trustedPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#123629',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  watchPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#273047',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  pillText: {
    color: '#dce4ff',
    fontWeight: '800',
    fontSize: 12,
  },
  friendInvite: {
    borderColor: '#3d4b68',
    borderWidth: 1,
    borderRadius: 8,
    borderStyle: 'dashed',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  friendInviteText: {
    color: '#cdd5ff',
    fontWeight: '800',
  },
  profileCard: {
    backgroundColor: '#151a1d',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    padding: 14,
    gap: 14,
  },
  profileTop: {
    flexDirection: 'row',
    gap: 12,
  },
  avatarHeroWrap: {
    width: 64,
    height: 64,
  },
  avatarHeroText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '900',
  },
  avatarEditBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#263e8e',
    borderColor: '#151a1d',
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileName: {
    color: '#f3f6ff',
    fontSize: 24,
    fontWeight: '800',
  },
  levelBadge: {
    backgroundColor: '#59461c',
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flexWrap: 'wrap',
  },
  levelBadgeText: {
    color: '#fff4b8',
    fontSize: 12,
    fontWeight: '900',
  },
  trustTrack: {
    height: 7,
    backgroundColor: '#222b33',
    borderRadius: 99,
    marginTop: 10,
    overflow: 'hidden',
  },
  trustFill: {
    height: '100%',
    backgroundColor: '#7ff1b2',
  },
  profileFriendButton: {
    minHeight: 46,
    borderRadius: 8,
    backgroundColor: '#263e8e',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  profileFriendButtonDisabled: {
    backgroundColor: '#123629',
  },
  profileFriendButtonText: {
    color: '#f3f6ff',
    fontSize: 14,
    fontWeight: '900',
  },
  profileFriendButtonTextDisabled: {
    color: '#7ff1b2',
  },
  levelPanel: {
    backgroundColor: '#10161c',
    borderRadius: 8,
    borderColor: '#253141',
    borderWidth: 1,
    padding: 13,
    gap: 12,
  },
  levelRank: {
    color: '#f3f6ff',
    fontSize: 19,
    fontWeight: '900',
  },
  xpText: {
    color: '#b8c5ff',
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'right',
  },
  progressTrack: {
    height: 10,
    backgroundColor: '#222b33',
    borderRadius: 99,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#496cf4',
  },
  xpGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  xpCell: {
    width: '31%',
    minWidth: 92,
    backgroundColor: '#17202b',
    borderRadius: 8,
    padding: 9,
    gap: 3,
  },
  xpCellValue: {
    color: '#f3f6ff',
    fontSize: 18,
    fontWeight: '900',
  },
  xpCellLabel: {
    color: '#9ca6bd',
    fontSize: 11,
    fontWeight: '700',
  },
  xpCellBonus: {
    color: '#7ff1b2',
    fontSize: 11,
    fontWeight: '900',
  },
  profileTabs: {
    flexDirection: 'row',
    backgroundColor: '#10161c',
    borderRadius: 8,
    padding: 4,
  },
  profileTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 7,
  },
  profileTabActive: {
    backgroundColor: '#263e8e',
  },
  profileTabText: {
    color: '#8f99ad',
    fontWeight: '900',
  },
  profileTabTextActive: {
    color: '#ffffff',
  },
  ratingSummary: {
    backgroundColor: '#10161c',
    borderRadius: 8,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingValue: {
    color: '#f3f6ff',
    fontSize: 32,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  formStack: {
    gap: 10,
  },
  pingPickerHeader: {
    gap: 5,
  },
  selectedPingStoreCard: {
    minHeight: 82,
    backgroundColor: '#10161c',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  changeStoreButton: {
    minHeight: 36,
    borderRadius: 999,
    backgroundColor: '#202a49',
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  changeStoreText: {
    color: '#cdd5ff',
    fontSize: 12,
    fontWeight: '900',
  },
  profileDetails: {
    backgroundColor: '#10161c',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    gap: 7,
  },
  photoButton: {
    minHeight: 46,
    borderRadius: 8,
    borderColor: '#3d4b68',
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  photoButtonText: {
    color: '#cdd5ff',
    fontWeight: '900',
  },
  editField: {
    gap: 6,
  },
  inputLabel: {
    color: '#cdd5ff',
    fontSize: 13,
    fontWeight: '800',
  },
  field: {
    minHeight: 46,
    borderRadius: 8,
    borderColor: '#253141',
    borderWidth: 1,
    backgroundColor: '#10161c',
    color: '#f3f6ff',
    paddingHorizontal: 12,
    fontSize: 15,
  },
  fieldMultiline: {
    minHeight: 92,
    paddingTop: 12,
    textAlignVertical: 'top',
  },
  lineAlertInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#3a2a12',
    borderColor: '#70522a',
    borderWidth: 1,
    borderRadius: 8,
    padding: 11,
  },
  lineAlertInfoText: {
    color: '#ffd37a',
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 18,
    flex: 1,
  },
  intentToggleRow: {
    flexDirection: 'row',
    gap: 8,
  },
  intentToggle: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderColor: '#253141',
    borderWidth: 1,
    backgroundColor: '#10161c',
  },
  intentToggleActive: {
    backgroundColor: '#263e8e',
    borderColor: '#6e82ff',
  },
  intentToggleText: {
    color: '#9ca6bd',
    fontWeight: '900',
  },
  intentToggleTextActive: {
    color: '#ffffff',
  },
  imagePickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  addImageButton: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: '#202a49',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  addImageButtonDisabled: {
    opacity: 0.45,
  },
  addImageText: {
    color: '#cdd5ff',
    fontWeight: '900',
  },
  selectedImageRow: {
    gap: 10,
  },
  selectedImageWrap: {
    width: 88,
    height: 88,
    borderRadius: 8,
  },
  selectedImage: {
    width: 88,
    height: 88,
    borderRadius: 8,
    backgroundColor: '#10161c',
  },
  removeImageButton: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(7, 16, 23, 0.84)',
  },
  reviewPanel: {
    gap: 12,
  },
  reviewHeader: {
    gap: 4,
  },
  breakdownStack: {
    gap: 8,
  },
  breakdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  breakdownLabel: {
    width: 52,
    color: '#c5ccdc',
    fontSize: 12,
    fontWeight: '800',
  },
  breakdownTrack: {
    flex: 1,
    height: 8,
    backgroundColor: '#222b33',
    borderRadius: 99,
    overflow: 'hidden',
  },
  breakdownFill: {
    height: '100%',
    backgroundColor: '#ffdd74',
  },
  breakdownCount: {
    width: 20,
    color: '#f3f6ff',
    fontWeight: '900',
    textAlign: 'right',
  },
  reviewCard: {
    backgroundColor: '#10161c',
    borderColor: '#253141',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    gap: 8,
  },
  ratingTarget: {
    backgroundColor: '#10161c',
    borderRadius: 8,
    padding: 12,
    gap: 4,
  },
  screenHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  screenTitle: {
    color: '#f3f6ff',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0,
  },
  headingAction: {
    backgroundColor: '#263e8e',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 8,
  },
  headingActionDisabled: {
    backgroundColor: '#123629',
  },
  headingActionText: {
    color: '#f3f6ff',
    fontWeight: '900',
  },
  primaryButton: {
    minHeight: 52,
    backgroundColor: '#2945a4',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  primaryButtonDisabled: {
    backgroundColor: '#1b2332',
  },
  primaryButtonText: {
    color: '#b8c5ff',
    fontSize: 17,
    fontWeight: '800',
  },
  primaryButtonTextDisabled: {
    color: '#78829f',
  },
  sheetOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.56)',
    justifyContent: 'flex-end',
  },
  sheetPanel: {
    maxHeight: '88%',
    backgroundColor: '#151a1d',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderColor: '#253141',
    borderWidth: 1,
    overflow: 'hidden',
  },
  sheetHeader: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: '#253141',
    borderBottomWidth: 1,
  },
  sheetTitle: {
    color: '#f3f6ff',
    fontSize: 22,
    fontWeight: '900',
  },
  sheetBody: {
    padding: 16,
    gap: 12,
  },
  locationButton: {
    minHeight: 48,
    borderColor: '#3d4b68',
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
  },
  locationButtonText: {
    color: '#cdd5ff',
    fontWeight: '800',
    flex: 1,
  },
  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 10,
    paddingHorizontal: 6,
    backgroundColor: '#0b1117',
    borderTopColor: '#253141',
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 10,
  },
  navSide: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
  },
  navItem: {
    flex: 1,
    minWidth: 46,
    maxWidth: 58,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  navText: {
    color: '#697186',
    fontSize: 10,
    fontWeight: '800',
  },
  navTextActive: {
    color: '#b8c5ff',
  },
  pingFab: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#b8c5ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  pingFabText: {
    color: '#061018',
    fontSize: 11,
    fontWeight: '900',
  },
});
