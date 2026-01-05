import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import SearchBar from './components/SearchBar';
import Dashboard from './components/Dashboard';
import { fetchPoliticianData } from './services/gemini';
import { PoliticianProfile, LoadingState } from './types';

function App() {
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [profileData, setProfileData] = useState<PoliticianProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (name: string) => {
    setLoadingState(LoadingState.LOADING);
    setError(null);
    setProfileData(null);

    try {
      const data = await fetchPoliticianData(name);
      setProfileData(data);
      setLoadingState(LoadingState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError("Unable to retrieve data. Please try again or verify the API key.");
      setLoadingState(LoadingState.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 p-2 rounded-lg">
              <Search className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-700 to-brand-500">
              Neta Navigator
            </span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-brand-600 transition-colors">About</a>
            <a href="#" className="hover:text-brand-600 transition-colors">Methodology</a>
            <a href="#" className="hover:text-brand-600 transition-colors">Sources</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {loadingState === LoadingState.IDLE && (
           <div className="text-center py-20 animate-fade-in">
             <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
               Know Your <span className="text-brand-600">Leaders</span>.
               <br />
               Demand <span className="text-brand-600">Accountability</span>.
             </h1>
             <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
               Access comprehensive profiles, criminal records, asset history, and performance metrics for Indian politicians instantly. Powered by AI.
             </p>
             <SearchBar onSearch={handleSearch} isLoading={false} />
             
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12 opacity-50">
                <div className="p-4 bg-white rounded-lg shadow-sm border border-slate-100">
                   <div className="font-bold text-2xl text-slate-800">543</div>
                   <div className="text-xs text-slate-500 uppercase tracking-wide">MPs Tracked</div>
                </div>
                <div className="p-4 bg-white rounded-lg shadow-sm border border-slate-100">
                   <div className="font-bold text-2xl text-slate-800">4000+</div>
                   <div className="text-xs text-slate-500 uppercase tracking-wide">MLAs Tracked</div>
                </div>
                 <div className="p-4 bg-white rounded-lg shadow-sm border border-slate-100">
                   <div className="font-bold text-2xl text-slate-800">Real-time</div>
                   <div className="text-xs text-slate-500 uppercase tracking-wide">News Analysis</div>
                </div>
                 <div className="p-4 bg-white rounded-lg shadow-sm border border-slate-100">
                   <div className="font-bold text-2xl text-slate-800">100%</div>
                   <div className="text-xs text-slate-500 uppercase tracking-wide">Unbiased</div>
                </div>
             </div>
           </div>
        )}

        {(loadingState === LoadingState.SUCCESS || loadingState === LoadingState.LOADING || loadingState === LoadingState.ERROR) && (
           <>
            <div className={`transition-all duration-500 ${loadingState === LoadingState.IDLE ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
                <div className="flex justify-center mb-8">
                  <SearchBar onSearch={handleSearch} isLoading={loadingState === LoadingState.LOADING} />
                </div>
            </div>
            
            {loadingState === LoadingState.LOADING && (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-12 h-12 text-brand-600 animate-spin mb-4" />
                <p className="text-slate-500 font-medium">Gathering public records and news...</p>
                <p className="text-slate-400 text-sm mt-2">This may take a few seconds.</p>
              </div>
            )}

            {loadingState === LoadingState.ERROR && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center max-w-2xl mx-auto">
                <p className="text-red-600 font-medium">{error}</p>
                <button 
                  onClick={() => setLoadingState(LoadingState.IDLE)}
                  className="mt-4 text-sm text-red-700 underline hover:text-red-800"
                >
                  Return Home
                </button>
              </div>
            )}

            {loadingState === LoadingState.SUCCESS && profileData && (
              <Dashboard data={profileData} />
            )}
           </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-slate-800 p-1.5 rounded text-white">
                <Search className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white">Neta Navigator</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Democratizing political data for the Indian electorate. We aggregate publicly available data to help you make informed decisions.
            </p>
            <p className="text-xs text-slate-500">
              Disclaimer: Data is AI-aggregated from public sources and may contain inaccuracies. Always verify with official ECI affidavits.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Data Sources</h3>
            <ul className="space-y-2 text-sm">
              <li>Election Commission of India</li>
              <li>Lok Sabha / Rajya Sabha Archives</li>
              <li>MyNeta (ADR)</li>
              <li>Google News</li>
            </ul>
          </div>

          <div>
             <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Report Inaccuracy</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-xs text-center">
          &copy; {new Date().getFullYear()} Neta Navigator. Built for democracy.
        </div>
      </footer>
    </div>
  );
}

export default App;