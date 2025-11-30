import React, { useState } from 'react';
import { Search, Users, Shield, MapPin } from 'lucide-react';

export default function LandingPage({ onSearch }) {
  const [voterId, setVoterId] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!voterId.trim()) return;
    
    setIsSearching(true);
    setTimeout(() => {
      onSearch(voterId.trim());
      setIsSearching(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Mobile Header Image - Shows on mobile only */}
      <div className="lg:hidden h-48 sm:h-64 relative overflow-hidden">
        <img 
          src="/painting.jpg" 
          alt="Rajwada Palace, Indore"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-amber-50"></div>
        <div className="absolute bottom-3 left-4 right-4">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md inline-block">
            <p className="text-xs font-semibold text-gray-800">राजवाड़ा, इंदौर</p>
          </div>
        </div>
      </div>

      {/* Left Content Section */}
      <div className="flex-1 flex flex-col justify-center px-5 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-12 bg-gradient-to-br from-amber-50 via-orange-50 to-white">
        <div className="max-w-xl mx-auto lg:mx-0 w-full">
          {/* Logo / Branding */}
          <div className="flex items-center gap-3 mb-8 lg:mb-12">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg sm:text-xl">ई</span>
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-900">Electoral Roll</h1>
              <p className="text-xs text-gray-500">भारत निर्वाचन आयोग • 2025</p>
            </div>
          </div>

          {/* Hero Text */}
          <div className="mb-8 lg:mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight mb-3 lg:mb-4">
              Find Your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-600">
                Voter Details
              </span>
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              Search the Electoral Roll for Part 114
            </p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="mb-8 lg:mb-10">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter Voter ID / मतदाता पहचान संख्या
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={voterId}
                  onChange={(e) => setVoterId(e.target.value.toUpperCase())}
                  placeholder="e.g., WXJ1234567"
                  className="w-full h-12 sm:h-14 pl-12 pr-4 text-base sm:text-lg border-2 border-gray-200 rounded-xl bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all uppercase tracking-wider font-mono shadow-sm"
                  autoComplete="off"
                />
              </div>
              
              <button
                type="submit"
                disabled={!voterId.trim() || isSearching}
                className="h-12 sm:h-14 px-6 sm:px-8 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {isSearching ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Searching...</span>
                  </>
                ) : (
                  <span>Search</span>
                )}
              </button>
            </div>
          </form>

          {/* Info Cards */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6 lg:mb-10">
            <div className="bg-white/80 backdrop-blur rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-100 shadow-sm">
              <Users size={18} className="text-orange-500 mb-1 sm:mb-2 sm:w-5 sm:h-5" />
              <p className="text-xl sm:text-2xl font-bold text-gray-900">1000+</p>
              <p className="text-xs text-gray-500">Voters</p>
            </div>
            <div className="bg-white/80 backdrop-blur rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-100 shadow-sm">
              <Shield size={18} className="text-green-500 mb-1 sm:mb-2 sm:w-5 sm:h-5" />
              <p className="text-xl sm:text-2xl font-bold text-gray-900">100%</p>
              <p className="text-xs text-gray-500">Verified</p>
            </div>
            <div className="bg-white/80 backdrop-blur rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-100 shadow-sm">
              <MapPin size={18} className="text-blue-500 mb-1 sm:mb-2 sm:w-5 sm:h-5" />
              <p className="text-xl sm:text-2xl font-bold text-gray-900">114</p>
              <p className="text-xs text-gray-500">Part No.</p>
            </div>
          </div>

          {/* Location Info */}
          <div className="flex items-start sm:items-center gap-2 text-gray-500 text-xs sm:text-sm">
            <MapPin size={14} className="flex-shrink-0 mt-0.5 sm:mt-0" />
            <span>शालीमार टाउनशिप, इंदौर विधानसभा निर्वाचन क्षेत्र, मध्य प्रदेश</span>
          </div>

          {/* Footer */}
          <div className="mt-8 lg:mt-12 pt-4 lg:pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-400 text-center lg:text-left">
              This is made for society use purpose only
            </p>
          </div>
        </div>
      </div>

      {/* Right Image Section - Desktop only */}
      <div className="hidden lg:block w-1/2 xl:w-[45%] relative overflow-hidden">
        {/* The Rajwada Palace painting */}
        <img 
          src="/painting.jpg" 
          alt="Rajwada Palace, Indore"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Subtle gradient overlay for blending */}
        <div className="absolute inset-0 bg-gradient-to-r from-amber-50/60 via-transparent to-transparent z-10"></div>
        
        {/* Bottom caption */}
        <div className="absolute bottom-6 left-6 right-6 z-20">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg px-4 py-3 shadow-lg">
            <p className="text-sm font-semibold text-gray-800">राजवाड़ा, इंदौर</p>
            <p className="text-xs text-gray-500">Historic Palace • Indore, Madhya Pradesh</p>
          </div>
        </div>
      </div>
    </div>
  );
}
