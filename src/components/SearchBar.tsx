
import React, { useState, useEffect, useRef } from 'react';
import { Search, Bookmark } from 'lucide-react';
import { searchBookmarks } from '../services/chromeService';
import { ChromeBookmark, Language } from '../types';
import { getTranslation } from '../utils/i18n';

interface SearchBarProps {
    language: Language;
}

const SearchBar: React.FC<SearchBarProps> = ({ language }) => {
  const [query, setQuery] = useState('');
  const [bookmarkResults, setBookmarkResults] = useState<ChromeBookmark[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchBookmarks = async () => {
      if (query.trim().length > 0) {
        try {
          const results = await searchBookmarks(query);
          setBookmarkResults(results);
        } catch (e) {
          console.error("Error searching bookmarks:", e);
          setBookmarkResults([]);
        }
      } else {
        setBookmarkResults([]);
      }
      setSelectedIndex(-1);
    };
    const debounce = setTimeout(fetchBookmarks, 200);
    return () => clearTimeout(debounce);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsFocused(false);
        setSelectedIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query) return;

    let targetUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;

    // If a bookmark is selected (index > 0 maps to bookmarkResults[index - 1])
    if (selectedIndex > 0 && bookmarkResults[selectedIndex - 1]) {
      targetUrl = bookmarkResults[selectedIndex - 1].url || targetUrl;
    }

    window.location.href = targetUrl;
    setIsFocused(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!query) return;

    // Item 0 is "Google Search", Items 1..N are bookmarks
    const totalItems = 1 + bookmarkResults.length;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % totalItems);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      // Add totalItems to handle negative modulo correctly in JS
      setSelectedIndex((prev) => (prev - 1 + totalItems) % totalItems);
    } else if (e.key === 'Enter') {
      // If user hasn't selected anything specific (-1), default submit handles it.
      // If user HAS selected something (>=0), we prevent default and handle manually.
      if (selectedIndex !== -1) {
        e.preventDefault();
        handleSearch();
      }
    } else if (e.key === 'Escape') {
      setIsFocused(false);
      (e.target as HTMLInputElement).blur();
    }
  };

  return (
    <div ref={wrapperRef} id="search-container" className="w-full max-w-2xl relative z-50">
      <form onSubmit={handleSearch} className={`relative flex items-center transition-all duration-300 transform ${isFocused ? 'scale-105' : ''}`}>
        <Search className="absolute left-4 w-5 h-5 text-white/60 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder={getTranslation(language, 'search.placeholder')}
          className="w-full bg-black/30 backdrop-blur-xl border border-white/10 text-white placeholder-white/50 rounded-full py-4 pl-12 pr-6 outline-none focus:bg-black/50 focus:border-white/30 transition-all shadow-lg"
          autoComplete="off"
        />
      </form>

      {/* Dropdown Results */}
      {isFocused && (query.length > 0) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-black/80 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden shadow-2xl animate-fade-in">
          
          {/* Default Search Option (Index 0) */}
          <div
            onClick={() => handleSearch()}
            onMouseEnter={() => setSelectedIndex(0)}
            className={`flex items-center gap-3 px-5 py-3 cursor-pointer transition-colors text-white ${
              selectedIndex === 0 ? 'bg-white/20' : 'hover:bg-white/10'
            }`}
          >
            <Search className="w-4 h-4 text-blue-300" />
            <span className="truncate">{getTranslation(language, 'search.google')}: <span className="font-semibold">{query}</span></span>
          </div>

          {/* Bookmarks (Indices 1..N) */}
          {bookmarkResults.length > 0 && (
            <>
              <div className="px-5 py-2 text-xs font-bold text-white/40 uppercase tracking-wider border-t border-white/5">
                {getTranslation(language, 'search.bookmarks')}
              </div>
              {bookmarkResults.map((b, index) => {
                const itemIndex = index + 1;
                const isSelected = selectedIndex === itemIndex;
                return (
                  <a
                    key={b.id}
                    href={b.url}
                    onMouseEnter={() => setSelectedIndex(itemIndex)}
                    onClick={() => setIsFocused(false)}
                    className={`flex items-center gap-3 px-5 py-3 transition-colors text-white group ${
                      isSelected ? 'bg-white/20' : 'hover:bg-white/10'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-yellow-300' : 'text-yellow-400 group-hover:text-yellow-300'}`} />
                    <div className="flex flex-col overflow-hidden">
                      <span className="truncate font-medium">{b.title}</span>
                      <span className="truncate text-xs text-white/50">{b.url}</span>
                    </div>
                  </a>
                );
              })}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
