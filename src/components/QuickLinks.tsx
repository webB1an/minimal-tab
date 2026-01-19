
import React, { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { Link, Language } from '../types';
import { getQuickLinks, saveQuickLinks } from '../services/chromeService';
import { getTranslation } from '../utils/i18n';

interface QuickLinksProps {
    language: Language;
}

const QuickLinks: React.FC<QuickLinksProps> = ({ language }) => {
  const [links, setLinks] = useState<Link[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');

  useEffect(() => {
    getQuickLinks().then(setLinks);
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newUrl) return;

    let url = newUrl;
    if (!/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
    }

    const newLink: Link = {
        id: Date.now().toString(),
        title: newTitle,
        url: url
    };
    
    const updated = [...links, newLink];
    setLinks(updated);
    saveQuickLinks(updated);
    
    setNewTitle('');
    setNewUrl('');
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    const updated = links.filter(l => l.id !== id);
    setLinks(updated);
    saveQuickLinks(updated);
  };

  const getFaviconUrl = (urlStr: string) => {
      try {
          const url = new URL(urlStr);
          return `https://www.google.com/s2/favicons?domain=${url.hostname}&sz=32`;
      } catch (e) {
          return '';
      }
  };

  return (
    <div id="quick-links" className="w-full flex justify-center animate-fade-in z-20">
        <div className="flex flex-wrap items-center justify-center gap-3 max-w-3xl px-4">
            {links.map(link => (
                <div key={link.id} className="group relative">
                    <a 
                        href={link.url}
                        className="flex items-center gap-2 px-3 py-1.5 bg-black/20 hover:bg-white/10 backdrop-blur-md rounded-full border border-white/5 hover:border-white/20 transition-all text-sm text-white/80 hover:text-white"
                    >
                         <img 
                            src={getFaviconUrl(link.url)}
                            alt="" 
                            className="w-3.5 h-3.5 rounded-sm opacity-80 group-hover:opacity-100"
                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                        />
                        <span className="max-w-[120px] truncate">{link.title}</span>
                    </a>
                    <button
                        onClick={(e) => { e.preventDefault(); handleDelete(link.id); }}
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 rounded-full text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-red-600 scale-75 group-hover:scale-100 z-10"
                        title="Remove"
                    >
                        <X className="w-2.5 h-2.5" />
                    </button>
                </div>
            ))}
            
            {isAdding ? (
                <form onSubmit={handleAdd} className="flex items-center gap-1 p-1 bg-black/40 backdrop-blur-md rounded-full border border-white/20 shadow-lg">
                    <input 
                        className="bg-transparent border-none outline-none text-xs text-white px-2 w-20 placeholder-white/30"
                        placeholder={getTranslation(language, 'links.name')}
                        value={newTitle}
                        onChange={e => setNewTitle(e.target.value)}
                        autoFocus
                    />
                    <div className="w-px h-3 bg-white/20"></div>
                    <input 
                        className="bg-transparent border-none outline-none text-xs text-white px-2 w-32 placeholder-white/30"
                        placeholder={getTranslation(language, 'links.url')}
                        value={newUrl}
                        onChange={e => setNewUrl(e.target.value)}
                    />
                    <button type="submit" className="p-1 hover:bg-green-500/20 rounded-full text-white/70 hover:text-green-400 transition-colors">
                        <Plus className="w-3 h-3" />
                    </button>
                    <button type="button" onClick={() => setIsAdding(false)} className="p-1 hover:bg-red-500/20 rounded-full text-white/70 hover:text-red-400 transition-colors">
                         <X className="w-3 h-3" />
                    </button>
                </form>
            ) : (
                <button 
                    onClick={() => setIsAdding(true)}
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all text-white/50 hover:text-white"
                    title={getTranslation(language, 'links.add')}
                >
                    <Plus className="w-4 h-4" />
                </button>
            )}
        </div>
    </div>
  );
};

export default QuickLinks;
