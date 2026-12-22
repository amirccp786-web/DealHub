/**
 * DealHub - Main Application Logic
 * Modular Vanilla JavaScript Architecture with LocalStorage Persistence
 */

// -------------------------------------------------------------
// 0. INLINE LIGHTWEIGHT SVG ICONS & HTML ESCAPING
// -------------------------------------------------------------
const ICON_PATHS = {
  'sparkles': '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
  'sparkle': '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  'laptop': '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
  'utensils': '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  'heart-pulse': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  'shirt': '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
  'watch': '<circle cx="12" cy="12" r="6"/><polyline points="12 10 12 12 13 13"/><path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05"/><path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05"/>',
  'compass': '<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/><circle cx="12" cy="12" r="10"/>',
  'tag': '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
  'more-horizontal': '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  'copy': '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  'share-2': '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
  'maximize-2': '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>',
  'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  'heart': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  'share': '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/>',
  'send': '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'search-x': '<path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  'check-circle': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'
};

function renderIcon(name, className = 'w-4 h-4') {
  const paths = ICON_PATHS[name] || ICON_PATHS['tag'];
  return `<svg aria-hidden="true" class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// -------------------------------------------------------------
// 1. STATE & STORAGE MANAGEMENT
// -------------------------------------------------------------
class DealStore {
  constructor() {
    this.STORAGE_KEY = 'dealhub_deals_v15';
    this.THEME_KEY = 'dealhub_theme';
    this.REGION_KEY = 'dealhub_region';
    this.deals = this.loadDeals();
    const params = typeof window !== 'undefined' && window.location && window.location.search
      ? new URLSearchParams(window.location.search)
      : new URLSearchParams();
    const urlCat = params.get('category');
    const validCat = typeof CATEGORIES !== 'undefined' && CATEGORIES.some(c => c.id === urlCat) ? urlCat : 'all';
    this.currentCategory = validCat;
    this.searchQuery = (params.get('q') || '').trim();
    this.currentFilter = 'all'; // all, prime, brand-deals
    this.currentSort = 'featured'; // featured, newest
    this.currentRegion = localStorage.getItem(this.REGION_KEY) || 'US';
    this.theme = localStorage.getItem(this.THEME_KEY) || 'light';
  }

  loadDeals() {
    const BACKUP_KEY = 'dealhub_user_posts_backup';
    const KNOWN_KEYS = [
      'dealhub_deals_v15',
      'dealhub_deals_v14',
      'dealhub_deals_v13',
      'dealhub_deals_v12',
      'dealhub_deals_v11',
      'dealhub_deals_v10',
      'dealhub_deals_v9',
      'dealhub_deals_v8',
      'dealhub_deals_v7',
      'dealhub_deals_v6',
      'dealhub_deals_v5',
      'dealhub_deals_v4',
      'dealhub_deals_v3',
      'dealhub_deals_v2',
      'dealhub_deals_v1',
      'dealhub_deals'
    ];

    const defaultDeals = (typeof INITIAL_DEALS !== 'undefined' && Array.isArray(INITIAL_DEALS))
      ? INITIAL_DEALS
      : ((typeof window !== 'undefined' && Array.isArray(window.INITIAL_DEALS)) ? window.INITIAL_DEALS : []);
    const defaultIds = new Set(defaultDeals.map(d => d.id));

    const userDealsMap = new Map();
    const cachedDefaultDealsMap = new Map();

    const processStoredArray = (arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach(deal => {
        if (!deal || !deal.id) return;
        if (!defaultIds.has(deal.id)) {
          // Custom user-created post (not in standard INITIAL_DEALS)
          if (!userDealsMap.has(deal.id)) {
            userDealsMap.set(deal.id, deal);
          }
        } else {
          // Stored default post: keep latest cached state (likes, comments, etc.)
          if (!cachedDefaultDealsMap.has(deal.id)) {
            cachedDefaultDealsMap.set(deal.id, deal);
          }
        }
      });
    };

    // 1. Process primary storage key
    try {
      const primaryStored = localStorage.getItem(this.STORAGE_KEY);
      if (primaryStored) {
        processStoredArray(JSON.parse(primaryStored));
      }
    } catch (e) {
      console.warn('[DealHub] Primary storage read error', e);
    }

    // 2. Check persistent user posts backup
    try {
      const backup = localStorage.getItem(BACKUP_KEY);
      if (backup) {
        processStoredArray(JSON.parse(backup));
      }
    } catch (e) {
      console.warn('[DealHub] Backup read error', e);
    }

    // 3. Scan legacy keys in localStorage for user custom posts and saved interactions
    try {
      const allKeys = new Set(KNOWN_KEYS);
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && (k.startsWith('dealhub_deals') || k.includes('dealhub'))) {
          allKeys.add(k);
        }
      }

      allKeys.forEach(key => {
        if (key === this.STORAGE_KEY) return;
        try {
          const val = localStorage.getItem(key);
          if (val) {
            processStoredArray(JSON.parse(val));
          }
        } catch (err) {}
      });
    } catch (e) {}

    // 4. Merge default posts from js/data.js (deal-1 through deal-52):
    // Always load all default posts from data.js, incorporating any new posts (e.g. deal-28..deal-52)
    // and updated text/links/images, while preserving user interactions (likes, hasLiked, custom comments).
    const mergedDefaultDeals = defaultDeals.map(defDeal => {
      const cached = cachedDefaultDealsMap.get(defDeal.id);
      if (!cached) {
        // Brand new post from data.js
        return {
          ...defDeal,
          likes: typeof defDeal.likes === 'number' ? defDeal.likes : 0,
          hasLiked: Boolean(defDeal.hasLiked),
          comments: Array.isArray(defDeal.comments) ? [...defDeal.comments] : []
        };
      }

      // Existing default post: take fresh metadata from data.js, preserve user interactions
      const hasLiked = typeof cached.hasLiked === 'boolean' ? cached.hasLiked : Boolean(defDeal.hasLiked);
      
      let likes = typeof defDeal.likes === 'number' ? defDeal.likes : 0;
      if (typeof cached.likes === 'number') {
        if (hasLiked && !defDeal.hasLiked) {
          likes = Math.max(likes + 1, cached.likes);
        } else {
          likes = Math.max(likes, cached.likes);
        }
      }

      // Preserve any comments
      let comments = Array.isArray(defDeal.comments) ? [...defDeal.comments] : [];
      if (Array.isArray(cached.comments) && cached.comments.length > 0) {
        comments = cached.comments;
      }

      return {
        ...defDeal,
        likes,
        hasLiked,
        comments
      };
    });

    // 5. Prepend any user custom posts at the top of the feed
    const userPosts = Array.from(userDealsMap.values());
    const finalDeals = [...userPosts, ...mergedDefaultDeals];

    // 6. Sync back to current key and backup after initial paint to minimize main-thread TBT
    const syncStorage = () => {
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(finalDeals));
        if (userPosts.length > 0) {
          localStorage.setItem(BACKUP_KEY, JSON.stringify(userPosts));
        }
      } catch (e) {
        console.warn('[DealHub] Failed to sync merged deals to localStorage', e);
      }
    };
    if (typeof setTimeout === 'function') {
      setTimeout(syncStorage, 25);
    } else {
      syncStorage();
    }

    console.log(`[DealHub] Auto-merged deals: ${mergedDefaultDeals.length} default posts (deal-1 to deal-${mergedDefaultDeals.length}) + ${userPosts.length} custom posts.`);
    return finalDeals;
  }

  saveDeals() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.deals));
      const BACKUP_KEY = 'dealhub_user_posts_backup';
      const defaultDeals = (typeof INITIAL_DEALS !== 'undefined' && Array.isArray(INITIAL_DEALS))
        ? INITIAL_DEALS
        : ((typeof window !== 'undefined' && Array.isArray(window.INITIAL_DEALS)) ? window.INITIAL_DEALS : []);
      const initialIds = new Set(defaultDeals.map(d => d.id));
      const userOnly = this.deals.filter(d => !initialIds.has(d.id));
      localStorage.setItem(BACKUP_KEY, JSON.stringify(userOnly));
    } catch (e) {
      console.error('Failed to save deals to localStorage', e);
    }
  }

  addDeal(dealData) {
    const isFatima = dealData.trackingTag === 'fatimasstudios-20';
    const authorProfile = isFatima 
      ? (window.FATIMA_AUTHOR || {
          name: "Fatima's Studios",
          handle: '@fatimasstudios',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
          verified: true
        })
      : (window.YAHYA_AUTHOR || {
          name: 'Yahya Amir Anwer',
          handle: '@yahyaamir',
          avatar: '/Image.jpg',
          verified: true
        });

    const newDeal = {
      id: 'deal-' + Date.now(),
      author: authorProfile,
      title: dealData.title.trim(),
      category: dealData.category,
      rating: parseFloat(dealData.rating) || 5.0,
      reviewsCount: Math.floor(Math.random() * 4000) + 120,
      prime: dealData.prime !== false,
      tag: dealData.tag || 'Top Pick',
      imageUrl: (dealData.imageUrl && dealData.imageUrl.trim()) || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=80',
      isPromotion: Boolean(dealData.isPromotion),
      affiliateLink: this.formatAffiliateLink(dealData.affiliateLink, dealData.trackingTag),
      reviewText: (dealData.reviewText && dealData.reviewText.trim()) || 'Curated recommendation — verified product quality and buyer reviews on Amazon.',
      timestamp: 'Just now',
      likes: 1,
      hasLiked: true,
      comments: []
    };

    this.deals.unshift(newDeal);
    this.saveDeals();

    // Auto-persist directly to project file on disk if running on dev server
    if (window.location.protocol.startsWith('http')) {
      fetch('/api/save-deal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDeal)
      }).then(r => r.json()).then(res => {
        if (res?.success) {
          console.log('[DealHub] Deal permanently saved to data.js on disk!');
        }
      }).catch(() => {});
    }

    return newDeal;
  }

  formatAffiliateLink(url, customTag, targetRegion = null) {
    const trackingTag = customTag || window.AMAZON_TRACKING_ID || 'yahyaamir786-20';
    const region = targetRegion || this.currentRegion || 'US';
    const marketplace = window.AMAZON_MARKETPLACES?.[region] || { domain: 'amazon.com' };

    if (!url) return `https://www.${marketplace.domain}?tag=${trackingTag}`;
    let cleanUrl = url.trim();
    if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
      cleanUrl = 'https://' + cleanUrl;
    }
    // Dynamic International OneLink Geo-Routing
    if (marketplace.domain && marketplace.domain !== 'amazon.com') {
      cleanUrl = cleanUrl.replace(/amazon\.(com|co\.uk|de|fr|it|es|ca|com\.au|in|ae|nl|pl|se)/g, marketplace.domain);
    }
    if (cleanUrl.includes('tag=')) {
      cleanUrl = cleanUrl.replace(/tag=[^&]+/g, `tag=${trackingTag}`);
    } else {
      cleanUrl += (cleanUrl.includes('?') ? '&' : '?') + `tag=${trackingTag}`;
    }
    return cleanUrl;
  }

  toggleLike(dealId) {
    const deal = this.deals.find(d => d.id === dealId);
    if (!deal) return null;

    if (deal.hasLiked) {
      deal.likes = Math.max(0, deal.likes - 1);
      deal.hasLiked = false;
    } else {
      deal.likes += 1;
      deal.hasLiked = true;
    }
    this.saveDeals();
    return deal;
  }

  addComment(dealId, text) {
    const deal = this.deals.find(d => d.id === dealId);
    if (!deal || !text.trim()) return null;

    const newComment = {
      id: 'c-' + Date.now(),
      user: 'You',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      text: text.trim(),
      time: 'Just now'
    };

    if (!deal.comments) deal.comments = [];
    deal.comments.push(newComment);
    this.saveDeals();
    return newComment;
  }

  deleteDeal(dealId) {
    this.deals = this.deals.filter(d => d.id !== dealId);
    this.saveDeals();
  }

  resetDefaults(keepUserPosts = true) {
    const initialIds = new Set(INITIAL_DEALS.map(d => d.id));
    if (keepUserPosts) {
      const customDeals = this.deals.filter(d => !initialIds.has(d.id));
      this.deals = [...customDeals, ...INITIAL_DEALS];
    } else {
      this.deals = [...INITIAL_DEALS];
      try {
        localStorage.removeItem('dealhub_user_posts_backup');
      } catch (e) {}
    }
    this.saveDeals();
  }

  exportDealsJSON() {
    const jsonStr = JSON.stringify(this.deals, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dealhub-deals-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  importDealsJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (!Array.isArray(parsed)) throw new Error('File must contain an array of deals');
      const existingIds = new Set(this.deals.map(d => d.id));
      let count = 0;
      parsed.forEach(deal => {
        if (deal && deal.id && !existingIds.has(deal.id)) {
          this.deals.unshift(deal);
          existingIds.add(deal.id);
          count++;
        }
      });
      this.saveDeals();
      return count;
    } catch (e) {
      throw e;
    }
  }

  getDealAgeMinutes(deal) {
    const ts = (deal?.timestamp || '').toLowerCase().trim();
    if (!ts || ts === 'just now') return 0;
    const match = ts.match(/^(\d+)\s+(min|minute|hour|day|week|month)/);
    if (!match) return Number.MAX_SAFE_INTEGER;
    const val = parseInt(match[1], 10);
    const unit = match[2];
    if (unit.startsWith('min')) return val;
    if (unit.startsWith('hour')) return val * 60;
    if (unit.startsWith('day')) return val * 1440;
    if (unit.startsWith('week')) return val * 10080;
    if (unit.startsWith('month')) return val * 43200;
    return Number.MAX_SAFE_INTEGER;
  }

  getFilteredDeals() {
    const filtered = this.deals.filter(deal => {
      // Category filter
      if (this.currentCategory !== 'all' && deal.category !== this.currentCategory) {
        return false;
      }
      // Search query filter
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase();
        const matchesTitle = (deal.title || '').toLowerCase().includes(query);
        const matchesReview = (deal.reviewText || '').toLowerCase().includes(query);
        const matchesTag = deal.tag && deal.tag.toLowerCase().includes(query);
        const matchesCat = (deal.category || '').toLowerCase().includes(query);
        if (!matchesTitle && !matchesReview && !matchesTag && !matchesCat) {
          return false;
        }
      }
      // Sub-filter chips
      if (this.currentFilter === 'prime' && !deal.prime) return false;
      if (this.currentFilter === 'brand-deals' && deal.isPromotion !== true) return false;

      return true;
    });

    const indexed = filtered.map((deal, idx) => ({ deal, idx }));
    if (this.currentSort === 'newest') {
      indexed.sort((a, b) => {
        const ageDiff = this.getDealAgeMinutes(a.deal) - this.getDealAgeMinutes(b.deal);
        return ageDiff !== 0 ? ageDiff : a.idx - b.idx;
      });
    } else {
      // Featured: isPromotion === true items first, keeping feed order within each group
      indexed.sort((a, b) => {
        const promoDiff = (b.deal.isPromotion === true ? 1 : 0) - (a.deal.isPromotion === true ? 1 : 0);
        return promoDiff !== 0 ? promoDiff : a.idx - b.idx;
      });
    }

    return indexed.map(entry => entry.deal);
  }
}

