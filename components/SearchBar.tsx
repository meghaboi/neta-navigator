
import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { PRELOADED_POLITICIANS, PoliticianRef } from '../data/politicians';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<PoliticianRef[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim().length > 0) {
      // Simple case-insensitive fuzzy matching
      const filtered = PRELOADED_POLITICIANS.filter(
        (p) =>
          p.name.toLowerCase().includes(value.toLowerCase()) ||
          p.party.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 6); // Limit to top 6 results
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (name: string) => {
    setQuery(name);
    setShowSuggestions(false);
    onSearch(name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      onSearch(query);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-8 relative z-50" ref={containerRef}>
      <form onSubmit={handleSubmit} className="relative">
        <div className={`relative flex items-center w-full h-14 bg-white overflow-hidden border transition-all duration-300 ${showSuggestions && suggestions.length > 0 ? 'rounded-t-2xl border-brand-200 shadow-lg' : 'rounded-full border-gray-200 shadow-sm'}`}>
          <div className="grid place-items-center h-full w-12 text-gray-300 pl-2">
            <Search className="h-5 w-5" />
          </div>

          <input
            className="peer h-full w-full outline-none text-gray-700 px-2 bg-transparent text-lg"
            type="text"
            id="search"
            autoComplete="off"
            placeholder="Search for a leader (e.g., 'Nitin Gadkari')"
            value={query}
            onChange={handleInputChange}
            onFocus={() => {
              if (query.trim().length > 0) setShowSuggestions(true);
            }}
            disabled={isLoading}
          />

          <div className="pr-2">
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className={`rounded-full px-6 py-2 font-medium transition-colors text-sm ${
                isLoading || !query.trim()
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-brand-600 text-white hover:bg-brand-700'
              }`}
            >
              {isLoading ? '...' : 'Analyze'}
            </button>
          </div>
        </div>
      </form>

      {/* Recommendations Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute w-full bg-white border-x border-b border-gray-100 rounded-b-2xl shadow-xl overflow-hidden animate-fade-in top-14">
          <div className="px-4 py-2 bg-gray-50 text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Recommendations
          </div>
          <ul>
            {suggestions.map((person, index) => (
              <li key={index}>
                <button
                  onClick={() => handleSuggestionClick(person.name)}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-blue-50 transition-colors text-left group border-b border-gray-50 last:border-0"
                >
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-800 group-hover:text-brand-700">
                      {person.name}
                    </span>
                    <span className="text-xs text-gray-500">
                      {person.role} • <span className="text-brand-600">{person.state}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold group-hover:bg-white group-hover:shadow-sm">
                      {person.party}
                    </span>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-brand-500" />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* No results state for suggestions (optional) */}
      {showSuggestions && query.length > 2 && suggestions.length === 0 && (
        <div className="absolute w-full bg-white border border-gray-100 rounded-lg shadow-lg mt-2 p-4 text-center text-gray-500 text-sm">
          No recommendations found in our database.<br/>
          <span className="text-xs text-brand-600">Press Enter to search via AI anyway.</span>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
