import React, { useState } from 'react';
import { Copy, Search, Check, Sparkles, Info } from 'lucide-react';

const PLATFORM_CATEGORIES = {
  "Professional": [
    { id: "linkedin.com", name: "LinkedIn" },
    { id: "xing.com", name: "Xing" },
    { id: "crunchbase.com", name: "Crunchbase" }
  ],
  "Social Media": [
    { id: "facebook.com", name: "Facebook" },
    { id: "twitter.com", name: "Twitter / X" },
    { id: "instagram.com", name: "Instagram" },
    { id: "tiktok.com", name: "TikTok" },
    { id: "reddit.com", name: "Reddit" },
    { id: "pinterest.com", name: "Pinterest" },
    { id: "snapchat.com", name: "Snapchat" }
  ],
  "Audio, Video & Content": [
    { id: "youtube.com", name: "YouTube" },
    { id: "vimeo.com", name: "Vimeo" },
    { id: "spotify.com", name: "Spotify" },
    { id: "soundcloud.com", name: "SoundCloud" },
    { id: "medium.com", name: "Medium" },
    { id: "quora.com", name: "Quora" }
  ],
  "Messaging & Community": [
    { id: "t.me", name: "Telegram" },
    { id: "discord.com", name: "Discord" },
    { id: "whatsapp.com", name: "WhatsApp" },
    { id: "meetup.com", name: "Meetup" }
  ],
  "Developers & Creators": [
    { id: "github.com", name: "GitHub" },
    { id: "behance.net", name: "Behance" },
    { id: "dribbble.com", name: "Dribbble" },
    { id: "patreon.com", name: "Patreon" }
  ]
};

export default function App() {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['linkedin.com']);
  const [emailDomain, setEmailDomain] = useState('@gmail.com');
  const [generatedCode, setGeneratedCode] = useState('');
  const [copied, setCopied] = useState(false);

  const togglePlatform = (id: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const selectAllPlatforms = () => {
    const allIds = Object.values(PLATFORM_CATEGORIES).flat().map(p => p.id);
    setSelectedPlatforms(allIds);
  };

  const clearPlatforms = () => {
    setSelectedPlatforms([]);
  };

  const handleGenerate = () => {
    let siteQuery = '';
    if (selectedPlatforms.length === 1) {
      siteQuery = `site:${selectedPlatforms[0]}`;
    } else if (selectedPlatforms.length > 1) {
      siteQuery = `(${selectedPlatforms.map(p => `site:${p}`).join(' OR ')})`;
    }

    const code = `${siteQuery} "${keyword}" "${location}" "${emailDomain}"`.trim();
    setGeneratedCode(code);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!generatedCode) return;
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSearch = () => {
    if (!generatedCode) return;
    const url = `https://www.google.com/search?q=${encodeURIComponent(generatedCode)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden my-8">
        {/* Header */}
        <div className="bg-indigo-600 p-6 text-white text-center">
          <div className="flex justify-center mb-3">
            <div className="p-3 bg-white/10 rounded-xl">
              <Sparkles className="w-8 h-8 text-indigo-100" />
            </div>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Smart Lead Gen Search Tool</h1>
          <p className="text-indigo-200 mt-2 text-sm">Generate targeted Google Dorks across multiple platforms</p>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Keyword */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">Target Keyword/Profession</label>
              <input
                type="text"
                placeholder="e.g., Engineer, CEO"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-slate-900 placeholder:text-slate-400"
              />
            </div>

            {/* Location */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">Location</label>
              <input
                type="text"
                placeholder="e.g., London, USA"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-slate-900 placeholder:text-slate-400"
              />
            </div>

            {/* Email Domain */}
            <div className="space-y-1.5 md:col-span-2">
              <label className="block text-sm font-medium text-slate-700">Email Domain</label>
              <select
                value={emailDomain}
                onChange={(e) => setEmailDomain(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-slate-900 appearance-none"
              >
                <option value="@gmail.com">@gmail.com</option>
                <option value="@yahoo.com">@yahoo.com</option>
                <option value="@hotmail.com">@hotmail.com</option>
                <option value="@outlook.com">@outlook.com</option>
                <option value="">Any (Leave blank)</option>
              </select>
            </div>

            {/* Platforms Multi-Select */}
            <div className="space-y-2 md:col-span-2">
              <div className="flex justify-between items-center">
                <label className="block text-sm font-medium text-slate-700">Platforms to Search</label>
                <div className="space-x-3">
                  <button onClick={selectAllPlatforms} className="text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors">Select All</button>
                  <button onClick={clearPlatforms} className="text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors">Clear</button>
                </div>
              </div>
              
              <div className="max-h-64 overflow-y-auto p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-5">
                {Object.entries(PLATFORM_CATEGORIES).map(([category, platforms]) => (
                  <div key={category}>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {platforms.map(p => (
                        <button
                          key={p.id}
                          onClick={() => togglePlatform(p.id)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all ${
                            selectedPlatforms.includes(p.id)
                              ? 'bg-indigo-100 border-indigo-300 text-indigo-800 shadow-sm'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300'
                          }`}
                        >
                          {p.name}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-blue-50 text-blue-800 p-4 rounded-xl flex gap-3 items-start text-sm">
            <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <p>
              <strong>Note on Messaging:</strong> Google Dorks help you <em>find</em> leads and their contact info across platforms. To actually send messages, you will need to manually visit their profiles or use dedicated outreach automation software.
            </p>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!keyword || !location || selectedPlatforms.length === 0}
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            Generate Search Code
          </button>

          {/* Output Section */}
          {generatedCode && (
            <div className="mt-6 pt-6 border-t border-slate-100 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700">Generated Search Code</label>
                <div className="relative">
                  <textarea
                    readOnly
                    value={generatedCode}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-mono text-sm resize-none focus:outline-none shadow-inner"
                    rows={4}
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleCopy}
                  className="flex-1 py-3 px-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy to Clipboard'}
                </button>
                <button
                  onClick={handleSearch}
                  className="flex-1 py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <Search className="w-4 h-4" />
                  Search on Google
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
