/**
 * DealHub - Core Data & Initial Seed Store
 */

// ===================================================================
// YOUR AMAZON ASSOCIATE IDS & CURATOR PROFILES
// ===================================================================
const AMAZON_STORE_ID = 'yahyaamir786-20';
const AMAZON_TRACKING_ID = 'yahyaamir786-20'; // Default tracking ID
const AMAZON_TRACKING_IDS = [
  { id: 'yahyaamir786-20', label: 'Yahya Amir Anwer (@yahyaamir)' },
  { id: 'fatimasstudios-20', label: "Fatima's Studios (@fatimasstudios)" }
];

// ===================================================================
// INTERNATIONAL AMAZON MARKETPLACES & ONE-LINK TARGETS
// Tier 1 (US, CA, UK, EU, AU) & Tier 2 (IN, PK, ME)
// ===================================================================
const AMAZON_MARKETPLACES = {
  'US': { name: 'United States', flag: '🇺🇸', domain: 'amazon.com', currency: '$', rate: 1.0, tag: 'yahyaamir786-20' },
  'UK': { name: 'United Kingdom', flag: '🇬🇧', domain: 'amazon.co.uk', currency: '£', rate: 0.79, tag: 'yahyaamir786-20' },
  'CA': { name: 'Canada', flag: '🇨🇦', domain: 'amazon.ca', currency: 'C$', rate: 1.37, tag: 'yahyaamir786-20' },
  'AU': { name: 'Australia', flag: '🇦🇺', domain: 'amazon.com.au', currency: 'A$', rate: 1.52, tag: 'yahyaamir786-20' },
  'DE': { name: 'Germany (EU)', flag: '🇩🇪', domain: 'amazon.de', currency: '€', rate: 0.92, tag: 'yahyaamir786-20' },
  'FR': { name: 'France (EU)', flag: '🇫🇷', domain: 'amazon.fr', currency: '€', rate: 0.92, tag: 'yahyaamir786-20' },
  'IT': { name: 'Italy (EU)', flag: '🇮🇹', domain: 'amazon.it', currency: '€', rate: 0.92, tag: 'yahyaamir786-20' },
  'ES': { name: 'Spain (EU)', flag: '🇪🇸', domain: 'amazon.es', currency: '€', rate: 0.92, tag: 'yahyaamir786-20' },
  'NL': { name: 'Netherlands (EU)', flag: '🇳🇱', domain: 'amazon.nl', currency: '€', rate: 0.92, tag: 'yahyaamir786-20' },
  'PL': { name: 'Poland (EU)', flag: '🇵🇱', domain: 'amazon.pl', currency: 'zł', rate: 4.02, tag: 'yahyaamir786-20' },
  'SE': { name: 'Sweden (EU)', flag: '🇸🇪', domain: 'amazon.se', currency: 'kr', rate: 10.55, tag: 'yahyaamir786-20' },
  'IN': { name: 'India', flag: '🇮🇳', domain: 'amazon.in', currency: '₹', rate: 84.50, tag: 'yahyaamir786-20' },
  'PK': { name: 'Pakistan (Global)', flag: '🇵🇰', domain: 'amazon.com', currency: '$', rate: 1.0, tag: 'yahyaamir786-20' },
  'AE': { name: 'United Arab Emirates', flag: '🇦🇪', domain: 'amazon.ae', currency: 'AED', rate: 3.67, tag: 'yahyaamir786-20' }
};

