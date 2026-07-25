import { MenuItem, Review, GalleryItem, FeatureItem } from '../types';

export const BRAND_INFO = {
  name: 'Subba Rao Cafe',
  teluguName: 'సుబ్బా రావు కేఫ్',
  tagline: 'Fresh Tea. Great Taste. Every Cup Matters.',
  phone: '+91 98661 65195',
  phoneClean: '919866165195',
  address: {
    line1: 'Next to Maruti True Value Showroom',
    line2: 'Bhimrao Nagar, Alwal',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500010',
    full: 'Next to Maruti True Value Showroom, Bhimrao Nagar, Alwal, Hyderabad, Telangana 500010'
  },
  googleMapsUrl: 'https://maps.google.com/?q=Maruti+True+Value+Showroom+Bhimrao+Nagar+Alwal+Hyderabad',
  openingHours: 'Everyday: 6:00 AM – 10:30 PM',
  stats: {
    googleRating: 4.8,
    reviewsCount: '34+',
    cupsServedDaily: '500+',
    freshPrepared: '100%'
  }
};

export const MENU_ITEMS: MenuItem[] = [
  // TEA CATEGORY
  {
    id: 'tea-classic',
    name: 'Classic Tea',
    teluguName: 'క్లాసిక్ టీ',
    category: 'tea',
    price: 15,
    description: 'Freshly boiled Assam tea leaves brewed to perfection with creamy milk and rich aroma.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    isVeg: true
  },
  {
    id: 'tea-strong',
    name: 'Strong Tea',
    teluguName: 'స్ట్రాంగ్ టీ',
    category: 'tea',
    price: 20,
    description: 'For true tea connoisseurs. Extra decoction with thick milk for an invigorating boost.',
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    isVeg: true
  },
  {
    id: 'tea-masala',
    name: 'Masala Tea',
    teluguName: 'మసాలా టీ',
    category: 'tea',
    price: 25,
    description: 'Infused with fresh crushed cardamom, ginger, cloves, and cinnamon for a soothing spice notes.',
    image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    isVeg: true
  },
  {
    id: 'tea-ginger',
    name: 'Ginger Tea (Allam Chai)',
    teluguName: 'అల్లం టీ',
    category: 'tea',
    price: 20,
    description: 'Fresh crushed ginger boiled directly with tea leaves. Perfect for immunity and refreshment.',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800',
    isVeg: true
  },

  // COFFEE CATEGORY
  {
    id: 'coffee-filter',
    name: 'Filter Coffee',
    teluguName: 'ఫిల్టర్ కాఫీ',
    category: 'coffee',
    price: 25,
    description: 'Authentic South Indian chicory blend filter coffee served frothy and hot in traditional style.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    isVeg: true
  },
  {
    id: 'coffee-strong',
    name: 'Strong Coffee',
    teluguName: 'స్ట్రాంగ్ కాఫీ',
    category: 'coffee',
    price: 30,
    description: 'Rich dark roasted brew with dense coffee decoction for coffee lovers needing max energy.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
    isVeg: true
  },
  {
    id: 'coffee-milk',
    name: 'Milk Coffee',
    teluguName: 'మిల్క్ కాఫీ',
    category: 'coffee',
    price: 25,
    description: 'Smooth, comforting coffee boiled with pure fresh milk and just the right sweetness.',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=800',
    isVeg: true
  },

  // COLD DRINKS CATEGORY
  {
    id: 'cold-lassi',
    name: 'Sweet Lassi',
    teluguName: 'స్వీట్ లస్సీ',
    category: 'cold',
    price: 40,
    description: 'Thick creamy churned sweet yogurt topped with malai and cardamom fragrance.',
    image: 'https://images.unsplash.com/photo-1626078436896-1c7b8d60c2b2?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    isVeg: true
  },
  {
    id: 'cold-buttermilk',
    name: 'Masala Butter Milk (Majjiga)',
    teluguName: 'మసాలా మజ్జిగ',
    category: 'cold',
    price: 25,
    description: 'Refreshing churned spiced buttermilk with ginger, green chillies, curry leaves & roasted cumin.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800',
    isVeg: true
  },

  // FRESH SNACKS CATEGORY
  {
    id: 'snack-vegpuff',
    name: 'Veg Puff',
    teluguName: 'వెజ్ పఫ్',
    category: 'snacks',
    price: 25,
    description: 'Flaky golden puff pastry stuffed with spiced potato, peas and authentic masala mixture.',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    isVeg: true,
    spicyLevel: 1
  },
  {
    id: 'snack-eggpuff',
    name: 'Egg Puff',
    teluguName: 'ఎగ్ పఫ్',
    category: 'snacks',
    price: 30,
    description: 'Crispy layered bakery puff stuffed with boiled egg halves cooked in savory caramelized onion masala.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    containsEgg: true,
    spicyLevel: 1
  },
  {
    id: 'snack-samosa',
    name: 'Samosa (Hot & Crispy)',
    teluguName: 'సమోసా',
    category: 'snacks',
    price: 20,
    description: 'Golden fried crust stuffed with spicy mashed potato and green peas, served hot with mint chutney.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    isVeg: true,
    spicyLevel: 2
  },
  {
    id: 'snack-osmania',
    name: 'Osmania Biscuit Pair',
    teluguName: 'ఒస్మానియా బిస్కట్',
    category: 'snacks',
    price: 15,
    description: 'Classic Hyderabadi melt-in-mouth sweet & salty bakery biscuits, the ultimate tea companion.',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=800',
    isVeg: true
  },
  {
    id: 'snack-bunmaska',
    name: 'Bun Maska',
    teluguName: 'బన్ మస్కా',
    category: 'snacks',
    price: 30,
    description: 'Soft sweet bakery bun generously slathered with salted Amul butter. Dip in hot chai for perfection.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    isVeg: true
  }
];

