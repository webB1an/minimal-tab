
import React, { useEffect, useState } from 'react';
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Loader2, ChevronDown, MapPin } from 'lucide-react';
import { getWeatherData, getUserLocation, getCoordinates } from '../services/weatherService';
import { WeatherData, Language } from '../types';
import { getTranslation } from '../utils/i18n';

interface WeatherWidgetProps {
    language: Language;
    weatherCity?: string;
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({ language, weatherCity }) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      try {
        let lat, lon, cityDisplay;

        // 1. Try manual city first
        if (weatherCity && weatherCity.trim().length > 0) {
            // Pass language to get localized city name (e.g. "Shanghai" vs "上海")
            const coords = await getCoordinates(weatherCity, language);
            if (coords) {
                lat = coords.lat;
                lon = coords.lon;
                cityDisplay = coords.name;
            }
        }

        // 2. Fallback to auto location if no manual city or manual city failed
        if (!lat || !lon) {
            const loc = await getUserLocation();
            lat = loc.lat;
            lon = loc.lon;
        }

        const data = await getWeatherData(lat, lon);
        if (cityDisplay) {
            data.city = cityDisplay;
        } else {
             data.city = 'Local Weather'; // Default for auto
        }
        setWeather(data);
      } catch (err) {
        // Fallback or silence
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    // Debounce slightly to prevent rapid firing if prop changes fast (though usually it's on save)
    const timer = setTimeout(fetchWeather, 500);
    return () => clearTimeout(timer);
  }, [weatherCity, language]); // Added language as dependency

  const getIcon = (condition: string, className = "w-8 h-8") => {
    switch (condition) {
      case 'Clear': return <Sun className={`${className} text-yellow-300`} />;
      case 'Rain': return <CloudRain className={`${className} text-blue-300`} />;
      case 'Snow': return <CloudSnow className={`${className} text-white`} />;
      case 'Storm': return <CloudLightning className={`${className} text-purple-300`} />;
      case 'Fog': return <Cloud className={`${className} text-gray-300`} />;
      default: return <Cloud className={`${className} text-gray-200`} />;
    }
  };

  const translateCondition = (condition: string) => {
    const key = `weather.${condition.toLowerCase()}`;
    return getTranslation(language, key as any);
  };

  if (loading && !weather) {
    return (
      <div id="weather-widget" className="bg-black/20 backdrop-blur-md rounded-xl p-3 animate-pulse">
        <Loader2 className="w-6 h-6 animate-spin text-white/50" />
      </div>
    );
  }

  if (!weather) return null;

  return (
    <div id="weather-widget" className="group relative z-40">
      {/* Current Weather (Always Visible) */}
      <div className="flex items-center gap-3 bg-black/20 group-hover:bg-black/40 backdrop-blur-md rounded-xl p-3 px-5 transition-all duration-300 cursor-default select-none border border-transparent group-hover:border-white/10 group-hover:rounded-b-none">
        <div className="drop-shadow-md filter">{getIcon(weather.conditionText)}</div>
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold leading-none">{weather.temp}°</span>
             {weatherCity && <MapPin className="w-3 h-3 text-white/40" />}
          </div>
          <span className="text-xs font-medium text-white/80 uppercase tracking-wider flex items-center gap-1">
            {translateCondition(weather.conditionText)}
            <ChevronDown className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
          </span>
        </div>
      </div>

      {/* 7-Day Forecast (Expanded on Hover) */}
      <div className="absolute top-full right-0 w-64 bg-black/40 backdrop-blur-md border border-t-0 border-white/10 rounded-b-xl shadow-2xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 overflow-hidden">
        
        {/* City Name Header in Dropdown */}
        <div className="p-3 border-b border-white/5 bg-white/5 text-center">
            <span className="text-xs font-bold text-white/70 uppercase tracking-widest">{weather.city}</span>
        </div>

        <div className="flex flex-col p-2">
            {weather.daily.map((day, index) => (
                <div key={index} className="flex items-center justify-between p-2 hover:bg-white/10 rounded-lg transition-colors">
                    <span className="text-sm font-medium text-white/90 w-12">
                        {day.dayName === 'Today' ? getTranslation(language, 'weather.today') : day.dayName}
                    </span>
                    <div className="flex items-center justify-center">
                         {getIcon(day.conditionText, "w-5 h-5")}
                    </div>
                    <div className="flex items-center gap-2 text-sm w-20 justify-end">
                        <span className="text-white font-bold">{day.maxTemp}°</span>
                        <span className="text-white/50 text-xs">{day.minTemp}°</span>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