// ===================================================================
// INTERNATIONAL TECHNICAL SEO & NICHE CONFIGURATION
// ===================================================================
const INTERNATIONAL_SEO_CONFIG = {
  'all': {
    title: 'DealHub [2026] | Curated Amazon Deals, Tested Reviews & Price Drops',
    description: 'Discover verified Amazon deals across tech, home, fashion & wellness. Tested recommendations for USA, Canada, UK, Europe & Worldwide on DealHub.',
    primaryKeyword: 'best Amazon deals today',
    badge: '🔥 Handpicked Global Deals'
  },
  'home-kitchen': {
    title: '7 Best Air Fryers of [2026]: Tested for Every Kitchen | DealHub',
    description: 'Looking for the best air fryer? We tested top-rated models for capacity, speed, and easy cleanup. Find the best kitchen deals on DealHub.',
    primaryKeyword: 'best air fryers for small kitchens',
    longTailKeywords: ['compact air fryer with multi cooking functions', 'dishwasher safe air fryer basket review', 'energy efficient air fryer for meal prep'],
    lsiKeywords: ['buy air fryer online', 'air fryer prime day deals', 'air fryer price comparison'],
    regionalAdapters: {
      us_ca: 'Capacity in Quarts (4-Qt to 6-Qt) · 110-120V Countertop · Fahrenheit (°F)',
      uk_eu: 'Capacity in Litres (3.8L to 5.7L) · 220-240V CE Certified · Celsius (°C) · Low Energy EU Eco Ratings',
      tier2: 'Budget Value Under $50 / ₹4,000 / 200 AED · Dual Voltage Compatible · Amazon Global Shipping'
    },
    euKeywords: {
      de: 'Heißluftfritteuse Test und Vergleich',
      fr: 'Meilleure friteuse sans huile avis et comparatif',
      it: 'Migliore friggitrice ad aria opinioni e offerte',
      es: 'Mejor freidora de aire comparativa y ofertas',
      nl: 'Beste heteluchtfriteuse test en ervaringen',
      pl: 'Najlepsza frytkownica beztłuszczowa opinie i ranking',
      se: 'Bästa varmluftsfritös test och recension'
    }
  },
  'womens-fashion': {
    title: "10 Best Women's Winter Coats [2026]: Warm & Stylish | DealHub",
    description: "Upgrade your wardrobe with the best women's winter coats. Tested for warmth, fit, and durability with live Amazon deals on DealHub.",
    primaryKeyword: "best winter coats for women",
    longTailKeywords: ["lightweight packable down jacket women", "stylish waterproof trench coat with hood", "affordable warm winter parkas for women"],
    lsiKeywords: ["women's fashion deals Amazon", "buy women's winter coat", "designer style coat discount"],
    regionalAdapters: {
      us_ca: 'US Sizing (4 - 14) · Sweaters, Pants & Handbags · Machine Wash Warm',
      uk_eu: 'UK Sizing (8 - 18) · EU Sizing (36 - 44) · Jumpers & Trousers · Oeko-Tex Standard 100 Certified',
      tier2: 'Budget Dupes & High-Street Style · Modest Cuts & Festive Colors · Amazon Worldwide Delivery'
    },
    euKeywords: {
      de: 'Damen Wintermantel Test und Erfahrungen',
      fr: 'Manteau hiver femme tendance et chaud avis',
      it: 'Cappotto invernale donna elegante offerta',
      es: 'Abrigo de invierno mujer elegante y económico',
      nl: 'Beste winterjas dames ervaringen en review',
      pl: 'Najlepsza kurtka zimowa damska ranking',
      se: 'Bästa winterjacka dam test'
    }
  },
  'mens-fashion': {
    title: "Best Men's Casual Jackets [2026]: Stylish Outerwear Deals | DealHub",
    description: "Find the best men's casual jackets for work and weekend style. Compare top-rated bombers, commuters, and field jackets on DealHub.",
    primaryKeyword: "best men's casual jackets",
    longTailKeywords: ["lightweight bomber jacket men slim fit", "waterproof commuter jacket for men", "versatile men's winter coat for daily wear"],
    lsiKeywords: ["men's outerwear discount", "buy men's jacket Amazon", "men's wardrobe essentials sale"],
    regionalAdapters: {
      us_ca: 'US Standard Fit (S - XXL) · Heavyweight Cotton · Sneakers & Vests',
      uk_eu: 'UK/EU Tailored Fit (EU 48 - 56) · Hydrostatic Head Waterproofing mm · Trainers & Gilets',
      tier2: 'Best Value Essentials Under $40 / ₹3,000 / 150 AED · Cross-Border Authentic Brands'
    },
    euKeywords: {
      de: 'Herren Übergangsjacke Test und Kaufberatung',
      fr: 'Veste homme casual comparatif et avis',
      it: 'Giacca uomo casual migliore offerta',
      es: 'Chaqueta casual hombre mejor precio',
      nl: 'Beste heren jas vergelijking en review',
      pl: 'Męska kurtka przejściowa ranking',
      se: 'Bästa herrmodetest jacka'
    }
  },
  'girls-fashion': {
    title: "10 Best Dresses for Girls [2026]: Cute & Comfortable | DealHub",
    description: "Discover top-rated dresses and clothing sets for girls. Soft fabrics, durable designs, and great Amazon fashion deals on DealHub.",
    primaryKeyword: "best party dresses for girls",
    longTailKeywords: ["comfortable cotton casual dresses for young girls", "girls winter coat with fleece lining", "durable school outfits for girls"],
    lsiKeywords: ["girls clothing set deals", "buy girls dresses Amazon", "kids fashion sale"],
    regionalAdapters: {
      us_ca: 'Toddler & Youth Sizes (2T - 14) · Pants & Overalls · Hypoallergenic Cotton',
      uk_eu: 'EU Height-Based Sizing (104 cm - 152 cm) · Dungarees & Frocks · Non-toxic OEKO-TEX Standard',
      tier2: 'Value 3-Piece Multipacks · Festive Holiday Wear (Eid, Diwali, Party) · Amazon Global'
    },
    euKeywords: {
      de: 'Mädchen Kleider Test und Empfehlungen',
      fr: 'Robe fille tendance comparatif et avis',
      it: 'Vestiti bambina eleganti migliori offerte',
      es: 'Vestidos para niña calidad y buen precio',
      nl: 'Beste meisjeskleding review en tips',
      pl: 'Sukienki dziewczęce ranking i opinie',
      se: 'Bästa klänningar för flickor test'
    }
  },
  'boys-fashion': {
    title: "Best Jackets for Boys [2026]: Durable & Weatherproof | DealHub",
    description: "Shop top-rated boys' jackets built to last. Weatherproof, comfortable, and play-proof coats tested with live Amazon deals on DealHub.",
    primaryKeyword: "best durable jackets for boys",
    longTailKeywords: ["waterproof hooded rain jacket for boys", "boys activewear sets breathable fabric", "warm fleece lined winter coat boys"],
    lsiKeywords: ["boys clothes discount", "buy boys coats online", "kids outerwear deals Amazon"],
    regionalAdapters: {
      us_ca: 'US Youth Sizing (XS - XL) · Reinforced Knees/Elbows · Sweatpants & Hoodies',
      uk_eu: 'EU Height Sizing (98 cm - 164 cm) · European Weather Sealing · Joggers & Trainers',
      tier2: 'Durable Daily Essentials Under $25 / ₹1,800 / 100 AED · Stain-Resistant Active Fabrics'
    },
    euKeywords: {
      de: 'Jungen Winterjacke Test und Empfehlungen',
      fr: 'Manteau garçon résistant et chaud avis',
      it: 'Giacca bambino resistente migliore offerta',
      es: 'Chaqueta niño resistente y económica',
      nl: 'Beste jongensjas test en ervaringen',
      pl: 'Kurtka chłopięca zimowa ranking',
      se: 'Bästa jacka för pojkar test'
    }
  },
  'electronic': {
    title: "8 Best Noise Cancelling Earbuds [2026]: Tested & Compared | DealHub",
    description: "Looking for the best wireless earbuds? We lab-tested top models for sound quality, ANC, and battery life. Check live Amazon deals on DealHub.",
    primaryKeyword: "best noise cancelling wireless earbuds",
    longTailKeywords: ["budget active noise cancelling earbuds under 100", "long battery life Bluetooth earbuds for gym", "wireless earbuds with multipoint Bluetooth"],
    lsiKeywords: ["buy wireless earbuds Amazon", "earbuds tech deals", "Bluetooth headphones price tracker"],
    regionalAdapters: {
      us_ca: 'FCC Approved · Bluetooth 5.3 Multipoint · 110V USB-C Fast Chargers · US Warranty',
      uk_eu: 'CE & RoHS Certified · EU Standardized USB-C · 230V UK/EU Plug Safety · UK/EU Warranty',
      tier2: 'Best TWS Audio Under $30 / ₹2,500 / 120 AED · Amazon Global Direct Dispatch'
    },
    euKeywords: {
      de: 'In-Ear Kopfhörer Bluetooth Test und Vergleich',
      fr: 'Écouteurs sans fil réduction de bruit avis',
      it: 'Auricolari Bluetooth senza fili migliore offerta',
      es: 'Auriculares inalámbricos cancelación de ruido comparativa',
      nl: 'Beste draadloze oordopjes test en ervaringen',
      pl: 'Słuchawki bezprzewodowe ranking i opinie',
      se: 'Bästa trådlösa hörlurar test'
    }
  },
  'health-care': {
    title: "5 Best Blood Pressure Monitors [2026]: Tested for Accuracy | DealHub",
    description: "Monitor your health at home with top-rated, clinically tested blood pressure monitors. Compare features, accuracy, and Amazon deals on DealHub.",
    primaryKeyword: "best upper arm blood pressure monitors",
    longTailKeywords: ["accurate Bluetooth blood pressure monitor for home", "FDA cleared digital blood pressure cuff", "easy to read blood pressure monitor for seniors"],
    lsiKeywords: ["buy blood pressure monitor Amazon", "home health devices deal", "medical monitoring gear discount"],
    medicalDisclaimer: "For informational purposes only; consult a physician.",
    regionalAdapters: {
      us_ca: 'FDA 510(k) Cleared · FSA/HSA Eligible Account Purchase · Fahrenheit & Standard Cuffs',
      uk_eu: 'EU Medical Device Regulation (MDR 2017/745) Certified · CE 0123 Medical Mark · NHS Guideline Compliant',
      tier2: 'Clinically Accurate Budget Picks Under $35 / ₹3,000 / 130 AED · Global Medical Dispatch'
    },
    euKeywords: {
      de: 'Blutdruckmessgerät Oberarm Test und Vergleich',
      fr: 'Tensiomètre bras médical avis et comparatif',
      it: 'Misuratore di pressione da braccio migliore offerta',
      es: 'Tensiónmetro de brazo homologado mejor precio',
      nl: 'Beste bloeddrukmeter test en ervaringen',
      pl: 'Cisznieniomierz naramienny ranking i opinie',
      se: 'Bästa blodtrycksmätare test'
    }
  }
};

