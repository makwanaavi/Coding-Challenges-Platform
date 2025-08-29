import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Filter, X } from 'lucide-react';
import { RootState } from '../../store';
import { setFilters, clearFilters } from '../../store/slices/challengesSlice';
import { ChallengeType, ProgrammingLanguage } from '../../types';

const ChallengeFilters: React.FC = () => {
  const dispatch = useDispatch();
  const { filters } = useSelector((state: RootState) => state.challenges);

  const difficulties = ['beginner', 'intermediate', 'expert'];
  const types: ChallengeType[] = ['mcq', 'code-writing', 'debugging', 'output-prediction', 'drag-drop', 'timed', 'project', 'hidden-tests'];
  const languages: ProgrammingLanguage[] = ['javascript', 'python', 'cpp', 'java'];

  const typeLabels = {
    'mcq': 'Multiple Choice',
    'code-writing': 'Code Writing',
    'debugging': 'Debugging',
    'output-prediction': 'Output Prediction',
    'drag-drop': 'Drag & Drop',
    'timed': 'Timed Challenge',
    'project': 'Project',
    'hidden-tests': 'Hidden Tests',
  };

  const languageLabels = {
    'javascript': 'JavaScript',
    'python': 'Python',
    'cpp': 'C++',
    'java': 'Java',
  };

  const handleDifficultyToggle = (difficulty: string) => {
    const updated = filters.difficulty.includes(difficulty)
      ? filters.difficulty.filter(d => d !== difficulty)
      : [...filters.difficulty, difficulty];
    dispatch(setFilters({ difficulty: updated }));
  };

  const handleTypeToggle = (type: ChallengeType) => {
    const updated = filters.type.includes(type)
      ? filters.type.filter(t => t !== type)
      : [...filters.type, type];
    dispatch(setFilters({ type: updated }));
  };

  const handleLanguageToggle = (language: ProgrammingLanguage) => {
    const updated = filters.language.includes(language)
      ? filters.language.filter(l => l !== language)
      : [...filters.language, language];
    dispatch(setFilters({ language: updated }));
  };

  const hasActiveFilters = 
    filters.difficulty.length > 0 || 
    filters.type.length > 0 || 
    filters.language.length > 0 || 
    filters.tags.length > 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-purple-500" />
          <h2 className="font-bold text-lg">Filters</h2>
        </div>
        
        {hasActiveFilters && (
          <button
            onClick={() => dispatch(clearFilters())}
            className="flex items-center space-x-1 px-3 py-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Difficulty */}
        <div>
          <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-3">Difficulty</h3>
          <div className="flex flex-wrap gap-2">
            {difficulties.map((difficulty) => (
              <button
                key={difficulty}
                onClick={() => handleDifficultyToggle(difficulty)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filters.difficulty.includes(difficulty)
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {difficulty}
              </button>
            ))}
          </div>
        </div>

        {/* Challenge Type */}
        <div>
          <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-3">Type</h3>
          <div className="grid grid-cols-2 gap-2">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => handleTypeToggle(type)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-left ${
                  filters.type.includes(type)
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {typeLabels[type]}
              </button>
            ))}
          </div>
        </div>

        {/* Programming Language */}
        <div>
          <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-3">Language</h3>
          <div className="grid grid-cols-2 gap-2">
            {languages.map((language) => (
              <button
                key={language}
                onClick={() => handleLanguageToggle(language)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filters.language.includes(language)
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {languageLabels[language]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengeFilters;