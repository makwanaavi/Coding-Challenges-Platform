import React from 'react';
import { useSelector } from 'react-redux';
import { Award, Lock } from 'lucide-react';
import { RootState } from '../../store';

const BadgeShowcase: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { availableBadges } = useSelector((state: RootState) => state.game);

  if (!user) return null;

  const allBadges = [
    ...user.badges,
    ...availableBadges.filter(badge => !user.badges.find(ub => ub.id === badge.id))
  ];

  const rarityColors = {
    common: 'from-gray-400 to-gray-500',
    rare: 'from-blue-400 to-blue-500',
    epic: 'from-purple-400 to-purple-500',
    legendary: 'from-yellow-400 to-orange-500',
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Award className="w-5 h-5 text-purple-500" />
        <h3 className="font-bold text-lg">Badges</h3>
        <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 rounded-full text-xs font-medium">
          {user.badges.length}
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {allBadges.slice(0, 8).map((badge) => {
          const isUnlocked = user.badges.find(ub => ub.id === badge.id);
          
          return (
            <div
              key={badge.id}
              className={`relative aspect-square rounded-lg border-2 flex flex-col items-center justify-center p-2 transition-all duration-200 ${
                isUnlocked
                  ? `bg-gradient-to-br ${rarityColors[badge.rarity]} border-transparent text-white hover:scale-105`
                  : 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
              title={badge.description}
            >
              {!isUnlocked && (
                <Lock className="absolute top-1 right-1 w-3 h-3 text-gray-400" />
              )}
              
              <div className="text-lg mb-1">
                {isUnlocked ? badge.icon : '🔒'}
              </div>
              
              <span className={`text-xs font-medium text-center leading-tight ${
                isUnlocked ? 'text-white' : 'text-gray-500 dark:text-gray-400'
              }`}>
                {badge.name}
              </span>
              
              {isUnlocked && (
                <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full bg-gradient-to-r ${rarityColors[badge.rarity]} border-2 border-white dark:border-gray-800`} />
              )}
            </div>
          );
        })}

        {/* Show More Button */}
        {allBadges.length > 8 && (
          <button className="aspect-square rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center text-gray-400 hover:border-purple-400 hover:text-purple-400 transition-colors">
            <span className="text-xs font-medium">+{allBadges.length - 8}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default BadgeShowcase;