// Profile Avatars & Info
const YAHYA_AVATAR = '/Image.jpg';
const FATIMA_AVATAR = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80';

const YAHYA_AUTHOR = {
  name: 'Yahya Amir Anwer',
  handle: '@yahyaamir',
  avatar: YAHYA_AVATAR,
  verified: true
};

const FATIMA_AUTHOR = {
  name: "Fatima's Studios",
  handle: '@fatimasstudios',
  avatar: FATIMA_AVATAR,
  verified: true
};

if (typeof window !== 'undefined') {
  window.AMAZON_STORE_ID = AMAZON_STORE_ID;
  window.AMAZON_TRACKING_ID = AMAZON_TRACKING_ID;
  window.AMAZON_TRACKING_IDS = AMAZON_TRACKING_IDS;
  window.AMAZON_MARKETPLACES = AMAZON_MARKETPLACES;
  window.INTERNATIONAL_SEO_CONFIG = INTERNATIONAL_SEO_CONFIG;
  window.YAHYA_AUTHOR = YAHYA_AUTHOR;
  window.FATIMA_AUTHOR = FATIMA_AUTHOR;
}

const CATEGORIES = [
  { id: 'all', name: 'All Deals', icon: 'sparkles' },
  { id: 'electronic', name: 'Electronic', icon: 'laptop' },
  { id: 'home-kitchen', name: 'Home and Kitchen', icon: 'utensils' },
  { id: 'health-care', name: 'Health Care', icon: 'heart-pulse' },
  { id: 'womens-fashion', name: "Women's Fashion", icon: 'shirt' },
  { id: 'mens-fashion', name: "Men's Fashion", icon: 'watch' },
  { id: 'girls-fashion', name: "Girl's Fashion", icon: 'sparkle' },
  { id: 'boys-fashion', name: "Boy's Fashion", icon: 'compass' }
];

const HERO_CONFIG = {
  'all': {
    title: 'Curated Amazon Deals & Verified Steals',
    subtitle: 'Daily tested recommendations across tech, home, style & wellness — handpicked to maximize your savings.',
    badge: '🔥 Handpicked Today',
    gradient: 'from-blue-600 via-indigo-600 to-purple-600',
    stats: '48 Verified Deals · Curated Picks'
  },
  'home-kitchen': {
    title: 'Top Upgrades for Your Home & Kitchen',
    subtitle: 'From best-selling air fryers to aesthetic barware and smart kitchen gadgets reviewed by real home cooks.',
    badge: '🍳 Chef & Home Favorite',
    gradient: 'from-amber-500 via-orange-600 to-red-600',
    stats: 'Curated Home & Kitchen Picks'
  },
  'health-care': {
    title: 'Personal Wellness, Self-Care & Health Essentials',
    subtitle: 'Medical-grade devices, daily supplements, dental care, and recovery tools tested for real results.',
    badge: '🌿 Health & Wellness',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-600',
    stats: '9 Active Deals · Dermatologist & Clinician Picks'
  },
  'womens-fashion': {
    title: "Trending Women's Wardrobe & Viral Fits",
    subtitle: 'Capsule wardrobe staples, designer-dupe knitwear, timeless bags, and comfortable luxury basics.',
    badge: '✨ Viral Style Finds',
    gradient: 'from-pink-500 via-rose-600 to-fuchsia-600',
    stats: '18 Active Deals · Prime Fast Shipping'
  },
  'mens-fashion': {
    title: "Men's Everyday Essentials & Modern Classic Fits",
    subtitle: 'Durable heavyweights, minimalist watches, premium outerwear, and footwear built for everyday wear.',
    badge: '👔 Men’s Collection',
    gradient: 'from-slate-700 via-zinc-800 to-neutral-900',
    stats: '12 Active Deals · Prime wardrobe eligible'
  },
  'girls-fashion': {
    title: "Girl's Playwear, Dresses & Seasonal Styles",
    subtitle: 'Breathable, durable, and adorable outfits engineered for playdates, school, and family festivities.',
    badge: '🎀 Cute & Durable',
    gradient: 'from-purple-500 via-pink-500 to-rose-400',
    stats: '10 Active Deals · Parent Approved'
  },
  'boys-fashion': {
    title: "Boy's Activewear, Rugged Layers & Outerwear",
    subtitle: 'Stain-resistant tech fabrics, reinforced knee joggers, and everyday sneakers that withstand play.',
    badge: '⚡ Built For Adventure',
    gradient: 'from-cyan-600 via-blue-600 to-indigo-700',
    stats: '8 Active Deals · Highly Rated'
  },
  'electronic': {
    title: 'Audio, Smart Home & Productivity Tech',
    subtitle: 'Flagship ANC headphones, ultra-compact gallium-nitride chargers, and ergonomic desk gear tested for standout value.',
    badge: '⚡ Tech Value Picks',
    gradient: 'from-blue-600 via-cyan-600 to-teal-500',
    stats: '12+ Active Deals · Curated Tech Gear'
  }
};

