
import React, { useState, useEffect } from 'react';
import { Settings, ListTodo } from 'lucide-react';

import TimeDisplay from './components/TimeDisplay';
import WeatherWidget from './components/WeatherWidget';
import SearchBar from './components/SearchBar';
import TopSites from './components/TopSites';
import QuickLinks from './components/QuickLinks';
import TodoList from './components/TodoList';
import PomodoroTimer from './components/PomodoroTimer';
import SettingsPanel from './components/SettingsPanel';

import { AppSettings } from './types';
import { getSettings, saveSettings } from './services/chromeService';
import { getTranslation } from './utils/i18n';

const App: React.FC = () => {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isTodoOpen, setIsTodoOpen] = useState(false);
  const [bgLoaded, setBgLoaded] = useState(false);

  useEffect(() => {
    getSettings().then((s) => {
      setSettings(s);
      // Preload image to avoid flicker
      const img = new Image();
      img.src = s.bgUrl;
      img.onload = () => setBgLoaded(true);
      // Fallback if image fails
      img.onerror = () => setBgLoaded(true);
    });
  }, []);

  const handleSaveSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
    setBgLoaded(false);
    const img = new Image();
    img.src = newSettings.bgUrl;
    img.onload = () => setBgLoaded(true);
  };

  if (!settings) return null;

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white font-sans selection:bg-white/30">
      
      {/* Dynamic Background Layer */}
      <div 
        className={`absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out z-0 transform scale-105 ${
            bgLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ 
            backgroundImage: `url(${settings.bgUrl})`,
            filter: `blur(${settings.bgBlur}px)`
        }}
      />
      
      {/* Overlay Layer for Darkening */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none transition-colors duration-500"
        style={{ backgroundColor: `rgba(0, 0, 0, ${settings.bgDarken / 100})` }}
      />

      {/* Main Content Grid */}
      <div className="relative z-10 flex flex-col min-h-screen p-6 md:p-10">
        
        {/* Header: Pomodoro & Weather */}
        <header className="flex justify-between items-start">
            <div className="animate-fade-in delay-100">
                <PomodoroTimer 
                  workMinutes={settings.pomodoroWorkMinutes} 
                  breakMinutes={settings.pomodoroBreakMinutes} 
                  language={settings.language}
                />
            </div>
            <div className="animate-fade-in delay-100">
                <WeatherWidget 
                    language={settings.language} 
                    weatherCity={settings.weatherCity}
                />
            </div>
        </header>

        {/* Center: Time, Search, Sites */}
        <main className="flex-1 flex flex-col items-center justify-center gap-6 -mt-10">
          <TimeDisplay 
            is24Hour={settings.is24Hour} 
            userName={settings.userName} 
            language={settings.language}
          />
          
          <SearchBar language={settings.language} />
          
          <QuickLinks language={settings.language} />

          <TopSites />
        </main>

        {/* Footer: Settings & Todo Toggle */}
        <footer className="flex justify-between items-end animate-fade-in delay-200">
            <button 
                id="settings-toggle"
                onClick={() => setIsSettingsOpen(true)}
                className="p-3 rounded-full bg-black/20 hover:bg-white/10 backdrop-blur-md text-white/70 hover:text-white transition-all hover:rotate-45"
                title={getTranslation(settings.language, 'settings.title')}
            >
                <Settings className="w-6 h-6" />
            </button>

            <button 
                onClick={() => setIsTodoOpen(true)}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-black/20 hover:bg-white/10 backdrop-blur-md text-white font-medium transition-all hover:pr-6"
            >
                <span>{getTranslation(settings.language, 'todo.title')}</span>
                <ListTodo className="w-5 h-5" />
            </button>
        </footer>
      </div>

      {/* Drawers & Modals */}
      <TodoList 
        isOpen={isTodoOpen} 
        onClose={() => setIsTodoOpen(false)} 
        language={settings.language}
      />
      
      <SettingsPanel 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSave={handleSaveSettings}
      />
    </div>
  );
};

export default App;
