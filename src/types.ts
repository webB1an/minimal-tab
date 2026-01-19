
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export interface Link {
  id: string;
  title: string;
  url: string;
  icon?: string;
}

export interface DailyForecast {
  date: string;
  dayName: string;
  maxTemp: number;
  minTemp: number;
  iconCode: number;
  conditionText: string;
}

export interface WeatherData {
  temp: number;
  conditionText: string;
  iconCode: number;
  city: string;
  daily: DailyForecast[];
}

export type Language = 'en' | 'zh';

export interface AppSettings {
  bgUrl: string;
  bgBlur: number;
  bgDarken: number;
  userName: string;
  is24Hour: boolean;
  pomodoroWorkMinutes: number;
  pomodoroBreakMinutes: number;
  language: Language;
  weatherCity: string;
}

export interface ChromeBookmark {
  id: string;
  title: string;
  url?: string;
}

export interface ChromeTopSite {
  title: string;
  url: string;
}

// Ensure global chrome type existence for compilation
declare global {
  interface Window {
    chrome: any;
  }
}