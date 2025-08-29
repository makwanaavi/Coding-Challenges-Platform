import React from 'react';
import { useDispatch } from 'react-redux';
import { Clock, User, Heart, CheckCircle, Trophy, Zap } from 'lucide-react';
import { Challenge } from '../../types';
import { setCurrentChallenge } from '../../store/slices/challengesSlice';
import { setCurrentPage } from '../../store/slices/uiSlice';

interface ChallengeCardProps {
  challenge: Challenge;
  isCompleted?: boolean;
  progress?: number;
}

const ChallengeCard: React.FC<ChallengeCardProps> = ({ 
  challenge, 
  isCompleted = false, 
  progress = 0 
}) => {
  const dispatch = useDispatch();

  const difficultyColors = {
    beginner: 'from-green-500 to-emerald-500',
    intermediate: 'from-yellow-500 to-orange-500',
    expert: 'from-red-500 to-pink-500',
  };

  const typeIcons = {
    'mcq': '📝',
    'code-writing': '💻',
    'debugging': '🐛',
    'output-prediction': '🔮',
    'drag-drop': '🧩',
    'timed': '⏱️',
    'project': '🚀',
    'hidden-tests': '🔒',
  };

  const handleStartChallenge = () => {
    dispatch(setCurrentChallenge(challenge));
    dispatch(setCurrentPage('challenge'));
  };

  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
      {/* Completion Status */}
      {isCompleted && (
        <div className="absolute top-3 right-3 z-10">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-white" />
          </div>
        </div>
      )}

      {/* Progress Bar */}
      {progress > 0 && progress < 100 && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-lg">{typeIcons[challenge.type]}</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${difficultyColors[challenge.difficulty]} text-white`}>
                {challenge.difficulty}
              </span>
            </div>
            
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              {challenge.title}
            </h3>
            
            <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 leading-relaxed">
              {challenge.description}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {challenge.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-md text-xs"
            >
              {tag}
            </span>
          ))}
          {challenge.tags.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-md text-xs">
              +{challenge.tags.length - 3}
            </span>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Trophy className="w-4 h-4" />
              <span>{challenge.xpReward} XP</span>
            </div>
            
            {challenge.timeLimit && (
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{Math.floor(challenge.timeLimit / 60)}m</span>
              </div>
            )}
            
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>{challenge.completions}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <Heart className="w-4 h-4" />
            <span>{challenge.likes}</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleStartChallenge}
          className="w-full py-3 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-medium rounded-lg transition-all duration-200 transform group-hover:scale-105 flex items-center justify-center space-x-2"
        >
          <Zap className="w-4 h-4" />
          <span>{isCompleted ? 'View Solution' : 'Start Challenge'}</span>
        </button>
      </div>
    </div>
  );
};

export default ChallengeCard;