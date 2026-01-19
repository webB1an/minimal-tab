import { AppSettings, ChromeBookmark, ChromeTopSite, Link, Todo } from '../types';

const isExtension = typeof window.chrome !== 'undefined' && !!window.chrome.runtime && !!window.chrome.runtime.id;

// --- Storage ---

const getBrowserLanguage = (): 'en' | 'zh' => {
  const lang = navigator.language.toLowerCase();
  if (lang.startsWith('zh')) return 'zh';
  return 'en';
};

const DEFAULT_SETTINGS: AppSettings = {
  bgUrl: 'https://picsum.photos/1920/1080',
  bgBlur: 0,
  bgDarken: 40,
  userName: 'Friend',
  is24Hour: true,
  pomodoroWorkMinutes: 25,
  pomodoroBreakMinutes: 5,
  language: getBrowserLanguage(),
  weatherCity: '',
};

const DEFAULT_QUICK_LINKS: Link[] = [
  { id: '1', title: 'GitHub', url: 'https://github.com' },
  { id: '2', title: 'YouTube', url: 'https://youtube.com' },
  { id: '3', title: 'Gmail', url: 'https://mail.google.com' },
];

export const getSettings = async (): Promise<AppSettings> => {
  if (isExtension && window.chrome.storage) {
    return new Promise((resolve) => {
      // Changed to local storage to support large Base64 strings for custom backgrounds
      window.chrome.storage.local.get(['settings'], (result: any) => {
        resolve({ ...DEFAULT_SETTINGS, ...result.settings });
      });
    });
  }
  const local = localStorage.getItem('minimal_tab_settings');
  return local ? { ...DEFAULT_SETTINGS, ...JSON.parse(local) } : DEFAULT_SETTINGS;
};

export const saveSettings = async (settings: AppSettings): Promise<void> => {
  if (isExtension && window.chrome.storage) {
    // Changed to local storage to support large Base64 strings for custom backgrounds
    window.chrome.storage.local.set({ settings });
  } else {
    localStorage.setItem('minimal_tab_settings', JSON.stringify(settings));
  }
};

export const getTodos = async (): Promise<Todo[]> => {
  if (isExtension && window.chrome.storage) {
    return new Promise((resolve) => {
      window.chrome.storage.local.get(['todos'], (result: any) => {
        resolve(result.todos || []);
      });
    });
  }
  const local = localStorage.getItem('minimal_tab_todos');
  return local ? JSON.parse(local) : [];
};

export const saveTodos = async (todos: Todo[]): Promise<void> => {
  if (isExtension && window.chrome.storage) {
    window.chrome.storage.local.set({ todos });
  } else {
    localStorage.setItem('minimal_tab_todos', JSON.stringify(todos));
  }
};

export const getQuickLinks = async (): Promise<Link[]> => {
  if (isExtension && window.chrome.storage) {
    return new Promise((resolve) => {
      window.chrome.storage.sync.get(['quickLinks'], (result: any) => {
        resolve(result.quickLinks || DEFAULT_QUICK_LINKS);
      });
    });
  }
  const local = localStorage.getItem('minimal_tab_quicklinks');
  return local ? JSON.parse(local) : DEFAULT_QUICK_LINKS;
};

export const saveQuickLinks = async (links: Link[]): Promise<void> => {
  if (isExtension && window.chrome.storage) {
    window.chrome.storage.sync.set({ quickLinks: links });
  } else {
    localStorage.setItem('minimal_tab_quicklinks', JSON.stringify(links));
  }
};

// --- Top Sites ---

export const getTopSites = async (): Promise<ChromeTopSite[]> => {
  if (isExtension && window.chrome.topSites) {
    return new Promise((resolve) => {
      window.chrome.topSites.get((sites: ChromeTopSite[]) => {
        resolve(sites.slice(0, 5));
      });
    });
  }
  // Mock data for preview
  return [
    { title: 'Google', url: 'https://google.com' },
    { title: 'Twitter', url: 'https://twitter.com' },
    { title: 'Reddit', url: 'https://reddit.com' },
    { title: 'LinkedIn', url: 'https://linkedin.com' },
    { title: 'Stack Overflow', url: 'https://stackoverflow.com' },
  ];
};

// --- Bookmarks ---

export const searchBookmarks = async (query: string): Promise<ChromeBookmark[]> => {
  if (!query) return [];
  
  if (isExtension && window.chrome.bookmarks) {
    return new Promise((resolve) => {
      try {
        window.chrome.bookmarks.search(query, (results: any[]) => {
          if (window.chrome.runtime.lastError) {
             console.error(window.chrome.runtime.lastError);
             resolve([]);
             return;
          }
          resolve(
            (results || [])
              .filter((b) => b.url) // Only return items with URLs (not folders)
              .slice(0, 5)
              .map((b) => ({ id: b.id, title: b.title, url: b.url }))
          );
        });
      } catch (e) {
        console.error("Chrome bookmarks API failed:", e);
        resolve([]);
      }
    });
  }
  
  // Enhanced Mock data for better preview experience
  const mockBookmarks = [
    { id: 'm1', title: 'React Documentation', url: 'https://react.dev' },
    { id: 'm2', title: 'Tailwind CSS', url: 'https://tailwindcss.com' },
    { id: 'm3', title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org' },
    { id: 'm4', title: 'Google', url: 'https://google.com' },
    { id: 'm5', title: 'YouTube', url: 'https://youtube.com' },
    { id: 'm6', title: 'GitHub', url: 'https://github.com' },
    { id: 'm7', title: 'OpenAI', url: 'https://openai.com' },
    { id: 'm8', title: 'MDN Web Docs', url: 'https://developer.mozilla.org' },
    { id: 'c1', title: 'Bilibili 哔哩哔哩', url: 'https://www.bilibili.com' },
    { id: 'c2', title: 'Zhihu 知乎', url: 'https://www.zhihu.com' },
    { id: 'c3', title: 'Taobao 淘宝', url: 'https://www.taobao.com' },
    { id: 'c4', title: 'Weibo 微博', url: 'https://weibo.com' }
  ];
  
  const lowerQuery = query.toLowerCase();
  return mockBookmarks
    .filter(b => 
      b.title.toLowerCase().includes(lowerQuery) || 
      b.url.toLowerCase().includes(lowerQuery)
    )
    .slice(0, 5);
};