const INITIAL_DEALS = [
  {
    id: 'deal-1',
    author: FATIMA_AUTHOR,
    title: 'CUBIOU Folding Sofa Bed, Convertible Sleeper Chair, Corduroy Boneless Couch',
    category: 'home-kitchen',
    rating: 4.3,
    reviewsCount: 1420,
    prime: true,
    tag: 'Top Pick',
    imageUrl: '/image/post%201.jpg',
    affiliateLink: 'https://amzn.to/3W5FX9a',
    reviewText: 'Customers find the sofa bed comfortable and appreciate its appearance, describing it as a nice addition to their living room and saying their grandkids love it. The corduroy fabric feels wonderfully soft and durable.',
    timestamp: '5 hours ago',
    likes: 112,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-2',
    author: FATIMA_AUTHOR,
    title: 'Ekouaer Women’s Silk Satin Pajama Set Short Sleeve Button Down Sleepwear',
    category: 'womens-fashion',
    rating: 4.3,
    reviewsCount: 8640,
    prime: true,
    tag: 'Top Pick',
    imageUrl: '/image/post%202.jpg',
    affiliateLink: 'https://amzn.to/4igyYl1',
    reviewText: 'Incredibly soft, lightweight, and comfortable satin pajama set — perfect for lounging or sleeping. The classic button-down top and matching shorts give a cute, chic silhouette that fits true to size.',
    timestamp: '8 hours ago',
    likes: 178,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-3',
    author: FATIMA_AUTHOR,
    title: 'Dell 15.6" Laptop, FHD Screen, Intel Core 3 100U, 8GB RAM, Windows 11 Home',
    category: 'electronic',
    rating: 4.5,
    reviewsCount: 3120,
    prime: true,
    tag: 'Best Value',
    imageUrl: '/image/post%203.jpg',
    affiliateLink: 'https://link.amazon/B02VUdAjZ',
    reviewText: 'Strikes the ideal balance of affordability and functionality. Features a bright, anti-glare matte display, HDMI port for multi-monitor setups, SD card slot, and responsive performance for browsing and daily multitasking.',
    timestamp: '12 hours ago',
    likes: 146,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-4',
    author: FATIMA_AUTHOR,
    title: 'Tuffenough Solar Outdoor Lights 2500LM 210 LED Security Lights with Remote Control',
    category: 'home-kitchen',
    rating: 4.4,
    reviewsCount: 15400,
    prime: true,
    tag: 'Hot Deal',
    imageUrl: '/image/post%204.jpg',
    affiliateLink: 'https://link.amazon/B09lj5S4u',
    reviewText: 'Ultra-bright 2500LM solar security lights equipped with 210 LEDs, sensitive motion detection, and remote control. Dependable outdoor illumination that charges reliably even on overcast days.',
    timestamp: '16 hours ago',
    likes: 238,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-5',
    author: FATIMA_AUTHOR,
    title: 'Farmhouse Leaves Throw Pillow Covers (Set of 2)',
    category: 'home-kitchen',
    rating: 4.7,
    reviewsCount: 4210,
    prime: true,
    tag: 'Best Value',
    imageUrl: '/image/post%205.jpg',
    affiliateLink: 'https://link.amazon/B0aFRbATv',
    reviewText: 'Modern botanical leaf pattern tailored from breathable, medium-weight cotton fabric. Pairs effortlessly with sofas, beds, and accent chairs while holding standard throw pillows securely.',
    timestamp: '1 day ago',
    likes: 95,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-6',
    author: FATIMA_AUTHOR,
    title: 'KMM Handheld Car Vacuum Cleaner and High-Power Cordless Air Duster',
    category: 'electronic',
    rating: 4.0,
    reviewsCount: 2890,
    prime: true,
    tag: 'Hot Deal',
    imageUrl: '/image/post%206.jpg',
    affiliateLink: 'https://link.amazon/B0dGzvApM',
    reviewText: 'Compact, portable 2-in-1 car vacuum and blower duster built for tight corners, air vents, and car cup holders. Impressive suction easily removes dirt, dust, and stubborn pet hair.',
    timestamp: '1 day ago',
    likes: 138,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-7',
    author: FATIMA_AUTHOR,
    title: "PULI Women's Pashmina Shawl Wrap, Large Bridal Evening & Winter Scarf",
    category: 'womens-fashion',
    rating: 4.5,
    reviewsCount: 7120,
    prime: true,
    tag: 'Trending',
    imageUrl: '/image/post%207.jpg',
    affiliateLink: 'https://link.amazon/B09YOneKg',
    reviewText: 'Luxuriously thick, buttery soft wrap with a cashmere-like feel. Extremely versatile for evening weddings, casual cool-weather layering, or keeping warm during chilly flights.',
    timestamp: '2 days ago',
    likes: 194,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-8',
    author: FATIMA_AUTHOR,
    title: 'Large Gold Framed 3-Piece Abstract Wave Wall Art Set for Living Room',
    category: 'home-kitchen',
    rating: 4.8,
    reviewsCount: 1870,
    prime: true,
    tag: 'Top Pick',
    imageUrl: '/image/post%208.jpg',
    affiliateLink: 'https://link.amazon/B02FgazPZ',
    reviewText: 'Stunning 3-piece framed wave triptych that creates an immediate gallery-grade focal point above living room sofas or headboards. Rich golden tones catch lighting with upscale modern elegance.',
    timestamp: '2 days ago',
    likes: 248,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-9',
    author: FATIMA_AUTHOR,
    title: 'Blue Gold Ocean Abstract Canvas Wall Art Decor (20" x 40" Horizontal Print)',
    category: 'home-kitchen',
    rating: 4.6,
    reviewsCount: 3450,
    prime: true,
    tag: 'Top Pick',
    imageUrl: '/image/post%209.jpg',
    affiliateLink: 'https://link.amazon/B0hATrk47',
    reviewText: 'Dramatic, swirling brushstrokes of ocean deep blues and shimmering gold accents. A bold statement piece designed to bring warmth and sophistication to contemporary living rooms.',
    timestamp: '2 days ago',
    likes: 172,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-10',
    author: FATIMA_AUTHOR,
    title: 'Sony WH-1000XM5 Premium Noise Cancelling Wireless Headphones (Smoky Pink)',
    category: 'electronic',
    rating: 4.2,
    reviewsCount: 16800,
    prime: true,
    tag: 'Hot Deal',
    imageUrl: '/image/post%2010.jpg',
    affiliateLink: 'https://link.amazon/B01x6QHZ7',
    reviewText: 'Flagship active noise cancellation featuring an ultra-comfortable lightweight headband, distinctive smoky pink finish, 30-hour battery life, and crystal-clear hands-free microphone quality.',
    timestamp: '3 days ago',
    likes: 456,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-11',
    author: FATIMA_AUTHOR,
    title: 'Ninja AF101 Air Fryer, 4-Quart Capacity, 4-in-1 Ceramic Coated Nonstick Basket',
    category: 'home-kitchen',
    rating: 4.7,
    reviewsCount: 52000,
    prime: true,
    tag: 'Best Value',
    imageUrl: '/image/post%2011.jpg',
    affiliateLink: 'https://link.amazon/B0aIjDkX2',
    reviewText: 'Cuts cooking times in half while delivering crisp, golden results with up to 75% less fat than deep frying. The nonstick ceramic basket cleans effortlessly in seconds.',
    timestamp: '3 days ago',
    likes: 362,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-12',
    author: YAHYA_AUTHOR,
    title: 'Jersey Pashmina Shawl Wraps for Women | USA-Made Travel Blanket Scarf',
    category: 'womens-fashion',
    rating: 4.6,
    reviewsCount: 2980,
    prime: true,
    tag: 'Trending',
    imageUrl: '/image/post%2012.jpg',
    affiliateLink: 'https://link.amazon/B024XvEdS',
    reviewText: 'Beloved by frequent travelers for its buttery softness and versatility. Rolls up compact enough for small totes, yet unfolds generously to keep you warm on chilly airplane flights.',
    timestamp: '4 days ago',
    likes: 145,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-13',
    author: YAHYA_AUTHOR,
    title: 'Android 16 Tablet with Detachable Keyboard, 10.1" AI Screen, 32GB RAM, 256GB',
    category: 'electronic',
    rating: 4.4,
    reviewsCount: 4500,
    prime: true,
    tag: 'Hot Deal',
    imageUrl: '/image/post%2013.jpg',
    affiliateLink: 'https://link.amazon/B077iSmgH',
    reviewText: 'High-value 2-in-1 productivity package featuring an expansive 10.1-inch IPS display, responsive keyboard bundle, generous 256GB storage, and zero-lag streaming performance.',
    timestamp: '4 days ago',
    likes: 230,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-14',
    author: YAHYA_AUTHOR,
    title: 'Flagship 15.6" Business Laptop Computer, 16GB RAM, 512GB Fast SSD, Intel Core i5',
    category: 'electronic',
    rating: 4.4,
    reviewsCount: 3890,
    prime: true,
    tag: 'Best Value',
    imageUrl: '/image/post%2014.jpg',
    affiliateLink: 'https://link.amazon/B012oMI9x',
    reviewText: 'Engineered for smooth everyday business workflows, multitasking, and browsing. Offers 16GB memory, 512GB SSD storage, an ergonomic keyboard, and anti-glare screen for long work sessions.',
    timestamp: '5 days ago',
    likes: 185,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-15',
    author: YAHYA_AUTHOR,
    title: 'Desktop Computer Bundle with 21.5" FHD Monitor Set, Intel Core i5-6500 3.2GHz',
    category: 'electronic',
    rating: 3.9,
    reviewsCount: 1650,
    prime: true,
    tag: 'Best Value',
    imageUrl: '/image/post%2015.jpg',
    affiliateLink: 'https://link.amazon/B00CyKQpG',
    reviewText: 'Complete desktop bundle including a crisp 21.5-inch 1080p monitor. Reliable computing power tailored for home office productivity, school assignments, and casual entertainment.',
    timestamp: '5 days ago',
    likes: 124,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-16',
    author: YAHYA_AUTHOR,
    title: '24" All-in-One Desktop Computer, Intel i5 CPU up to 3.3GHz, 16GB RAM, 256GB SSD',
    category: 'electronic',
    rating: 3.7,
    reviewsCount: 1420,
    prime: true,
    tag: 'Best Value',
    imageUrl: '/image/post%2016.jpg',
    affiliateLink: 'https://link.amazon/B05ZiAJEp',
    reviewText: 'Space-saving all-in-one design with a slim-bezel 24-inch screen, rapid 256GB SSD boot speeds, and 16GB memory. Ready to use immediately right out of the box.',
    timestamp: '6 days ago',
    likes: 138,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-17',
    author: FATIMA_AUTHOR,
    title: 'TATCHA Indigo Overnight Repair, Redness-Reducing Barrier Cream',
    category: 'womens-fashion',
    rating: 4.6,
    reviewsCount: 2850,
    prime: true,
    tag: 'Top Pick',
    imageUrl: '/image/post%2017.jpg',
    affiliateLink: 'https://link.amazon/B087Ued7D',
    reviewText: 'Customers find this skin cream effective and appreciate its moisturizing properties, particularly how it keeps skin soft during harsh winters and helps with cold and dry conditions. They describe the texture as luxurious, feeling like butter on the skin, and like its extremely mild scent.',
    timestamp: '6 days ago',
    likes: 165,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-18',
    author: FATIMA_AUTHOR,
    title: "Kiehl's - Ultra Facial Cream Daily Moisturizer with 4.5% Squalene",
    category: 'womens-fashion',
    rating: 4.7,
    reviewsCount: 5400,
    prime: true,
    tag: 'Best Value',
    imageUrl: '/image/post%2018.jpg',
    affiliateLink: 'https://link.amazon/B09TywcYj',
    reviewText: 'Customers find this moisturizer effective and deeply hydrating, with a smooth texture that absorbs quickly without leaving a greasy residue. They appreciate that it is unscented, lightweight, and gentle on sensitive skin.',
    timestamp: '1 week ago',
    likes: 215,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-19',
    author: FATIMA_AUTHOR,
    title: 'Women’s Silk Pajamas Floral Button Up Long Sleeve Satin Pj Sets',
    category: 'womens-fashion',
    rating: 4.5,
    reviewsCount: 3200,
    prime: true,
    tag: 'Trending',
    imageUrl: '/image/post%2019.jpg',
    affiliateLink: 'https://link.amazon/B0gqOgc7I',
    reviewText: 'Silky, soft satin with a beautiful floral pattern and classic button-down long sleeves. The fit is true to size, comfortable for lounging or sleeping, and washes and dries beautifully in the dryer.',
    timestamp: '1 week ago',
    likes: 186,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-20',
    author: YAHYA_AUTHOR,
    title: 'Simple Modern Travel Coffee Mug with Lid',
    category: 'home-kitchen',
    rating: 4.7,
    reviewsCount: 28400,
    prime: true,
    tag: 'Best Value',
    imageUrl: '/image/post%2020.jpg',
    affiliateLink: 'https://link.amazon/B08k2EkgK',
    reviewText: 'Keeps drinks hot or ice-cold for hours, 100% leak-proof, and fits smoothly in standard car cup holders. Durable, easy to hold, and dishwasher safe for effortless daily cleaning.',
    timestamp: '1 week ago',
    likes: 228,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-21',
    author: YAHYA_AUTHOR,
    title: 'DUMOS 64"x21" Arched Full Length Mirror with Stand',
    category: 'home-kitchen',
    rating: 4.7,
    reviewsCount: 4150,
    prime: true,
    tag: 'Trending',
    imageUrl: '/image/post%2021.jpg',
    affiliateLink: 'https://link.amazon/B08ELEcBZ',
    reviewText: 'Full-length arched body mirror featuring a solid aluminum alloy frame, crystal-clear distortion-free HD reflection, and versatile sturdy standing or wall-leaning setup.',
    timestamp: '10 days ago',
    likes: 265,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-22',
    author: YAHYA_AUTHOR,
    title: 'Ring Floodlight Cam 2K (Newest Model), Wide-Angle Outdoor Security Camera, White',
    category: 'home-kitchen',
    rating: 4.6,
    reviewsCount: 12400,
    prime: true,
    tag: 'Hot Deal',
    imageUrl: '/image/post%2022.jpg',
    affiliateLink: 'https://link.amazon/B09Vl8gpU',
    reviewText: "Customers praise the floodlight cam's picture-perfect 2K video quality, adjustable ultra-bright illumination, reliable motion alerts, and two-way talk for home security.",
    timestamp: '10 days ago',
    likes: 284,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-23',
    author: FATIMA_AUTHOR,
    title: "DREAM PAIRS Women's Pumps Kitten Slingback Low Closed Pointed Toe Heels",
    category: 'womens-fashion',
    rating: 4.0,
    reviewsCount: 2150,
    prime: true,
    tag: 'Top Pick',
    imageUrl: '/image/post%2023.jpg',
    affiliateLink: 'https://link.amazon/B0hqfdwbw',
    reviewText: 'Incredibly chic and comfortable kitten heel slingbacks with a glossy pointed toe finish. True to size, versatile for office wear or evening events, and easy to walk in all day.',
    timestamp: '11 days ago',
    likes: 175,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-24',
    author: FATIMA_AUTHOR,
    title: 'SUUKSESS Cashmere Blend Turtleneck Sweaters Long Sleeve Pullover Tops',
    category: 'womens-fashion',
    rating: 4.2,
    reviewsCount: 3890,
    prime: true,
    tag: 'Hot Deal',
    imageUrl: '/image/post%2024.jpg',
    affiliateLink: 'https://link.amazon/B01Tnd7gF',
    reviewText: 'Luxuriously soft and lightweight cashmere-blend knit with a flattering turtleneck cut. Breathable warmth for chilly weather, rich color retention, and high-end feel at an affordable price.',
    timestamp: '11 days ago',
    likes: 230,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-25',
    author: FATIMA_AUTHOR,
    title: "Women's Slip-On Penny Loafers Soft Dress Flats Walking Shoes",
    category: 'womens-fashion',
    rating: 4.3,
    reviewsCount: 1980,
    prime: true,
    tag: 'Trending',
    imageUrl: '/image/post%2025.jpg',
    affiliateLink: 'https://link.amazon/B0cdmq8aD',
    reviewText: 'Comfortable slip-on penny loafers offering plush cushioned arch support and a true-to-size fit. Lightweight, breathable, and pairs effortlessly with jeans, slacks, or dresses.',
    timestamp: '12 days ago',
    likes: 162,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-26',
    author: FATIMA_AUTHOR,
    title: 'Bolerose Formal Puff Sleeve Satin Bolero Shrug Jacket',
    category: 'womens-fashion',
    rating: 4.1,
    reviewsCount: 1420,
    prime: true,
    tag: 'Best Value',
    imageUrl: '/image/post%2026.jpg',
    affiliateLink: 'https://link.amazon/B0aHBRGhk',
    reviewText: 'Elegantly tailored puff-sleeve satin bolero shrug with a rich sheen and tailored drape. Pairs beautifully over evening gowns and bridesmaid or wedding dresses with true-to-size fit.',
    timestamp: '12 days ago',
    likes: 148,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-27',
    author: FATIMA_AUTHOR,
    title: 'Dreamsoft Travel Scarf, Wrap and Shawl for Women, 100% Organic Cotton',
    category: 'womens-fashion',
    rating: 4.5,
    reviewsCount: 2760,
    prime: true,
    tag: 'Hot Deal',
    imageUrl: '/image/post%2027.jpg',
    affiliateLink: 'https://link.amazon/B0bO6xi5h',
    reviewText: 'Ultra-soft, breathable organic cotton wrap that functions seamlessly as a travel scarf, shawl, or lightweight airplane blanket. Packs easily in carry-ons and washes well in the machine.',
    timestamp: '2 weeks ago',
    likes: 215,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-28',
    author: YAHYA_AUTHOR,
    title: "Men's Genuine Leather Suede Belt Casual Dress Belt for Jeans Pants",
    category: 'mens-fashion',
    rating: 5.0,
    reviewsCount: 1240,
    prime: true,
    tag: 'Top Pick',
    imageUrl: '/image/post%2028.jpg',
    affiliateLink: 'https://link.amazon/B000qzvIq',
    reviewText: "Perfect for everyday casual wear — pairs great with jeans, chinos, and loafers. Feels comfortable, lightweight, and stylish for office-casual to weekend outfits. The light beige lining and slim width give it a modern, polished look.",
    timestamp: '1 day ago',
    likes: 94,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-29',
    author: YAHYA_AUTHOR,
    title: 'COZIA Merino Wool Socks for Men & Women Casual Warm Winter Cozy Thermal Socks',
    category: 'mens-fashion',
    rating: 4.6,
    reviewsCount: 870,
    prime: false,
    tag: 'Hot Deal',
    imageUrl: '/image/post%2029.jpg',
    affiliateLink: 'https://link.amazon/B09dckfeH',
    reviewText: 'Great balance of warmth, comfort, and durability. Medium-thickness merino wool handles moisture beautifully — no damp or clammy feel. Stays up all day without cutting into calves, holds shape after multiple washes.',
    timestamp: '2 days ago',
    likes: 77,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-30',
    author: YAHYA_AUTHOR,
    title: "Amazon Essentials Men's Full-Zip Fleece Hoodie Sweatshirt",
    category: 'mens-fashion',
    rating: 4.5,
    reviewsCount: 3200,
    prime: false,
    tag: 'Top Pick',
    imageUrl: '/image/post%2030.jpg',
    affiliateLink: 'https://link.amazon/B0hgx1Y8q',
    reviewText: 'Soft, warm, and unbeatable at this price. Works equally well for the office or casual home wear. Lightweight and comfortable material that layers perfectly without feeling bulky.',
    timestamp: '3 days ago',
    likes: 132,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-31',
    author: YAHYA_AUTHOR,
    title: "Amazon Essentials Men's Regular-Fit Long Sleeve Oxford Shirt, 100% Cotton",
    category: 'mens-fashion',
    rating: 4.4,
    reviewsCount: 5600,
    prime: false,
    tag: 'Best Value',
    imageUrl: '/image/post%2031.jpg',
    affiliateLink: 'https://link.amazon/B00LyWNMi',
    reviewText: 'Well-made 100% cotton Oxford shirt with a warm, rustic feel that looks far more expensive than its price. Sturdy buttons, durable finish, and a classic fit that works for casual or smart-casual occasions.',
    timestamp: '4 days ago',
    likes: 109,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-32',
    author: YAHYA_AUTHOR,
    title: 'YASONIC Shower Caddy Adhesive, Rustproof Shower Shelves for Inside Shower',
    category: 'home-kitchen',
    rating: 4.6,
    reviewsCount: 1890,
    prime: false,
    tag: 'Trending',
    imageUrl: '/image/post%2032.jpg',
    affiliateLink: 'https://link.amazon/B0gVy52gN',
    reviewText: 'Super sturdy, no-drill adhesive shower caddy that holds a full load of bottles without budging. Sleek matte black finish keeps the bathroom looking organized and stylish. Easy to install and great value.',
    timestamp: '5 days ago',
    likes: 86,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-33',
    author: FATIMA_AUTHOR,
    title: 'Klever Kits DIY 3D Moon Night Light — Paint Your Own Moon Lamp for Kids 6–12',
    category: 'girls-fashion',
    rating: 4.6,
    reviewsCount: 740,
    prime: false,
    tag: 'Hot Deal',
    imageUrl: '/image/post%2033.jpg',
    affiliateLink: 'https://link.amazon/B0i0DRrnY',
    reviewText: "Kids absolutely love painting their own personalized moon lamp! Sturdy texture, easy to paint, and the metallic color set is a bonus. The well-crafted stand and perfect nightlight size make it safe and adorable for all ages.",
    timestamp: '6 days ago',
    likes: 61,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-34',
    author: YAHYA_AUTHOR,
    title: "Amazon Essentials Boys and Toddlers' Soft Fleece Zip-Up Hoodie Sweatshirt",
    category: 'boys-fashion',
    rating: 4.6,
    reviewsCount: 4100,
    prime: false,
    tag: 'Top Pick',
    imageUrl: '/image/post%2034.jpg',
    affiliateLink: 'https://link.amazon/B09sGHQxV',
    reviewText: 'Soft, thick, and cozy fleece hoodie that runs true to size with a comfortable loose fit. Sturdy zipper, warm cotton material, and an unbeatable price — a wardrobe essential for boys of all ages.',
    timestamp: '1 week ago',
    likes: 55,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-35',
    author: YAHYA_AUTHOR,
    title: 'Genuine Suede Kids Toddler Clogs Cork Footbed Boys Girls Mules',
    category: 'boys-fashion',
    rating: 4.5,
    reviewsCount: 980,
    prime: false,
    tag: 'Top Pick',
    imageUrl: '/image/post%2035.jpg',
    affiliateLink: 'https://link.amazon/B00uQQvou',
    reviewText: 'Great quality genuine suede clogs with a comfortable cork footbed at an amazing price. Easy slip-on design, pretty colors, and versatile enough for boys and girls. Perfect fit and very easy to wear.',
    timestamp: '1 week ago',
    likes: 48,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-36',
    author: FATIMA_AUTHOR,
    title: '2 in 1 Oil Sprayer, Oil Sprayer for Kitchen Cooking, 470ml Oil Spray Bottle for Home',
    category: 'home-kitchen',
    rating: 4.4,
    reviewsCount: 1250,
    prime: false,
    tag: 'Best Value',
    imageUrl: '/image/post%2036.jpg',
    affiliateLink: 'https://link.amazon/B0dmuFNoJ',
    reviewText: "Great kitchen convenience! Love this oil sprayer. Works great and you get to use favorite olive oil in spray or easily pourable. The pump works perfectly, it's super easy to clean, and it looks great on your counter. Great price and totally worth it!",
    timestamp: '1 day ago',
    likes: 67,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-37',
    author: YAHYA_AUTHOR,
    title: "Washable Area Rugs — Stain & Water-Resistant Non-Slip, Vintage Tribal Area Rugs (Rust, 5' x 7')",
    category: 'home-kitchen',
    rating: 4.4,
    reviewsCount: 890,
    prime: false,
    tag: 'Hot Deal',
    imageUrl: '/image/post%2037.jpg',
    affiliateLink: 'https://link.amazon/B0ak5LnP5',
    reviewText: 'Beautiful vintage tribal print area rug that is completely machine washable, stain-resistant, and non-slip. Soft underfoot, lays flat without curling, and holds up wonderfully to daily traffic and spills.',
    timestamp: '2 days ago',
    likes: 82,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-38',
    author: FATIMA_AUTHOR,
    title: '10.1" Wi-Fi Digital Picture Frame with Frameo App, Gifts for Mom & Grandma',
    category: 'electronic',
    rating: 4.6,
    reviewsCount: 3120,
    prime: false,
    tag: 'Hot Deal',
    imageUrl: '/image/post%2038.jpg',
    affiliateLink: 'https://link.amazon/B0hHBNVMp',
    reviewText: 'Absolutely LOVE Frameo picture frames. Great gift for Mom. They’re a great size, easy to use and connect over long distances. The display is bright and detailed. It’s very easy to connect using different devices and have good storage space. It is user friendly.',
    timestamp: '2 days ago',
    likes: 94,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-39',
    author: YAHYA_AUTHOR,
    title: 'Android 16 Tablet 11 Inch, Octa‑Core, 20GB RAM+128GB ROM, 1TB Expandable, Gray',
    category: 'electronic',
    rating: 4.3,
    reviewsCount: 1650,
    prime: false,
    tag: 'Hot Deal',
    imageUrl: '/image/post%2039.jpg',
    affiliateLink: 'https://link.amazon/B00cMuVjn',
    reviewText: 'Great tablet with good battery life and plenty of storage space. Smooth and responsive touchscreen. Excellent 10-inch screen size, making it perfect for everyday use. It looks great and easy to use. Useful for organizing things, browsing, watching videos, and getting everyday tasks done. Definitely a great choice!',
    timestamp: '3 days ago',
    likes: 71,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-40',
    author: YAHYA_AUTHOR,
    title: 'Portable Charger Slim 10000mAh Power Bank, 22.5W USB-C Fast Charging Battery Pack (Black)',
    category: 'electronic',
    rating: 4.3,
    reviewsCount: 2840,
    prime: true,
    tag: 'Best Value',
    imageUrl: '/image/post%2040.jpg',
    affiliateLink: 'https://link.amazon/B001XfVHk',
    reviewText: "Customers find the power bank to be a great portable unit that's easy to carry, with good battery life that displays remaining power levels. They consider it good value for money and appreciate its quick charging speed.",
    timestamp: '4 days ago',
    likes: 85,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-41',
    author: YAHYA_AUTHOR,
    title: 'AOZITA 17oz Glass Olive Oil Dispenser Bottle',
    category: 'home-kitchen',
    rating: 4.7,
    reviewsCount: 3890,
    prime: false,
    tag: 'Trending',
    imageUrl: '/image/post%2041.jpg',
    affiliateLink: 'https://link.amazon/B0c1eu8Ch',
    reviewText: 'Love this olive oil bottle — such a kitchen game-changer! Super easy one-hand flip top, no leaks or drips, and the 17oz size lasts for days. Comes with extra spouts, sturdy, versatile, and great value. Highly recommend!',
    timestamp: '1 day ago',
    likes: 74,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-42',
    author: FATIMA_AUTHOR,
    title: 'Korean Skin Care Set with Rice, 5-Step Facial Kit for Women',
    category: 'womens-fashion',
    rating: 4.7,
    reviewsCount: 1420,
    prime: false,
    tag: 'Top Pick',
    imageUrl: '/image/post%2042.jpg',
    affiliateLink: 'https://link.amazon/B01ELeTOp',
    reviewText: 'Absolutely in love with this Rice Skincare Set! Super hydrating, brightening & gentle on skin. Left skin so smooth, hydrated and glowing. Gentle, nourishing, and smells amazing — skin feels soft like rice milk! Highly recommend for that radiant glass-skin look.',
    timestamp: '1 day ago',
    likes: 89,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-43',
    author: FATIMA_AUTHOR,
    title: "WIHOLL Women's Cozy Sweaters Mock Neck Tops Fall Outfits for Women",
    category: 'womens-fashion',
    rating: 4.3,
    reviewsCount: 2150,
    prime: false,
    tag: 'Hot Deal',
    imageUrl: '/image/post%2043.jpg',
    affiliateLink: 'https://link.amazon/B00xtKv1A',
    reviewText: "Absolutely LOVE this sweater! Perfect sweater for winter. It's super soft and cozy, keeping you wonderfully warm. Stylish, comfortable, lightweight at a decent price. Looks great with jeans, flattering fit, cozy knit, and beautiful color. Highly recommend!",
    timestamp: '2 days ago',
    likes: 62,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-44',
    author: YAHYA_AUTHOR,
    title: 'Keurig K-Express Single Serve K-Cup Pod Coffee Maker, Evergreen',
    category: 'home-kitchen',
    rating: 4.3,
    reviewsCount: 5200,
    prime: true,
    tag: 'Hot Deal',
    imageUrl: '/image/post%2044.jpg',
    affiliateLink: 'https://link.amazon/B0hEVLOmf',
    reviewText: "Customers find the coffee maker easy to use and appreciate its quick brewing time, noting it starts almost immediately after pressing the button. The compact size is perfect for one person without taking up counter space, making it ideal for small kitchens and offices.",
    timestamp: '2 days ago',
    likes: 95,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-45',
    author: YAHYA_AUTHOR,
    title: 'Hamilton Beach Power Elite Blender for Smoothies with Wave Action System',
    category: 'home-kitchen',
    rating: 4.2,
    reviewsCount: 3670,
    prime: true,
    tag: 'Top Pick',
    imageUrl: '/image/post%2045.jpg',
    affiliateLink: 'https://link.amazon/B0aJHXwC3',
    reviewText: 'So easy to use and pour, even on sleepy mornings. It crushes frozen fruit and ice into the smoothest smoothies, and I love that the pitcher is glass, not plastic. Smart, versatile, and perfect for my small kitchen!',
    timestamp: '3 days ago',
    likes: 81,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-46',
    author: YAHYA_AUTHOR,
    title: 'Hamilton Beach Compact Gooseneck Kettle, 0.6 liter/20 oz. capacity',
    category: 'home-kitchen',
    rating: 4.2,
    reviewsCount: 1890,
    prime: true,
    tag: 'Top Pick',
    imageUrl: '/image/post%2046.jpg',
    affiliateLink: 'https://link.amazon/B0iZoBUbl',
    reviewText: 'Heats water quickly and the precision gooseneck spout gives the perfect controlled pour for pour-over coffee and tea. Compact 0.6L footprint that looks sleek on the counter without taking up space.',
    timestamp: '3 days ago',
    likes: 68,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-47',
    author: FATIMA_AUTHOR,
    title: 'Toddler Sweatshirt Baby Boys Girls Crew Neck Fleece Pullover Shirts',
    category: 'girls-fashion',
    rating: 4.5,
    reviewsCount: 940,
    prime: false,
    tag: 'Top Pick',
    imageUrl: '/image/post%2047.jpg',
    affiliateLink: 'https://link.amazon/B04wPKlnV',
    reviewText: 'So soft, sunny, and perfect! The fabric is super soft and cozy, the round neckline is gentle on skin, and the ribbed cuffs and hem keep it in perfect shape. Great quality, no fading after wash, and goes with jeans, leggings, and skirts. Kid loves wearing it!',
    timestamp: '4 days ago',
    likes: 54,
    hasLiked: false,
    comments: []
  },
  {
    id: 'deal-48',
    author: FATIMA_AUTHOR,
    title: '2 in 1 Face Massager Golden Facial Electric 3D Roller and T Shape Arm Eye Nose Massager',
    category: 'womens-fashion',
    rating: 4.3,
    reviewsCount: 1620,
    prime: false,
    tag: 'Best Value',
    imageUrl: '/image/post%2048.jpg',
    affiliateLink: 'https://link.amazon/B09kV47Qr',
    reviewText: '2-in-1 set is true luxury meets self-care. The T-Bar feels incredibly soothing — it instantly de-puffs and helps skincare absorb beautifully. The 3D Y-Roller is absolute favorite for sculpting the jawline and cheekbones. It glides so smoothly, never pulls the skin, and feels deeply relaxing. The gold design is stunning and lightweight, smart, pretty, and effective — my skin looks fresher, calmer, and more lifted.',
    timestamp: '4 days ago',
    likes: 88,
    hasLiked: false,
    comments: []
  }
];

if (typeof window !== 'undefined') {
  window.INITIAL_DEALS = INITIAL_DEALS;
  window.CATEGORIES = CATEGORIES;
  window.HERO_CONFIG = HERO_CONFIG;
}


