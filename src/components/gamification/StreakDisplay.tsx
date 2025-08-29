import React from 'react';
import { useSelector } from 'react-redux';
import { Flame, Snowflake } from 'lucide-react';
import { RootState } from '../../store';

const StreakDisplay: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { streakFreeze } = useSelector((state: RootState) => state.game);

  if (!user) return null;

  const streakDays = Array.from({ length: 7 }, (_, i) => {
    const day = new Date();
    day.setDate(day.getDate() - (6 - i));
    return {
      date: day,
      active: i < user.streak,
      today: i === 6,
    };
  });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Flame className="w-5 h-5 text-orange-500" />
          <h3 className="font-bold text-lg">Coding Streak</h3>
        </div>
        
        {streakFreeze && (
          <div className="flex items-center space-x-1 px-2 py-1 bg-blue-100 dark:bg-blue-900/50 rounded-full">
            <Snowflake className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-medium text-blue-600 dark:text-blue-400">Frozen</span>
          </div>
        )}
      </div>

      {/* Streak Counter */}
      <div className="text-center mb-6">
        <div className="text-3xl font-bold text-orange-500 mb-1">
          {user.streak}
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          {user.streak === 1 ? 'day' : 'days'} streak
        </p>
      </div>

      {/* Weekly Calendar */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {streakDays.map((day, index) => (
          <div key={index} className="text-center">
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
              {day.date.toLocaleDateString('en', { weekday: 'short' })[0]}
            </div>
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center ${
                day.active
                  ? 'bg-gradient-to-r from-orange-400 to-red-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700'
              } ${
                day.today
                  ? 'ring-2 ring-orange-400 ring-offset-2 ring-offset-white dark:ring-offset-gray-800'
                  : ''
              }`}
            >
              {day.active && <Flame className="w-3 h-3" />}
            </div>
          </div>
        ))}
      </div>

      {/* Streak Info */}
      <div className="text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {user.streak >= 7 ? (
            <span className="text-orange-600 dark:text-orange-400 font-medium">
              🔥 You're on fire! Keep it up!
            </span>
          ) : (
            `${7 - user.streak} more days to reach weekly goal`
          )}
        </p>
        
        {!streakFreeze && (
          <button className="mt-3 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg transition-colors">
            Use Streak Freeze
          </button>
        )}
      </div>
    </div>
  );
};

export default StreakDisplay;