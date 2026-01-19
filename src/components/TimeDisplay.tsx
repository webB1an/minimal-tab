
import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/i18n';

interface TimeDisplayProps {
  is24Hour: boolean;
  userName: string;
  language: Language;
}

const TimeDisplay: React.FC<TimeDisplayProps> = ({ is24Hour, userName, language }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], {
      hour12: !is24Hour,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return getTranslation(language, 'greeting.morning');
    if (hour < 18) return getTranslation(language, 'greeting.afternoon');
    return getTranslation(language, 'greeting.evening');
  };

  return (
    <div id="time-display" className="text-center animate-fade-in flex flex-col items-center">
      <h1 className="text-8xl font-bold tracking-tight text-white drop-shadow-lg select-none">
        {formatTime(time)}
      </h1>
      <h2 className="text-2xl font-light text-white/90 mt-2 drop-shadow-md">
        {getGreeting()}, <span className="font-semibold">{userName}</span>.
      </h2>
    </div>
  );
};

export default TimeDisplay;
