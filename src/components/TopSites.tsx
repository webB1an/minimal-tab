import React, { useEffect, useState } from 'react';
import { getTopSites } from '../services/chromeService';
import { ChromeTopSite } from '../types';
import { ExternalLink } from 'lucide-react';

const TopSites: React.FC = () => {
  const [sites, setSites] = useState<ChromeTopSite[]>([]);

  useEffect(() => {
    getTopSites().then(setSites);
  }, []);

  if (sites.length === 0) return null;

  return (
    <div id="top-sites" className="flex flex-wrap justify-center gap-4 animate-fade-in">
      {sites.map((site, index) => (
        <a
          key={index}
          href={site.url}
          className="group flex flex-col items-center justify-center gap-2 p-4 w-24 h-24 bg-black/20 hover:bg-white/10 backdrop-blur-md rounded-2xl transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-white/10"
        >
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl font-bold text-white group-hover:bg-white group-hover:text-black transition-colors">
            {site.title.charAt(0).toUpperCase()}
          </div>
          <span className="text-xs text-white/70 group-hover:text-white truncate w-full text-center">
            {site.title}
          </span>
        </a>
      ))}
    </div>
  );
};

export default TopSites;
