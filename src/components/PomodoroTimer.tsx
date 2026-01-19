
import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Timer, X } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../utils/i18n';

interface PomodoroTimerProps {
  workMinutes: number;
  breakMinutes: number;
  language: Language;
}

const PomodoroTimer: React.FC<PomodoroTimerProps> = ({ workMinutes, breakMinutes, language }) => {
  // Convert settings to seconds
  const workTimeSeconds = workMinutes * 60;
  const breakTimeSeconds = breakMinutes * 60;

  const [timeLeft, setTimeLeft] = useState(workTimeSeconds);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Update timeLeft when settings change, but only if not currently active
  useEffect(() => {
    if (!isActive) {
      if (isBreak) {
        setTimeLeft(breakTimeSeconds);
      } else {
        setTimeLeft(workTimeSeconds);
      }
    }
  }, [workMinutes, breakMinutes, isActive, isBreak]);

  useEffect(() => {
    let interval: any;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (isBreak) {
        // End of break, go to work
        setIsBreak(false);
        setTimeLeft(workTimeSeconds);
      } else {
        // End of work, go to break
        setIsBreak(true);
        setTimeLeft(breakTimeSeconds);
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, isBreak, workTimeSeconds, breakTimeSeconds]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setIsBreak(false);
    setTimeLeft(workTimeSeconds);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div 
      id="pomodoro-timer-container"
      className={`
        relative overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]
        backdrop-blur-xl border shadow-2xl z-40
        ${isExpanded 
          ? 'w-72 h-64 bg-black/40 border-white/10 rounded-2xl' 
          : 'w-36 h-14 bg-black/20 hover:bg-black/30 hover:border-white/10 border-transparent rounded-xl cursor-pointer'
        }
      `}
      onClick={() => !isExpanded && setIsExpanded(true)}
    >
      {/* Active Ambient Glow */}
      {isActive && (
        <div className={`absolute inset-0 bg-gradient-to-tr from-red-500/10 to-transparent opacity-0 transition-opacity duration-1000 ${isActive ? 'opacity-100' : ''}`} />
      )}

      {/* Collapsed View */}
      <div 
        className={`absolute inset-0 flex items-center justify-center gap-3 transition-all duration-300 transform 
          ${isExpanded ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'}
        `}
      >
        <div className="relative">
            <Timer className={`w-5 h-5 transition-colors duration-300 ${isActive ? 'text-red-400' : 'text-white'}`} />
            {isActive && (
                <div className="absolute inset-0 bg-red-400 rounded-full animate-ping opacity-20" />
            )}
        </div>
        <span className="font-mono font-bold text-lg text-white/90 tracking-wide">
            {formatTime(timeLeft)}
        </span>
      </div>

      {/* Expanded View */}
      <div 
        className={`absolute inset-0 p-6 flex flex-col justify-between transition-all duration-500 delay-75 transform
          ${isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
           <div className="flex items-center gap-2">
             <div className={`w-2 h-2 rounded-full transition-colors duration-500 ${isActive ? 'animate-pulse' : ''} ${isBreak ? 'bg-green-400' : 'bg-red-400'}`} />
             <span className={`text-xs font-bold uppercase tracking-widest text-white/80`}>
                {isBreak ? getTranslation(language, 'pomo.break') : getTranslation(language, 'pomo.focus')}
             </span>
           </div>
           <button 
             onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }} 
             className="text-white/40 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-full"
           >
             <X className="w-4 h-4" />
           </button>
        </div>

        {/* Timer Display */}
        <div className="flex justify-center py-2 relative">
            {isActive && (
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white/5 rounded-full blur-3xl animate-pulse" />
            )}
            <span className={`relative text-6xl font-mono font-bold text-white tracking-tighter transition-all duration-500 ${isActive ? 'scale-105 drop-shadow-xl' : ''}`}>
                {formatTime(timeLeft)}
            </span>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 z-10">
          <button
            onClick={(e) => { e.stopPropagation(); toggleTimer(); }}
            className="w-12 h-12 rounded-full bg-white text-black hover:bg-gray-100 hover:scale-105 transition-all flex items-center justify-center shadow-lg hover:shadow-white/20 active:scale-95"
          >
            {isActive ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); resetTimer(); }}
            className="w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 hover:scale-105 transition-all flex items-center justify-center backdrop-blur-sm active:scale-95"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PomodoroTimer;