export const WHY_US_FEATURES: FeatureItem[] = [
  {
    id: 'f1',
    title: 'Freshly Brewed Every Time',
    description: 'We brew small fresh batches continuously so every glass of tea & coffee tastes hot, fragrant, and rich.',
    iconName: 'Coffee'
  },
  {
    id: 'f2',
    title: 'Premium Quality Ingredients',
    description: 'Pure whole milk, top-grade tea leaves, freshly ground spices, and top-tier bakery snacks daily.',
    iconName: 'Award'
  },
  {
    id: 'f3',
    title: 'Quick Service',
    description: 'No long waiting times! We serve your hot beverages and crispy snacks with lightning speed.',
    iconName: 'Zap'
  },
  {
    id: 'f4',
    title: 'Affordable Pricing',
    description: 'Premium quality chai and snacks at honest neighborhood prices starting from just ₹15.',
    iconName: 'Sparkles'
  },
  {
    id: 'f5',
    title: 'Clean Environment',
    description: 'Hygienic prep area, sanitized counters, and immaculate surroundings for your peace of mind.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'f6',
    title: 'Friendly Staff',
    description: 'Warm smiles and courteous hospitality that make Subba Rao Cafe feel like your second home.',
    iconName: 'Smile'
  },
  {
    id: 'f7',
    title: 'Perfect Evening Hangout',
    description: 'Ideal spot in Alwal to catch up with friends, colleagues, or enjoy a quiet solitary chai break.',
    iconName: 'Users'
  },
  {
    id: 'f8',
    title: 'Authentic Tea Experience',
    description: 'True Hyderabadi chai culture brewed with passion, tradition, and consistent perfection.',
    iconName: 'HeartHandshake'
  }
];

export const CUSTOMER_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Srikant Reddy',
    rating: 5,
    date: '2 days ago',
    comment: 'The tea is incredibly fresh and flavorful. One of the best places for tea lovers in Alwal! The Masala Tea is my daily evening ritual after work.',
    favoriteItem: 'Masala Tea'
  },
  {
    id: 'r2',
    author: 'Anusha Sharma',
    rating: 5,
    date: '1 week ago',
    comment: 'The snacks are delicious, especially the egg puff and samosa. Service is quick and friendly, and the place is super clean.',
    favoriteItem: 'Egg Puff & Filter Coffee'
  },
  {
    id: 'r3',
    author: 'Venkat Rao',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Excellent tea, coffee, snacks, and a wonderful atmosphere. Highly recommended for a quick refresh or meeting up with buddies.',
    favoriteItem: 'Strong Tea & Veg Puff'
  },
  {
    id: 'r4',
    author: 'Karthik Varma',
    rating: 5,
    date: '3 weeks ago',
    comment: 'Subba Rao Cafe has become our regular hangout next to Maruti True Value! Amazing filter coffee aroma and hot samosas every evening.',
    favoriteItem: 'Filter Coffee'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Aromatic Tea Pour',
    category: 'tea',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=1000',
    caption: 'Freshly brewed hot chai poured with rich froth'
  },
  {
    id: 'g2',
    title: 'South Indian Filter Coffee',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1000',
    caption: 'Frothy filter coffee served hot'
  },
  {
    id: 'g3',
    title: 'Crispy Golden Samosas',
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=1000',
    caption: 'Hot & crispy spiced potato samosas'
  },
  {
    id: 'g4',
    title: 'Freshly Baked Egg Puff',
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=1000',
    caption: 'Layered golden puff pastry with seasoned egg'
  },
  {
    id: 'g5',
    title: 'Flaky Veg Puff',
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1000',
    caption: 'Crispy veg puff straight from the oven'
  },
  {
    id: 'g6',
    title: 'Chilled Sweet Lassi',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1626078436896-1c7b8d60c2b2?auto=format&fit=crop&q=80&w=1000',
    caption: 'Creamy sweet lassi with cardamom'
  },
  {
    id: 'g7',
    title: 'Spiced Majjiga Butter Milk',
    category: 'tea',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=1000',
    caption: 'Cooling masala butter milk with fresh herbs'
  },
  {
    id: 'g8',
    title: 'Warm Cafe Atmosphere',
    category: 'vibe',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000',
    caption: 'Cozy seating and welcoming neighborhood ambience'
  },
  {
    id: 'g9',
    title: 'Serving Counter & Kitchen',
    category: 'vibe',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=1000',
    caption: 'Spotlessly clean counter & brewing station'
  },
  {
    id: 'g10',
    title: 'Happy Evening Customers',
    category: 'vibe',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000',
    caption: 'Friends enjoying evening chai & conversations'
  }
];
