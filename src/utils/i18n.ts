import { Language } from '../types';

export const translations = {
  en: {
    // Time
    'greeting.morning': 'Good Morning',
    'greeting.afternoon': 'Good Afternoon',
    'greeting.evening': 'Good Evening',
    
    // Weather
    'weather.clear': 'Clear',
    'weather.cloudy': 'Cloudy',
    'weather.fog': 'Fog',
    'weather.rain': 'Rain',
    'weather.snow': 'Snow',
    'weather.storm': 'Storm',
    'weather.unknown': 'Unknown',
    'weather.today': 'Today',
    'weather.loading': 'Loading...',

    // Search
    'search.placeholder': 'Search Google or Bookmarks...',
    'search.google': 'Google Search',
    'search.bookmarks': 'Bookmarks',
    
    // Quick Links
    'links.add': 'Add Link',
    'links.name': 'Name',
    'links.url': 'URL',
    
    // Todo
    'todo.title': 'Tasks',
    'todo.empty': 'No tasks yet. Get busy!',
    'todo.add': 'Add a task...',
    
    // Pomodoro
    'pomo.focus': 'Focus',
    'pomo.break': 'Break',
    
    // Settings
    'settings.title': 'Settings',
    'settings.name': 'Your Name',
    'settings.bgUrl': 'Background Image',
    'settings.bgHint': 'URL or Upload',
    'settings.upload': 'Upload Image',
    'settings.reset': 'Reset Default',
    'settings.blur': 'Blur',
    'settings.darken': 'Darken',
    'settings.pomodoro': 'Pomodoro Timer',
    'settings.focusTime': 'Focus (min)',
    'settings.breakTime': 'Break (min)',
    'settings.24hour': '24-Hour Clock',
    'settings.language': 'Language',
    'settings.save': 'Save Changes',
    'settings.location': 'Weather Location (City)',
    'settings.locationHint': 'Leave empty for auto-detection'
  },
  zh: {
    // Time
    'greeting.morning': '早上好',
    'greeting.afternoon': '下午好',
    'greeting.evening': '晚上好',
    
    // Weather
    'weather.clear': '晴朗',
    'weather.cloudy': '多云',
    'weather.fog': '雾',
    'weather.rain': '雨',
    'weather.snow': '雪',
    'weather.storm': '雷暴',
    'weather.unknown': '未知',
    'weather.today': '今天',
    'weather.loading': '加载中...',

    // Search
    'search.placeholder': '搜索 Google 或书签...',
    'search.google': 'Google 搜索',
    'search.bookmarks': '书签',
    
    // Quick Links
    'links.add': '添加链接',
    'links.name': '名称',
    'links.url': '网址',
    
    // Todo
    'todo.title': '待办事项',
    'todo.empty': '暂无任务，开始行动吧！',
    'todo.add': '添加新任务...',
    
    // Pomodoro
    'pomo.focus': '专注',
    'pomo.break': '休息',
    
    // Settings
    'settings.title': '设置',
    'settings.name': '您的称呼',
    'settings.bgUrl': '背景图片',
    'settings.bgHint': '输入链接或上传本地图片',
    'settings.upload': '上传图片',
    'settings.reset': '恢复默认',
    'settings.blur': '模糊度',
    'settings.darken': '暗化度',
    'settings.pomodoro': '番茄钟设置',
    'settings.focusTime': '专注时长 (分)',
    'settings.breakTime': '休息时长 (分)',
    'settings.24hour': '24小时制',
    'settings.language': '语言',
    'settings.save': '保存更改',
    'settings.location': '天气城市',
    'settings.locationHint': '留空则自动定位'
  }
};

export const getTranslation = (lang: Language, key: keyof typeof translations['en']): string => {
  return translations[lang][key] || translations['en'][key] || key;
};