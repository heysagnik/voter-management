import React, { useState } from 'react';
import axios from 'axios';
import LandingPage from './components/LandingPage';
import VoterResult from './components/VoterResult';

const API_URL = '/api';

export default function App() {
  const [view, setView] = useState('landing'); // 'landing', 'result', 'not-found'
  const [searchedVoter, setSearchedVoter] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (voterId) => {
    setSearchQuery(voterId);
    setLoading(true);
    
    try {
      // Search for voter by ID
      const response = await axios.get(`${API_URL}/voters`);
      const voters = response.data;
      
      // Find voter by voterId (case insensitive)
      const found = voters.find(v => 
        v.voterId?.toLowerCase() === voterId.toLowerCase() ||
        v.voterId?.toLowerCase().includes(voterId.toLowerCase())
      );
      
      if (found) {
        setSearchedVoter(found);
        setView('result');
      } else {
        setSearchedVoter(null);
        setView('not-found');
      }
    } catch (err) {
      console.error('Error searching voter:', err);
      setSearchedVoter(null);
      setView('not-found');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setView('landing');
    setSearchedVoter(null);
    setSearchQuery('');
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Searching voter records...</p>
        </div>
      </div>
    );
  }

  // Render based on view state
  switch (view) {
    case 'result':
      return <VoterResult voter={searchedVoter} onBack={handleBack} />;
    case 'not-found':
      return <VoterResult notFound={true} searchQuery={searchQuery} onBack={handleBack} />;
    default:
      return <LandingPage onSearch={handleSearch} />;
  }
}