// -------------------------------------------------------------
// 2. TOAST NOTIFICATION SERVICE
// -------------------------------------------------------------
const Toast = {
  container: null,

  init() {
    this.container = document.getElementById('toast-container');
  },

  show(message, type = 'success', duration = 3500) {
    if (!this.container) this.init();

    const toast = document.createElement('div');
    const iconName = type === 'success' ? 'check-circle' : type === 'error' ? 'alert-circle' : 'info';
    const bgClass = type === 'success' 
      ? 'bg-emerald-600 text-white' 
      : type === 'error' 
        ? 'bg-rose-600 text-white' 
        : 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900';

    toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl ${bgClass} toast-animate text-sm font-medium border border-white/10 z-50 transition-all`;
    toast.innerHTML = `
      ${renderIcon(iconName, 'w-5 h-5 flex-shrink-0')}
      <span class="flex-1">${escapeHtml(message)}</span>
      <button type="button" aria-label="Dismiss notification" class="opacity-80 hover:opacity-100 transition p-1" onclick="this.parentElement.remove()">
        ${renderIcon('x', 'w-4 h-4')}
      </button>
    `;

    this.container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-10px)';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
};

// -------------------------------------------------------------
// 3. UI CONTROLLER & RENDERER
// -------------------------------------------------------------
class DealHubUI {
  constructor(store) {
    this.store = store;
    this._renderToken = 0;
    this._batchTimer = null;
    this.initTheme();
    this.bindElements();
    if (this.store.searchQuery) {
      if (this.searchInput) this.searchInput.value = this.store.searchQuery;
      if (this.mobileSearchInput) this.mobileSearchInput.value = this.store.searchQuery;
      if (this.clearSearchBtn) this.clearSearchBtn.classList.remove('hidden');
    }
    this.renderCategoryNav();
    this.syncInitialHeroOrRender();
    this.renderSortControls();
    this.renderFeed();
    this.bindEvents();
  }

  syncInitialHeroOrRender() {
    if (
      this.heroSection &&
      this.heroSection.children.length > 0 &&
      this.store.currentCategory === 'all' &&
      this.store.currentFilter === 'all' &&
      this.store.currentRegion === 'US'
    ) {
      this.updateSEOMetadata('all');
      return;
    }
    this.renderHeroBanner();
  }

  initTheme() {
    const isDark = this.store.theme === 'dark' || 
      (!('dealhub_theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (isDark) {
      document.documentElement.classList.add('dark');
      this.store.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      this.store.theme = 'light';
    }
  }

  toggleTheme() {
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
      this.store.theme = 'light';
    } else {
      document.documentElement.classList.add('dark');
      this.store.theme = 'dark';
    }
    localStorage.setItem(this.store.THEME_KEY, this.store.theme);
    this.updateThemeIcons();
  }

  updateThemeIcons() {
    const isDark = document.documentElement.classList.contains('dark');
    const paths = ICON_PATHS[isDark ? 'sun' : 'moon'];
    document.querySelectorAll('.theme-toggle-icon').forEach(icon => {
      icon.innerHTML = paths;
    });
  }

  bindElements() {
    this.categoryNav = document.getElementById('category-nav');
    this.mobileCategoryNav = document.getElementById('mobile-category-nav');
    this.heroSection = document.getElementById('hero-section');
    this.feedContainer = document.getElementById('feed-container');
    this.searchInput = document.getElementById('search-input');
    this.mobileSearchInput = document.getElementById('mobile-search-input');
    this.clearSearchBtn = document.getElementById('clear-search-btn');
    this.dealsCountBadge = document.getElementById('deals-count-badge');
    this.sortFeaturedBtn = document.getElementById('feed-sort-featured');
    this.sortNewestBtn = document.getElementById('feed-sort-newest');
    
    // Lightbox Modal
    this.lightboxModal = document.getElementById('lightbox-modal');
    this.lightboxImg = document.getElementById('lightbox-image');
    this.lightboxTitle = document.getElementById('lightbox-title');
    this.lightboxLink = document.getElementById('lightbox-link');
    this.lightboxPrice = document.getElementById('lightbox-price');

    // Mobile Drawer
    this.mobileDrawer = document.getElementById('mobile-drawer');
    this.drawerBackdrop = document.getElementById('drawer-backdrop');
    this.mobileMenuBtn = document.getElementById('mobile-menu-btn');
    this.closeDrawerBtn = document.getElementById('close-drawer-btn');

    // Category Nav Scroll Buttons
    this.catScrollLeft = document.getElementById('cat-scroll-left');
    this.catScrollRight = document.getElementById('cat-scroll-right');

    // International Regional Marketplace Selectors
    this.regionStoreSelect = document.getElementById('region-store-select');
    this.mobileRegionStoreSelect = document.getElementById('mobile-region-store-select');
  }

  bindEvents() {
    // Regional Marketplace Change Handler
    const handleRegionChange = (e) => {
      const newRegion = e.target.value;
      this.store.currentRegion = newRegion;
      localStorage.setItem(this.store.REGION_KEY, newRegion);
      if (this.regionStoreSelect) this.regionStoreSelect.value = newRegion;
      if (this.mobileRegionStoreSelect) this.mobileRegionStoreSelect.value = newRegion;
      this.renderHeroBanner();
      this.renderFeed();
      const market = window.AMAZON_MARKETPLACES?.[newRegion];
      Toast.show(`Marketplace switched to ${market?.flag || ''} ${market?.name || newRegion} (${market?.domain || ''})`, 'info', 2500);
    };

    if (this.regionStoreSelect) {
      this.regionStoreSelect.value = this.store.currentRegion;
      this.regionStoreSelect.addEventListener('change', handleRegionChange);
    }
    if (this.mobileRegionStoreSelect) {
      this.mobileRegionStoreSelect.value = this.store.currentRegion;
      this.mobileRegionStoreSelect.addEventListener('change', handleRegionChange);
    }

    // Theme toggle buttons
    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => this.toggleTheme());
    });

    // Search inputs
    const handleSearch = (e) => {
      this.store.searchQuery = e.target.value.trim();
      if (this.clearSearchBtn) {
        this.clearSearchBtn.classList.toggle('hidden', !this.store.searchQuery);
      }
      this.renderFeed();
    };

    if (this.searchInput) {
      this.searchInput.addEventListener('input', handleSearch);
    }
    if (this.mobileSearchInput) {
      this.mobileSearchInput.addEventListener('input', (e) => {
        if (this.searchInput) this.searchInput.value = e.target.value;
        handleSearch(e);
      });
    }
    if (this.clearSearchBtn) {
      this.clearSearchBtn.addEventListener('click', () => {
        if (this.searchInput) this.searchInput.value = '';
        if (this.mobileSearchInput) this.mobileSearchInput.value = '';
        this.store.searchQuery = '';
        this.clearSearchBtn.classList.add('hidden');
        this.renderFeed();
      });
    }

    // Keyboard shortcut (Cmd/Ctrl + K to focus search)
    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        this.searchInput?.focus();
      }
      if (e.key === 'Escape') {
        this.closeLightbox();
        this.closeMobileDrawer();
      }
    });

    // Mobile drawer toggles
    this.mobileMenuBtn?.addEventListener('click', () => this.openMobileDrawer());
    this.closeDrawerBtn?.addEventListener('click', () => this.closeMobileDrawer());
    this.drawerBackdrop?.addEventListener('click', () => this.closeMobileDrawer());

    // Category Nav Scroll Buttons & Mouse Wheel
    this.catScrollLeft?.addEventListener('click', () => {
      this.categoryNav?.scrollBy({ left: -220, behavior: 'smooth' });
    });
    this.catScrollRight?.addEventListener('click', () => {
      this.categoryNav?.scrollBy({ left: 220, behavior: 'smooth' });
    });

    this.categoryNav?.addEventListener('wheel', (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        this.categoryNav.scrollLeft += e.deltaY;
      }
    }, { passive: false });

    this.categoryNav?.addEventListener('scroll', () => this.updateScrollButtons());
    window.addEventListener('resize', () => this.updateScrollButtons());
    window.addEventListener('popstate', () => {
      const params = new URLSearchParams(window.location.search || '');
      const urlCat = params.get('category');
      const validCat = CATEGORIES.some(c => c.id === urlCat) ? urlCat : 'all';
      this.store.currentCategory = validCat;
      this.store.searchQuery = (params.get('q') || '').trim();
      if (this.searchInput) this.searchInput.value = this.store.searchQuery;
      if (this.mobileSearchInput) this.mobileSearchInput.value = this.store.searchQuery;
      this.renderCategoryNav();
      this.renderHeroBanner();
      this.renderFeed();
    });

    // Data Management: Export Backup
    document.getElementById('export-data-btn')?.addEventListener('click', () => {
      this.store.exportDealsJSON();
      Toast.show('DealHub posts backup downloaded!', 'success');
    });

    // Data Management: Import Backup
    const importFileInput = document.getElementById('import-data-file');
    importFileInput?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const count = this.store.importDealsJSON(event.target.result);
          this.renderFeed();
          this.renderCategoryNav();
          Toast.show(`Successfully imported ${count} post(s)!`, 'success');
        } catch (err) {
          Toast.show('Failed to import backup: ' + err.message, 'error');
        }
        importFileInput.value = '';
      };
      reader.readAsText(file);
    });

    // Safe Reset Data button in footer (preserves user posts)
    document.getElementById('reset-data-btn')?.addEventListener('click', () => {
      const initialIds = new Set(INITIAL_DEALS.map(d => d.id));
      const hasCustom = this.store.deals.some(d => !initialIds.has(d.id));
      if (hasCustom) {
        if (confirm('Reset demo deals while KEEPING your custom posts? (Click OK to keep your posts, or Cancel to keep current state)')) {
          this.store.resetDefaults(true);
          this.renderFeed();
          Toast.show('Default deals refreshed (your custom posts were preserved!)', 'success');
        }
      } else {
        if (confirm('Reset deals back to initial default database?')) {
          this.store.resetDefaults(false);
          this.renderFeed();
          Toast.show('Database restored to default verified recommendations', 'info');
        }
      }
    });
  }

  // -------------------------------------------------------------
  // NAVIGATION & HERO
  // -------------------------------------------------------------
  renderCategoryNav() {
    const createNavHTML = (isMobile = false) => {
      return CATEGORIES.map(cat => {
        const isActive = this.store.currentCategory === cat.id;
        const count = cat.id === 'all' 
          ? this.store.deals.length 
          : this.store.deals.filter(d => d.category === cat.id).length;
        const href = cat.id === 'all' ? '/' : `/?category=${encodeURIComponent(cat.id)}`;

        if (isMobile) {
          return `
            <a 
              href="${href}"
              data-category="${cat.id}"
              ${isActive ? 'aria-current="page"' : ''}
              onclick="return window.dealHubApp.handleCategoryNavClick(event, '${cat.id}')"
              class="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                isActive 
                  ? 'bg-blue-700 text-white font-semibold shadow-sm' 
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }"
            >
              <span class="flex items-center gap-3">
                ${renderIcon(cat.icon, 'w-4 h-4')}
                <span>${cat.name}</span>
              </span>
              <span class="text-xs px-2 py-0.5 rounded-full ${isActive ? 'bg-white/25 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}">
                ${count}
              </span>
            </a>
          `;
        }

        return `
          <a 
            href="${href}"
            id="cat-tab-${cat.id}"
            data-category="${cat.id}"
            ${isActive ? 'aria-current="page"' : ''}
            onclick="return window.dealHubApp.handleCategoryNavClick(event, '${cat.id}')"
            class="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors duration-150 relative flex-shrink-0 ${
              isActive 
                ? 'bg-blue-700 text-white shadow-sm ring-2 ring-blue-500/30' 
                : 'text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80'
            }"
          >
            ${renderIcon(cat.icon, 'w-3.5 h-3.5 flex-shrink-0')}
            <span>${cat.name}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
              isActive ? 'bg-white/25 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }">
              ${count}
            </span>
          </a>
        `;
      }).join('');
    };

    if (this.categoryNav) {
      this.categoryNav.innerHTML = createNavHTML(false);
    }
    if (this.mobileCategoryNav) {
      this.mobileCategoryNav.innerHTML = createNavHTML(true);
    }
    setTimeout(() => this.updateScrollButtons(), 50);
  }

  handleCategoryNavClick(event, catId) {
    if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button === 1)) {
      return true;
    }
    if (event) event.preventDefault();
    this.setCategory(catId);
    return false;
  }

  handleSearchSubmit(event) {
    if (event) event.preventDefault();
    const val = (this.searchInput?.value || this.mobileSearchInput?.value || '').trim();
    this.store.searchQuery = val;
    if (this.clearSearchBtn) {
      this.clearSearchBtn.classList.toggle('hidden', !val);
    }
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      const url = new URL(window.location.href);
      if (val) url.searchParams.set('q', val);
      else url.searchParams.delete('q');
      window.history.replaceState({}, '', url.toString());
    }
    this.renderFeed();
    return false;
  }

  updateScrollButtons() {
    if (!this.categoryNav) return;
    const { scrollLeft, scrollWidth, clientWidth } = this.categoryNav;
    const hasOverflow = scrollWidth > clientWidth + 4;
    if (this.catScrollLeft) {
      this.catScrollLeft.classList.toggle('hidden', !hasOverflow || scrollLeft <= 10);
    }
    if (this.catScrollRight) {
      this.catScrollRight.classList.toggle('hidden', !hasOverflow || (scrollLeft + clientWidth >= scrollWidth - 10));
    }
  }

  setCategory(catId, updateHistory = true) {
    this.store.currentCategory = catId;
    this.store.currentFilter = 'all';
    if (updateHistory && typeof window !== 'undefined' && window.history?.pushState) {
      const url = new URL(window.location.href);
      if (catId === 'all') url.searchParams.delete('category');
      else url.searchParams.set('category', catId);
      window.history.pushState({}, '', url.toString());
    }
    this.renderCategoryNav();
    this.renderHeroBanner();
    this.renderFeed();
    this.closeMobileDrawer();
    document.getElementById(`cat-tab-${catId}`)?.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
  }

  setSubFilter(filterName) {
    this.store.currentFilter = filterName;
    this.renderHeroBanner();
    this.renderFeed();
  }

  setSort(sortName) {
    this.store.currentSort = sortName === 'newest' ? 'newest' : 'featured';
    this.renderSortControls();
    this.renderFeed();
  }

  renderSortControls() {
    const activeClasses = 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs';
    const inactiveClasses = 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white';
    const applyState = (btn, isActive) => {
      if (!btn) return;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      activeClasses.split(' ').forEach(c => btn.classList.toggle(c, isActive));
      inactiveClasses.split(' ').forEach(c => btn.classList.toggle(c, !isActive));
    };
    applyState(this.sortFeaturedBtn, this.store.currentSort === 'featured');
    applyState(this.sortNewestBtn, this.store.currentSort === 'newest');
  }

  renderHeroBanner() {
    if (!this.heroSection) return;
    const catId = this.store.currentCategory;
    const hero = HERO_CONFIG[catId] || HERO_CONFIG['all'];
    const seo = window.INTERNATIONAL_SEO_CONFIG?.[catId] || window.INTERNATIONAL_SEO_CONFIG?.['all'];

    this.updateSEOMetadata(catId);

    const filterChips = [
      { id: 'all', label: 'All Items' },
      { id: 'prime', label: '⚡ Prime Eligible' },
      { id: 'brand-deals', label: '✨ Brand Deals' }
    ];

    const currentMarket = window.AMAZON_MARKETPLACES?.[this.store.currentRegion] || { name: 'United States', flag: '🇺🇸', domain: 'amazon.com' };

    this.heroSection.innerHTML = `
      <div class="relative overflow-hidden rounded-2xl bg-gradient-to-r ${hero.gradient} text-white shadow-md p-6 sm:p-8 border border-white/10 min-h-[212px]">
        <!-- Subtle contrast scrim & decorative glow -->
        <div class="absolute inset-0 bg-slate-950/30 pointer-events-none"></div>
        <div class="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div class="absolute -left-10 -top-10 w-48 h-48 bg-black/10 rounded-full blur-xl pointer-events-none"></div>
        
        <div class="relative z-10 max-w-3xl">
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/45 backdrop-blur-md text-xs font-semibold tracking-wide text-white">
              <span>${hero.badge}</span>
              <span class="w-1 h-1 rounded-full bg-white/75" aria-hidden="true"></span>
              <span class="text-white">${hero.stats}</span>
            </span>
            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-950/55 backdrop-blur-md text-[11px] font-medium text-white">
              <span>${currentMarket.flag} Marketplace: ${currentMarket.domain}</span>
            </span>
          </div>

          <h1 class="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-2 text-white drop-shadow-sm">
            ${seo?.title ? seo.title.split('|')[0].trim() : hero.title}
          </h1>

          <p class="text-white/95 text-sm sm:text-base leading-relaxed mb-4 font-normal">
            ${seo?.description || hero.subtitle}
          </p>

          <!-- Quick Filter Pills -->
          <div class="flex flex-wrap items-center gap-2 pt-1 mb-4" role="group" aria-label="Filter deals">
            <span class="text-xs font-semibold text-white mr-1 hidden sm:inline">Filter:</span>
            ${filterChips.map(chip => `
              <button 
                type="button"
                aria-pressed="${this.store.currentFilter === chip.id ? 'true' : 'false'}"
                onclick="window.dealHubApp.setSubFilter('${chip.id}')"
                class="text-xs px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  this.store.currentFilter === chip.id
                    ? 'bg-white text-slate-950 shadow'
                    : 'bg-slate-950/45 hover:bg-slate-950/65 text-white border border-white/20'
                }"
              >
                ${chip.label}
              </button>
            `).join('')}
          </div>

          <!-- International Technical Specs & Regional Adapters Box -->
          ${seo?.regionalAdapters ? `
            <div class="pt-4 border-t border-white/25 grid grid-cols-1 md:grid-cols-3 gap-2.5 text-left text-xs">
              <div class="bg-slate-950/45 backdrop-blur-xs rounded-xl p-3 border border-white/15">
                <div class="flex items-center gap-1 font-bold text-white mb-1">
                  <span>🇺🇸 🇨🇦 North America</span>
                </div>
                <p class="text-[11px] text-white/95 leading-snug">${seo.regionalAdapters.us_ca}</p>
              </div>
              <div class="bg-slate-950/45 backdrop-blur-xs rounded-xl p-3 border border-white/15">
                <div class="flex items-center gap-1 font-bold text-white mb-1">
                  <span>🇬🇧 🇪🇺 UK &amp; Europe</span>
                </div>
                <p class="text-[11px] text-white/95 leading-snug">${seo.regionalAdapters.uk_eu}</p>
              </div>
              <div class="bg-slate-950/45 backdrop-blur-xs rounded-xl p-3 border border-white/15">
                <div class="flex items-center gap-1 font-bold text-white mb-1">
                  <span>🌏 Global / Tier 2 (IN, PK, ME)</span>
                </div>
                <p class="text-[11px] text-white/95 leading-snug">${seo.regionalAdapters.tier2}</p>
              </div>
            </div>
          ` : ''}

          <!-- Native European Search Queries -->
          ${seo?.euKeywords ? `
            <div class="mt-3 flex flex-wrap items-center gap-1 text-[10px] text-white">
              <span class="font-bold text-white mr-1">🇪🇺 Native EU Queries:</span>
              <span class="bg-slate-950/45 px-2 py-0.5 rounded">${'🇩🇪'} ${seo.euKeywords.de}</span>
              <span class="bg-slate-950/45 px-2 py-0.5 rounded">${'🇫🇷'} ${seo.euKeywords.fr}</span>
              <span class="bg-slate-950/45 px-2 py-0.5 rounded">${'🇮🇹'} ${seo.euKeywords.it}</span>
              <span class="bg-slate-950/45 px-2 py-0.5 rounded">${'🇪🇸'} ${seo.euKeywords.es}</span>
              <span class="bg-slate-950/45 px-2 py-0.5 rounded">${'🇳🇱'} ${seo.euKeywords.nl}</span>
              <span class="bg-slate-950/45 px-2 py-0.5 rounded">${'🇵🇱'} ${seo.euKeywords.pl}</span>
              <span class="bg-slate-950/45 px-2 py-0.5 rounded">${'🇸🇪'} ${seo.euKeywords.se}</span>
            </div>
          ` : ''}

          <!-- Medical Disclaimer if Health Care -->
          ${seo?.medicalDisclaimer ? `
            <div class="mt-3 inline-flex items-center gap-1.5 bg-slate-950/55 border border-amber-300/60 rounded-lg px-3 py-1 text-xs text-amber-100">
              ${renderIcon('alert-circle', 'w-3.5 h-3.5 flex-shrink-0')}
              <span><strong>Medical Notice:</strong> ${seo.medicalDisclaimer}</span>
            </div>
          ` : ''}

        </div>
      </div>
    `;
  }

  updateSEOMetadata(catId) {
    const seo = window.INTERNATIONAL_SEO_CONFIG?.[catId] || window.INTERNATIONAL_SEO_CONFIG?.['all'];
    if (!seo) return;

    if (seo.title) {
      document.title = seo.title;
      const titleEl = document.getElementById('seo-page-title');
      if (titleEl) titleEl.textContent = seo.title;
      document.getElementById('og-title')?.setAttribute('content', seo.title);
      document.getElementById('tw-title')?.setAttribute('content', seo.title);
    }

    if (seo.description) {
      document.getElementById('seo-meta-desc')?.setAttribute('content', seo.description);
      document.getElementById('og-desc')?.setAttribute('content', seo.description);
      document.getElementById('tw-desc')?.setAttribute('content', seo.description);
    }

    const canonicalEl = document.getElementById('seo-canonical');
    const canonicalUrl = catId === 'all'
      ? 'https://dealhubstore.vercel.app/'
      : `https://dealhubstore.vercel.app/?category=${encodeURIComponent(catId)}`;
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

    const keywordsEl = document.getElementById('seo-meta-keywords');
    if (keywordsEl && seo.primaryKeyword) {
      const allKws = [seo.primaryKeyword, ...(seo.longTailKeywords || []), ...(seo.lsiKeywords || [])];
      keywordsEl.setAttribute('content', allKws.join(', '));
    }
  }

  updateStructuredData(deals, catId) {
    const jsonLdEl = document.getElementById('dynamic-jsonld');
    if (!jsonLdEl) return;

    const seo = window.INTERNATIONAL_SEO_CONFIG?.[catId] || window.INTERNATIONAL_SEO_CONFIG?.['all'];
    const currentMarket = window.AMAZON_MARKETPLACES?.[this.store.currentRegion] || { currency: '$', domain: 'amazon.com', rate: 1.0 };

    const schema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": seo?.title || "DealHub Curated Amazon Deals",
      "description": seo?.description || "Curated Amazon Deals and Product Reviews",
      "numberOfItems": deals.length,
      "itemListElement": deals.map((deal, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "Product",
          "name": deal.title,
          "image": [deal.imageUrl && deal.imageUrl.startsWith('/') ? `https://dealhubstore.vercel.app${deal.imageUrl}` : deal.imageUrl],
          "description": deal.reviewText,
          "category": deal.category,
          "offers": {
            "@type": "Offer",
            "availability": "https://schema.org/InStock",
            "url": this.store.formatAffiliateLink(deal.affiliateLink, deal.author?.handle?.includes('fatima') ? 'fatimasstudios-20' : 'yahyaamir786-20', this.store.currentRegion)
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": deal.rating || 4.8,
            "reviewCount": deal.reviewsCount || 1000,
            "bestRating": 5,
            "worstRating": 1
          },
          "review": {
            "@type": "Review",
            "author": {
              "@type": "Person",
              "name": deal.author?.name || "Yahya Amir Anwer"
            },
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": deal.rating || 4.8
            },
            "reviewBody": deal.reviewText
          }
        }
      }))
    };

    jsonLdEl.textContent = JSON.stringify(schema, null, 2);
  }

  // -------------------------------------------------------------
  // FEED & CARD RENDERING
  // -------------------------------------------------------------
  renderFeed() {
    if (!this.feedContainer) return;
    if (this._batchTimer) {
      clearTimeout(this._batchTimer);
      this._batchTimer = null;
    }
    const token = ++this._renderToken;
    const deals = this.store.getFilteredDeals();

    if (this.dealsCountBadge) {
      this.dealsCountBadge.textContent = `${deals.length} deals`;
    }

    if (deals.length === 0) {
      this.updateStructuredData(deals, this.store.currentCategory);
      this.feedContainer.innerHTML = `
        <div class="bg-white dark:bg-slate-800/80 rounded-2xl p-10 text-center border border-slate-200 dark:border-slate-700 shadow-sm">
          <div class="w-16 h-16 mx-auto mb-4 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300">
            ${renderIcon('search-x', 'w-8 h-8')}
          </div>
          <h3 class="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1">No Amazon Deals Found</h3>
          <p class="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto mb-5">
            ${this.store.searchQuery 
              ? `No deals match your search for "${escapeHtml(this.store.searchQuery)}". Try different keywords or clear your query.` 
              : (this.store.currentFilter === 'brand-deals'
                  ? 'No Brand Partner deals match the current category right now.'
                  : 'There are no deals matching the selected category and filter.')}
          </p>
          <button 
            type="button" 
            onclick="window.dealHubApp.clearFilters()"
            class="inline-flex items-center gap-2 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-lg shadow-sm transition"
          >
            ${renderIcon('rotate-ccw', 'w-3.5 h-3.5')}
            <span>Reset All Filters</span>
          </button>
        </div>
      `;
      return;
    }

    const FIRST_BATCH = 4;
    const CHUNK_SIZE = 6;
    const initialDeals = deals.slice(0, FIRST_BATCH);
    this.feedContainer.innerHTML = initialDeals.map((deal, i) => this.renderDealCard(deal, i === 0)).join('');

    const scheduleChunks = (startIdx) => {
      if (token !== this._renderToken) return;
      if (startIdx >= deals.length) {
        this._batchTimer = setTimeout(() => {
          if (token === this._renderToken) this.updateStructuredData(deals, this.store.currentCategory);
        }, 16);
        return;
      }
      this._batchTimer = setTimeout(() => {
        if (token !== this._renderToken || !this.feedContainer) return;
        const slice = deals.slice(startIdx, startIdx + CHUNK_SIZE);
        this.feedContainer.insertAdjacentHTML(
          'beforeend',
          slice.map(deal => this.renderDealCard(deal, false)).join('')
        );
        scheduleChunks(startIdx + CHUNK_SIZE);
      }, 16);
    };

    if (deals.length > FIRST_BATCH) {
      scheduleChunks(FIRST_BATCH);
    } else {
      this._batchTimer = setTimeout(() => {
        if (token === this._renderToken) this.updateStructuredData(deals, this.store.currentCategory);
      }, 16);
    }
  }

  clearFilters() {
    this.store.searchQuery = '';
    this.store.currentCategory = 'all';
    this.store.currentFilter = 'all';
    this.store.currentSort = 'featured';
    if (this.searchInput) this.searchInput.value = '';
    if (this.mobileSearchInput) this.mobileSearchInput.value = '';
    if (this.clearSearchBtn) this.clearSearchBtn.classList.add('hidden');
    this.renderCategoryNav();
    this.renderHeroBanner();
    this.renderSortControls();
    this.renderFeed();
  }

  renderDealCard(deal, isPriority = false) {
    const market = window.AMAZON_MARKETPLACES?.[this.store.currentRegion] || { name: 'United States', domain: 'amazon.com', currency: '$', rate: 1.0, flag: '🇺🇸' };
    const trackingTag = deal.author?.handle?.includes('fatima') ? 'fatimasstudios-20' : 'yahyaamir786-20';
    const localizedLink = this.store.formatAffiliateLink(deal.affiliateLink, trackingTag, this.store.currentRegion);
    const reviewsCount = Number.isFinite(Number(deal.reviewsCount)) ? Number(deal.reviewsCount) : 0;
    const ratingValue = Number.isFinite(Number(deal.rating)) ? Number(deal.rating) : 4.5;
    const isPromo = deal.isPromotion === true;
    const ctaRel = isPromo ? 'nofollow sponsored noopener' : 'noopener sponsored';
    const ctaText = isPromo ? 'Check Price on Amazon (paid link)' : 'Check Price on Amazon';
    const safeTitle = escapeHtml(deal.title);
    const safeAuthor = escapeHtml(deal.author?.name || 'Curator');

    // Tag styling
    let tagBg = 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800';
    if (deal.tag === 'Hot Deal') {
      tagBg = 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-800';
    } else if (deal.tag === 'Best Value') {
      tagBg = 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800';
    } else if (deal.tag === 'Trending') {
      tagBg = 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800';
    }

    // Category label
    const catObj = CATEGORIES.find(c => c.id === deal.category) || { name: deal.category };

    // Format review keywords with subtle highlight
    const formattedReview = this.formatReviewText(deal.reviewText);

    return `
      <article 
        id="card-${deal.id}" 
        class="deal-card bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/90 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden mb-6"
      >
        <!-- CARD HEADER -->
        <div class="px-4 pt-3.5 pb-3 sm:px-5 sm:pt-4 sm:pb-3.5 border-b border-slate-100 dark:border-slate-700/60">
          <!-- Top Row: Author on left, 3-dots on right (plus badges on desktop) -->
          <div class="flex items-center justify-between gap-2.5">

            <!-- Left: Avatar + Author info -->
            <div class="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
              <div class="relative flex-shrink-0">
                <img 
                  src="${deal.author?.avatar || '/Image.jpg'}" 
                  alt="${safeAuthor}" 
                  width="40"
                  height="40"
                  class="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-700 shadow-2xs"
                  loading="lazy"
                  decoding="async"
                  onerror="this.onerror=null; if(this.src.indexOf('public')===-1){this.src='public/Image.jpg';}else{this.src='https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80';}"
                />
                ${deal.author.verified ? `
                  <span class="absolute -bottom-0.5 -right-0.5 bg-blue-600 rounded-full p-0.5 ring-1 ring-white dark:ring-slate-800" title="Verified Curator">
                    ${renderIcon('check', 'w-2.5 h-2.5 text-white stroke-[3]')}
                  </span>
                ` : ''}
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5">
                  <span class="font-bold text-sm text-slate-900 dark:text-slate-100 truncate">${safeAuthor}</span>
                </div>
                <div class="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                  <span class="truncate">${escapeHtml(deal.author.handle)}</span>
                  <span class="text-slate-400 dark:text-slate-500 text-[10px]" aria-hidden="true">•</span>
                  <span class="flex-shrink-0">${escapeHtml(deal.timestamp)}</span>
                </div>
              </div>
            </div>

            <!-- Right: Badges on sm+ screens, plus 3-dot menu -->
            <div class="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
              <!-- Desktop Badges (hidden on mobile, visible on sm+) -->
              <div class="hidden sm:flex items-center gap-1.5">
                <span class="inline-flex items-center text-[11px] font-bold px-2.5 py-1 rounded-lg border shadow-2xs ${tagBg}">
                  ${escapeHtml(deal.tag)}
                </span>
                <span class="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-100/90 dark:bg-slate-700/80 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-600/50">
                  ${renderIcon('tag', 'w-3 h-3 opacity-75')}
                  ${escapeHtml(catObj.name)}
                </span>
              </div>

              <!-- 3-dot dropdown menu button -->
              <div class="relative dropdown-container">
                <button 
                  type="button" 
                  onclick="window.dealHubApp.toggleCardMenu('${deal.id}')"
                  class="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                  aria-label="More options for ${safeTitle}"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  ${renderIcon('more-horizontal', 'w-5 h-5')}
                </button>
                <div 
                  id="menu-${deal.id}" 
                  role="menu"
                  class="hidden absolute right-0 mt-1 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-1 z-30 text-xs"
                >
                  <button 
                    type="button"
                    role="menuitem"
                    onclick="window.dealHubApp.copyAffiliateLink('${localizedLink}')"
                    class="w-full text-left px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/70 flex items-center gap-2"
                  >
                    ${renderIcon('copy', 'w-3.5 h-3.5')}
                    <span>Copy Amazon Link (${market.domain})</span>
                  </button>
                  <button 
                    type="button"
                    role="menuitem"
                    onclick="window.dealHubApp.shareDealCard('${deal.id}', '${encodeURIComponent(deal.title)}')"
                    class="w-full text-left px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/70 flex items-center gap-2"
                  >
                    ${renderIcon('share-2', 'w-3.5 h-3.5')}
                    <span>Share Deal Post</span>
                  </button>
                </div>
              </div>
            </div>

          </div>

          <!-- Mobile Badges Row: Displays cleanly under author on phones with zero overlap -->
          <div class="flex sm:hidden items-center gap-1.5 mt-2.5 pt-2 border-t border-slate-100/90 dark:border-slate-700/50">
            <span class="inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-md border shadow-2xs ${tagBg}">
              ${escapeHtml(deal.tag)}
            </span>
            <span class="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100/90 dark:bg-slate-700/70 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-600/50">
              ${renderIcon('tag', 'w-3 h-3 opacity-75')}
              ${escapeHtml(catObj.name)}
            </span>
          </div>
        </div>

        <!-- REVIEW TEXT -->
        <div class="px-4 sm:px-6 pt-4 pb-3">
          <p class="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            ${formattedReview}
          </p>
        </div>

        <!-- PRODUCT MEDIA / HERO IMAGE -->
        <div class="px-4 sm:px-6">
          <div class="relative w-full max-w-[440px] mx-auto aspect-[4/5] flex items-center justify-center overflow-hidden rounded-lg bg-transparent product-image-container group">
            <button
              type="button"
              onclick="window.dealHubApp.openLightbox('${deal.id}')"
              aria-label="Enlarge image for ${safeTitle}"
              class="w-full h-full flex items-center justify-center rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <img 
                src="${deal.imageUrl}" 
                alt="${safeTitle}" 
                width="928"
                height="1152"
                class="max-h-full max-w-full w-auto h-auto object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
                loading="${isPriority ? 'eager' : 'lazy'}"
                ${isPriority ? 'fetchpriority="high"' : ''}
                decoding="async"
                onerror="if(!this.dataset.fb){this.dataset.fb='1'; const u=this.getAttribute('src'); if(u&&u.startsWith('/image/'))this.src='/public'+u;}"
              />
            </button>
            ${isPromo ? `
              <!-- Brand Partner pill badge -->
              <span class="absolute top-3 right-3 inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-900/85 dark:bg-slate-950/90 backdrop-blur-md text-white text-[10px] font-semibold tracking-wide border border-white/20 shadow-sm pointer-events-none z-10">
                Brand Partner
              </span>
            ` : ''}
            <!-- Zoom pill badge -->
            <div class="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 pointer-events-none z-10" aria-hidden="true">
              ${renderIcon('maximize-2', 'w-3 h-3')}
              <span>Click to Zoom</span>
            </div>
          </div>
        </div>

        <!-- HIGH-CONVERTING AMAZON AFFILIATE CTA BOX -->
        <div class="m-4 sm:m-6 p-4 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100/70 dark:from-slate-800/90 dark:to-slate-900/90 border border-slate-200/90 dark:border-slate-700/80 shadow-inner">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            <!-- Left Info -->
            <div class="flex-1 min-w-0">
              <h3 class="mb-1.5">
                <a 
                  href="${localizedLink}" 
                  target="_blank" 
                  rel="${ctaRel}"
                  class="block text-base font-bold text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 transition-colors line-clamp-2"
                  title="${safeTitle}"
                >
                  ${safeTitle}
                </a>
              </h3>

              <!-- Rating & Prime -->
              <div class="flex flex-wrap items-center gap-3 text-xs mb-1.5">
                <div class="flex items-center font-semibold gap-1" aria-label="Rated ${ratingValue} out of 5 stars from ${reviewsCount.toLocaleString()} reviews">
                  <div class="flex text-amber-500" aria-hidden="true">
                    ${this.renderStars(ratingValue)}
                  </div>
                  <span class="text-slate-800 dark:text-slate-200 ml-1 font-bold">${ratingValue}</span>
                  <span class="text-slate-600 dark:text-slate-300">(${reviewsCount.toLocaleString()})</span>
                </div>

                ${deal.prime ? `
                  <div class="inline-flex items-center gap-1 font-bold text-blue-700 dark:text-blue-400">
                    ${renderIcon('check', 'w-3.5 h-3.5 stroke-[3]')}
                    <span class="italic font-extrabold tracking-tight">prime</span>
                    <span class="text-[10px] text-slate-600 dark:text-slate-300 font-normal">One-Day</span>
                  </div>
                ` : ''}
              </div>

              <!-- Deal Options Line -->
              <p class="text-sm font-semibold text-amber-800 dark:text-amber-300">
                See Latest Deal &amp; Color Options
              </p>
            </div>

            <!-- Right High-Visibility Conversion CTA -->
            <div class="flex flex-col sm:flex-row md:flex-col items-stretch md:items-end justify-center gap-1.5 flex-shrink-0">
              <a 
                href="${localizedLink}" 
                target="_blank" 
                rel="${ctaRel}"
                class="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 active:scale-95 text-slate-950 font-extrabold text-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-150 group border border-amber-400"
              >
                <span>${ctaText}</span>
                ${renderIcon('external-link', 'w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5')}
              </a>
              <span class="text-[11px] text-center md:text-right text-slate-600 dark:text-slate-300 font-medium">
                ${market.flag} Amazon ${market.name} · Fast Prime Checkout
              </span>
            </div>

          </div>
        </div>

        <!-- INTERACTIVE FOOTER (LIKES, COMMENTS, SHARE) -->
        <div class="px-4 sm:px-6 py-3 bg-slate-50/60 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-700 dark:text-slate-200">
          
          <div class="flex items-center gap-4">
            <!-- Like Button -->
            <button 
              type="button"
              onclick="window.dealHubApp.toggleLike('${deal.id}')"
              aria-label="Like ${safeTitle}"
              aria-pressed="${deal.hasLiked ? 'true' : 'false'}"
              class="flex items-center gap-1.5 py-1 px-2.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-700/60 transition ${
                deal.hasLiked ? 'text-rose-700 dark:text-rose-400 font-bold' : ''
              }"
            >
              ${renderIcon('heart', `w-4 h-4 ${deal.hasLiked ? 'fill-rose-600 text-rose-600 heart-pop' : ''}`)}
              <span id="likes-count-${deal.id}">${deal.likes}</span>
            </button>

            <!-- Comments Toggle -->
            <button 
              type="button"
              id="comments-btn-${deal.id}"
              onclick="window.dealHubApp.toggleComments('${deal.id}')"
              aria-label="Toggle comments for ${safeTitle}"
              aria-expanded="false"
              aria-controls="comments-drawer-${deal.id}"
              class="flex items-center gap-1.5 py-1 px-2.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-700/60 transition"
            >
              ${renderIcon('message-circle', 'w-4 h-4')}
              <span id="comments-count-${deal.id}">${deal.comments ? deal.comments.length : 0} Comments</span>
            </button>
          </div>

          <!-- Share Button -->
          <div class="flex items-center gap-2">
            <button 
              type="button"
              onclick="window.dealHubApp.shareDealCard('${deal.id}', '${encodeURIComponent(deal.title)}')"
              aria-label="Share ${safeTitle}"
              class="flex items-center gap-1.5 py-1 px-2.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-700/60 transition text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400"
              title="Share deal"
            >
              ${renderIcon('share', 'w-4 h-4')}
              <span class="hidden sm:inline">Share</span>
            </button>
          </div>
        </div>

        <!-- COMMENTS EXPANDABLE DRAWER -->
        <div id="comments-drawer-${deal.id}" class="hidden border-t border-slate-100 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-900/50 p-4 sm:p-5">
          <div class="space-y-3 mb-4 max-h-60 overflow-y-auto" id="comments-list-${deal.id}">
            ${this.renderCommentsList(deal.comments || [])}
          </div>

          <!-- Comment Input Field -->
          <form onsubmit="window.dealHubApp.handleCommentSubmit(event, '${deal.id}')" class="flex items-center gap-2">
            <label for="comment-input-${deal.id}" class="sr-only">Write a comment for ${safeTitle}</label>
            <input 
              type="text" 
              name="comment"
              id="comment-input-${deal.id}"
              aria-label="Write a comment for ${safeTitle}"
              placeholder="Write a helpful comment or ask a question..." 
              class="flex-1 px-3.5 py-2 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button 
              type="submit" 
              class="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-xl shadow-sm transition flex items-center gap-1"
            >
              <span>Post</span>
              ${renderIcon('send', 'w-3 h-3')}
            </button>
          </form>
        </div>

      </article>
    `;
  }

  renderStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let stars = '';

    for (let i = 0; i < fullStars; i++) {
      stars += `<svg class="w-3.5 h-3.5 fill-current text-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
    }
    if (halfStar) {
      stars += `<svg class="w-3.5 h-3.5 fill-current text-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars += `<svg class="w-3.5 h-3.5 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>`;
    }
    return stars;
  }

  formatReviewText(text) {
    if (!text) return '';
    // Format hashtags or dollar amounts
    return escapeHtml(text)
      .replace(/(\$\d+(\.\d{2})?)/g, '<span class="font-bold text-emerald-700 dark:text-emerald-400">$1</span>')
      .replace(/(#[a-zA-Z0-9_-]+)/g, '<span class="text-blue-700 dark:text-blue-400 font-medium">$1</span>');
  }

  renderCommentsList(comments) {
    if (!comments || comments.length === 0) {
      return `<p class="text-xs text-slate-600 dark:text-slate-300 italic">No comments yet. Be the first to share your experience!</p>`;
    }
    return comments.map(c => `
      <div class="flex items-start gap-2.5 text-xs">
        <img src="${c.avatar}" width="24" height="24" loading="lazy" decoding="async" class="w-6 h-6 rounded-full object-cover ring-1 ring-slate-200 dark:ring-slate-700" alt="${escapeHtml(c.user)}">
        <div class="bg-white dark:bg-slate-800 rounded-xl p-2.5 flex-1 border border-slate-200/70 dark:border-slate-700/50 shadow-2xs">
          <div class="flex items-center justify-between mb-0.5">
            <span class="font-bold text-slate-800 dark:text-slate-200">${escapeHtml(c.user)}</span>
            <span class="text-[10px] text-slate-600 dark:text-slate-300">${escapeHtml(c.time)}</span>
          </div>
          <p class="text-slate-700 dark:text-slate-200 leading-normal">${escapeHtml(c.text)}</p>
        </div>
      </div>
    `).join('');
  }

  // -------------------------------------------------------------
  // CARD ACTIONS
  // -------------------------------------------------------------
  toggleLike(dealId) {
    const updated = this.store.toggleLike(dealId);
    if (!updated) return;

    const countElem = document.getElementById(`likes-count-${dealId}`);
    if (countElem) countElem.textContent = updated.likes;

    // Refresh card like button icon state
    const card = document.getElementById(`card-${dealId}`);
    if (card) {
      const btn = card.querySelector(`button[onclick*="toggleLike('${dealId}')"]`);
      const icon = btn?.querySelector('svg, i');
      if (btn) {
        btn.classList.toggle('text-rose-700', updated.hasLiked);
        btn.classList.toggle('dark:text-rose-400', updated.hasLiked);
        btn.classList.toggle('font-bold', updated.hasLiked);
        btn.setAttribute('aria-pressed', updated.hasLiked ? 'true' : 'false');
      }
      if (icon) {
        icon.classList.toggle('fill-rose-600', updated.hasLiked);
        icon.classList.toggle('text-rose-600', updated.hasLiked);
        icon.classList.add('heart-pop');
        setTimeout(() => icon.classList.remove('heart-pop'), 400);
      }
    }
  }

  toggleComments(dealId) {
    const drawer = document.getElementById(`comments-drawer-${dealId}`);
    const btn = document.getElementById(`comments-btn-${dealId}`);
    if (drawer) {
      drawer.classList.toggle('hidden');
      const isOpen = !drawer.classList.contains('hidden');
      if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (isOpen) {
        document.getElementById(`comment-input-${dealId}`)?.focus();
      }
    }
  }

  handleCommentSubmit(e, dealId) {
    e.preventDefault();
    const input = document.getElementById(`comment-input-${dealId}`);
    if (!input || !input.value.trim()) return;

    const text = input.value.trim();
    const newComment = this.store.addComment(dealId, text);
    input.value = '';

    const list = document.getElementById(`comments-list-${dealId}`);
    const deal = this.store.deals.find(d => d.id === dealId);
    if (list && deal) {
      list.innerHTML = this.renderCommentsList(deal.comments);
    }

    const count = document.getElementById(`comments-count-${dealId}`);
    if (count && deal) {
      count.textContent = `${deal.comments.length} Comments`;
    }

    Toast.show('Comment posted!', 'success', 2000);
  }

  toggleCardMenu(dealId) {
    const menu = document.getElementById(`menu-${dealId}`);
    if (!menu) return;
    const triggerBtn = document.querySelector(`button[onclick*="toggleCardMenu('${dealId}')"]`);

    // Close any other open dropdowns
    document.querySelectorAll('[id^="menu-"]').forEach(m => {
      if (m !== menu) {
        m.classList.add('hidden');
        const otherBtn = m.parentElement?.querySelector('button[aria-haspopup="menu"]');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      }
    });

    menu.classList.toggle('hidden');
    const isOpen = !menu.classList.contains('hidden');
    if (triggerBtn) triggerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

    // Click outside handler
    const closeListener = (event) => {
      if (!menu.contains(event.target) && !event.target.closest(`button[onclick*="toggleCardMenu('${dealId}')"]`)) {
        menu.classList.add('hidden');
        if (triggerBtn) triggerBtn.setAttribute('aria-expanded', 'false');
        document.removeEventListener('click', closeListener);
      }
    };
    setTimeout(() => document.addEventListener('click', closeListener), 10);
  }

  copyAffiliateLink(link) {
    navigator.clipboard.writeText(link).then(() => {
      Toast.show('Amazon affiliate link copied to clipboard!', 'success');
    }).catch(() => {
      Toast.show('Failed to copy link', 'error');
    });
  }

  shareDealCard(dealId, encodedTitle) {
    const url = window.location.href.split('#')[0] + `#card-${dealId}`;
    const title = decodeURIComponent(encodedTitle);

    if (navigator.share) {
      navigator.share({
        title: `DealHub Amazon Deal: ${title}`,
        url: url
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url).then(() => {
        Toast.show('Deal link copied to clipboard!', 'info');
      });
    }
  }

  deleteDeal(dealId) {
    if (confirm('Are you sure you want to delete this recommendation post?')) {
      this.store.deleteDeal(dealId);
      this.renderFeed();
      this.renderCategoryNav();
      Toast.show('Deal removed from feed', 'info');
    }
  }

  // -------------------------------------------------------------
  // LIGHTBOX MODAL
  // -------------------------------------------------------------
  openLightbox(dealId) {
    const deal = this.store.deals.find(d => d.id === dealId);
    if (!deal || !this.lightboxModal) return;

    const market = window.AMAZON_MARKETPLACES?.[this.store.currentRegion] || { name: 'United States', domain: 'amazon.com', currency: '$', rate: 1.0, flag: '🇺🇸' };
    const trackingTag = deal.author?.handle?.includes('fatima') ? 'fatimasstudios-20' : 'yahyaamir786-20';
    const localizedLink = this.store.formatAffiliateLink(deal.affiliateLink, trackingTag, this.store.currentRegion);
    const isPromo = deal.isPromotion === true;

    this.lightboxImg.dataset.fb = '';
    this.lightboxImg.onerror = function() {
      if (!this.dataset.fb) {
        this.dataset.fb = '1';
        const u = this.getAttribute('src');
        if (u && u.startsWith('/image/')) this.src = '/public' + u;
      }
    };
    this.lightboxImg.src = deal.imageUrl;
    this.lightboxTitle.textContent = deal.title;
    this.lightboxLink.href = localizedLink;
    this.lightboxLink.rel = isPromo ? 'nofollow sponsored noopener' : 'noopener sponsored';
    this.lightboxLink.innerHTML = isPromo
      ? `<span>Check Price on Amazon (paid link)</span> ${renderIcon('external-link', 'w-4 h-4 ml-1')}`
      : `<span>Check Price on Amazon (${market.domain})</span> ${renderIcon('external-link', 'w-4 h-4 ml-1')}`;
    if (this.lightboxPrice) {
      this.lightboxPrice.textContent = 'See Latest Deal & Color Options';
    }

    this.lightboxModal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  }

  closeLightbox() {
    if (!this.lightboxModal) return;
    this.lightboxModal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }

  // -------------------------------------------------------------
  // MOBILE DRAWER
  // -------------------------------------------------------------
  openMobileDrawer() {
    this.mobileDrawer?.classList.remove('-translate-x-full');
    this.drawerBackdrop?.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  }

  closeMobileDrawer() {
    this.mobileDrawer?.classList.add('-translate-x-full');
    this.drawerBackdrop?.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }
}

// -------------------------------------------------------------
// APP INITIALIZATION
// -------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  Toast.init();
  const store = new DealStore();
  window.dealHubApp = new DealHubUI(store);
});

