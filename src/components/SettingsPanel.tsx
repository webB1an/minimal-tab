import React, { useState, useRef } from 'react';
import { X, Save, Image as ImageIcon, Timer, Globe, MapPin, Upload, RotateCcw } from 'lucide-react';
import { AppSettings } from '../types';
import { getTranslation } from '../utils/i18n';

interface SettingsPanelProps {
  settings: AppSettings;
  onSave: (newSettings: AppSettings) => void;
  isOpen: boolean;
  onClose: () => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onSave, isOpen, onClose }) => {
  const [localSettings, setLocalSettings] = useState<AppSettings>(settings);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync prop changes to local state when panel opens
  React.useEffect(() => {
    if (isOpen) setLocalSettings(settings);
  }, [isOpen, settings]);

  const t = (key: any) => getTranslation(localSettings.language, key);

  const handleChange = (key: keyof AppSettings, value: any) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onSave(localSettings);
    onClose();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
           handleChange('bgUrl', reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetBg = () => {
    handleChange('bgUrl', 'https://picsum.photos/1920/1080');
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div 
        className={`w-full max-w-md bg-gray-900 border border-white/10 rounded-2xl shadow-2xl transform transition-transform duration-300 ${
           isOpen ? 'scale-100' : 'scale-95'
        } max-h-[90vh] overflow-y-auto custom-scrollbar`}
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10 sticky top-0 bg-gray-900 z-10">
          <h2 className="text-xl font-bold text-white">{t('settings.title')}</h2>
          <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Language Selector */}
          <div className="space-y-2">
            <label className="text-sm text-white/70 flex items-center gap-2">
              <Globe className="w-4 h-4" /> {t('settings.language')}
            </label>
            <div className="flex gap-2">
                <button 
                    onClick={() => handleChange('language', 'en')}
                    className={`flex-1 py-2 rounded-lg border text-sm transition-colors ${
                        localSettings.language === 'en' 
                        ? 'bg-white text-black border-white' 
                        : 'bg-black/30 text-white/70 border-white/10 hover:bg-white/5'
                    }`}
                >
                    English
                </button>
                <button 
                    onClick={() => handleChange('language', 'zh')}
                    className={`flex-1 py-2 rounded-lg border text-sm transition-colors ${
                        localSettings.language === 'zh' 
                        ? 'bg-white text-black border-white' 
                        : 'bg-black/30 text-white/70 border-white/10 hover:bg-white/5'
                    }`}
                >
                    中文
                </button>
            </div>
          </div>

          {/* User Name */}
          <div className="space-y-2">
            <label className="text-sm text-white/70">{t('settings.name')}</label>
            <input
              type="text"
              value={localSettings.userName}
              onChange={(e) => handleChange('userName', e.target.value)}
              className="w-full bg-black/30 border border-white/10 rounded-lg p-2 text-white focus:border-white/40 outline-none"
            />
          </div>

          {/* Weather Location */}
          <div className="space-y-2">
            <label className="text-sm text-white/70 flex items-center gap-2">
              <MapPin className="w-4 h-4" /> {t('settings.location')}
            </label>
            <input
              type="text"
              value={localSettings.weatherCity || ''}
              onChange={(e) => handleChange('weatherCity', e.target.value)}
              placeholder="e.g. New York, Beijing"
              className="w-full bg-black/30 border border-white/10 rounded-lg p-2 text-white focus:border-white/40 outline-none"
            />
             <p className="text-xs text-white/30">{t('settings.locationHint')}</p>
          </div>

          {/* Background Settings */}
          <div className="space-y-3">
            <label className="text-sm text-white/70 flex items-center gap-2">
              <ImageIcon className="w-4 h-4" /> {t('settings.bgUrl')}
            </label>
            
            <input
              type="text"
              value={localSettings.bgUrl}
              onChange={(e) => handleChange('bgUrl', e.target.value)}
              className="w-full bg-black/30 border border-white/10 rounded-lg p-2 text-white text-xs font-mono focus:border-white/40 outline-none truncate"
            />
            
            <div className="flex gap-2">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 flex items-center justify-center gap-2 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs transition-colors border border-white/5"
              >
                <Upload className="w-3 h-3" />
                {t('settings.upload')}
              </button>
              
              <button 
                onClick={handleResetBg}
                className="flex-1 flex items-center justify-center gap-2 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs transition-colors border border-white/5"
              >
                <RotateCcw className="w-3 h-3" />
                {t('settings.reset')}
              </button>
              
              <input 
                ref={fileInputRef}
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleFileChange}
              />
            </div>
            <p className="text-xs text-white/30">{t('settings.bgHint')}</p>
          </div>

          {/* Sliders */}
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-white/70">{t('settings.blur')}</span>
                <span className="text-white">{localSettings.bgBlur}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="20"
                value={localSettings.bgBlur}
                onChange={(e) => handleChange('bgBlur', parseInt(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-white/70">{t('settings.darken')}</span>
                <span className="text-white">{localSettings.bgDarken}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="90"
                value={localSettings.bgDarken}
                onChange={(e) => handleChange('bgDarken', parseInt(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

           {/* Pomodoro Settings */}
           <div className="space-y-3 pt-4 border-t border-white/10">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Timer className="w-4 h-4" /> {t('settings.pomodoro')}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                   <label className="text-xs text-white/70">{t('settings.focusTime')}</label>
                   <input 
                      type="number" 
                      min="1" 
                      max="120"
                      value={localSettings.pomodoroWorkMinutes}
                      onChange={(e) => handleChange('pomodoroWorkMinutes', Math.max(1, parseInt(e.target.value) || 25))}
                      className="w-full bg-black/30 border border-white/10 rounded-lg p-2 text-white focus:border-white/40 outline-none"
                   />
                </div>
                <div className="space-y-1">
                   <label className="text-xs text-white/70">{t('settings.breakTime')}</label>
                   <input 
                      type="number" 
                      min="1" 
                      max="60"
                      value={localSettings.pomodoroBreakMinutes}
                      onChange={(e) => handleChange('pomodoroBreakMinutes', Math.max(1, parseInt(e.target.value) || 5))}
                      className="w-full bg-black/30 border border-white/10 rounded-lg p-2 text-white focus:border-white/40 outline-none"
                   />
                </div>
              </div>
           </div>

           {/* Time Format */}
           <div className="flex items-center justify-between pt-2">
            <span className="text-sm text-white/70">{t('settings.24hour')}</span>
            <button 
                onClick={() => handleChange('is24Hour', !localSettings.is24Hour)}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${localSettings.is24Hour ? 'bg-blue-600' : 'bg-white/10'}`}
            >
                <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${localSettings.is24Hour ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
           </div>
        </div>

        <div className="p-6 border-t border-white/10 flex justify-end sticky bottom-0 bg-gray-900 z-10">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2 bg-white text-black font-medium rounded-lg hover:bg-white/90 transition-colors"
          >
            <Save className="w-4 h-4" /> {t('settings.save')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
