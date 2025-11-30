import React from 'react';
import { ArrowLeft, User, Home, CreditCard, Users, MapPin, CheckCircle, Calendar } from 'lucide-react';

export default function VoterResult({ voter, onBack, notFound, searchQuery }) {
  if (notFound) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-white flex items-center justify-center p-4 sm:p-6">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
            <User className="text-red-400 w-8 h-8 sm:w-10 sm:h-10" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Voter Not Found</h2>
          <p className="text-gray-500 mb-6 text-sm sm:text-base">
            No voter found with ID: <span className="font-mono font-semibold text-gray-700 break-all">{searchQuery}</span>
          </p>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl hover:from-orange-600 hover:to-amber-600 transition-all shadow-lg font-medium"
          >
            <ArrowLeft size={18} />
            Try Another Search
          </button>
        </div>
      </div>
    );
  }

  if (!voter) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-white">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Search</span>
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* Success Badge */}
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium shadow-sm">
            <CheckCircle size={16} />
            Verified Voter
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-6">
          {/* Tricolor accent */}
          <div className="h-1.5 flex">
            <div className="flex-1 bg-orange-500"></div>
            <div className="flex-1 bg-white"></div>
            <div className="flex-1 bg-green-600"></div>
          </div>

          <div className="p-6 sm:p-8">
            {/* Avatar and Name */}
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                <span className="text-3xl sm:text-4xl font-bold text-white">
                  {voter.name?.charAt(0) || 'V'}
                </span>
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">{voter.name}</h2>
                <p className="text-gray-500 text-sm">Serial No. {voter.serialNo || voter.id}</p>
              </div>
            </div>

            {/* Voter ID - Highlighted */}
            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-orange-100 mb-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                <CreditCard className="text-orange-500" size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-orange-600 font-medium uppercase tracking-wider">Voter ID</p>
                <p className="text-lg sm:text-xl font-bold text-gray-900 font-mono truncate">{voter.voterId}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
          {/* Gender */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <User className="text-orange-500" size={16} />
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Gender</p>
            </div>
            <p className="text-base sm:text-lg font-semibold text-gray-900">
              {voter.gender === 'M' ? 'Male' : 'Female'}
            </p>
            <p className="text-xs text-gray-500">
              {voter.gender === 'M' ? 'पुरुष' : 'महिला'}
            </p>
          </div>

          {/* Age */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="text-orange-500" size={16} />
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Age</p>
            </div>
            <p className="text-base sm:text-lg font-semibold text-gray-900">{voter.age} years</p>
            <p className="text-xs text-gray-500">{voter.age} वर्ष</p>
          </div>
        </div>

        {/* Full width cards */}
        <div className="space-y-3 sm:space-y-4 mb-6">
          {/* Relative */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <Users className="text-orange-500" size={16} />
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                {voter.gender === 'F' ? "Father's / Husband's Name" : "Father's Name"}
              </p>
            </div>
            <p className="text-base sm:text-lg font-semibold text-gray-900">{voter.relative}</p>
          </div>

          {/* House Number */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <Home className="text-orange-500" size={16} />
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">House Number</p>
            </div>
            <p className="text-base sm:text-lg font-semibold text-gray-900">{voter.houseNo}</p>
          </div>

          {/* Polling Location */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border border-orange-100">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="text-orange-500" size={16} />
              <p className="text-xs text-orange-600 font-medium uppercase tracking-wider">Polling Location</p>
            </div>
            <p className="font-semibold text-gray-900">Part 114 - Shalimar Township</p>
            <p className="text-sm text-gray-600">Indore Assembly Constituency, MP</p>
            <p className="text-xs text-gray-500 mt-1">इंदौर विधानसभा क्षेत्र, मध्य प्रदेश</p>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-center">
          <button
            onClick={onBack}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all font-semibold flex items-center justify-center gap-2"
          >
            <ArrowLeft size={18} />
            Search Another Voter
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-400">
            This is made for society use purpose only
          </p>
        </div>
      </div>
    </div>
  );
}
