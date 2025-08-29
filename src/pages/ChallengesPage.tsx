import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Code, Search, SlidersHorizontal } from 'lucide-react';
import { RootState } from '../store';
import { setChallenges } from '../store/slices/challengesSlice';
import { mockChallenges } from '../utils/mockData';
import ChallengeCard from '../components/challenges/ChallengeCard';
import ChallengeFilters from '../components/challenges/ChallengeFilters';

const ChallengesPage: React.FC = () => {
  const dispatch = useDispatch();
  const { challenges, filters } = useSelector((state: RootState) => state.challenges);
  const { user } = useSelector((state: RootState) => state.auth);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    dispatch(setChallenges(mockChallenges));
  }, [dispatch]);

  // Filter challenges based on current filters
  const filteredChallenges = challenges.filter((challenge) => {
    const matchesSearch = challenge.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         challenge.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         challenge.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesDifficulty = filters.difficulty.length === 0 || filters.difficulty.includes(challenge.difficulty);
    const matchesType = filters.type.length === 0 || filters.type.includes(challenge.type);
    const matchesLanguage = filters.language.length === 0 || 
                           filters.language.some(lang => challenge.languages.includes(lang));

    return matchesSearch && matchesDifficulty && matchesType && matchesLanguage;
  });

  const activeFilterCount = 
    filters.difficulty.length + 
    filters.type.length + 
    filters.language.length + 
    filters.tags.length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-white p-8">
        <h1 className="text-3xl font-bold mb-2">Coding Challenges</h1>
        <p className="text-purple-100 text-lg">
          Master algorithms, data structures, and programming concepts
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <span className="px-3 py-1 bg-white/20 rounded-full">
            {filteredChallenges.length} challenges available
          </span>
          <span className="px-3 py-1 bg-white/20 rounded-full">
            {user?.completedChallenges.length || 0} completed
          </span>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search challenges by title, description, or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all ${
            showFilters || activeFilterCount > 0
              ? 'bg-purple-500 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          <SlidersHorizontal className="w-5 h-5" />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="px-2 py-1 bg-white/20 rounded-full text-xs">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        {showFilters && (
          <div className="lg:col-span-1">
            <ChallengeFilters />
          </div>
        )}

        {/* Challenge Grid */}
        <div className={showFilters ? 'lg:col-span-3' : 'lg:col-span-4'}>
          {filteredChallenges.length > 0 ? (
            <>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {searchTerm ? `Search Results (${filteredChallenges.length})` : 'All Challenges'}
                </h2>
                
                <select className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm">
                  <option>Sort by: Newest</option>
                  <option>Sort by: Difficulty</option>
                  <option>Sort by: Popular</option>
                  <option>Sort by: XP Reward</option>
                </select>
              </div>

              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredChallenges.map((challenge) => (
                  <ChallengeCard
                    key={challenge.id}
                    challenge={challenge}
                    isCompleted={user?.completedChallenges.includes(challenge.id)}
                    progress={Math.random() * 100}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <Code className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No challenges found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Try adjusting your search terms or filters
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  dispatch(setChallenges(mockChallenges));
                  setShowFilters(false);
                }}
                className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-colors"
              >
                Browse All Challenges
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChallengesPage;