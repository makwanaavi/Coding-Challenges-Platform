import React from 'react';
import { Trophy, Flame, Code, Crown } from 'lucide-react';
import { LeaderboardEntry } from '../../types';

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  currentUserId?: string;
}

const LeaderboardTable: React.FC<LeaderboardTableProps> = ({ entries, currentUserId }) => {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-500" />;
      case 2:
        return <Trophy className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Trophy className="w-5 h-5 text-orange-500" />;
      default:
        return <span className="w-5 h-5 flex items-center justify-center font-bold text-sm">#{rank}</span>;
    }
  };

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-yellow-500';
      case 2:
        return 'bg-gradient-to-r from-gray-400 to-gray-500';
      case 3:
        return 'bg-gradient-to-r from-orange-400 to-orange-500';
      default:
        return 'bg-gray-100 dark:bg-gray-700';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <Trophy className="w-5 h-5 text-purple-500" />
          <h2 className="font-bold text-xl">Global Leaderboard</h2>
        </div>
      </div>

      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {entries.map((entry) => (
          <div
            key={entry.userId}
            className={`flex items-center space-x-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
              entry.userId === currentUserId ? 'bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500' : ''
            }`}
          >
            {/* Rank */}
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getRankBg(entry.rank)}`}>
              {getRankIcon(entry.rank)}
            </div>

            {/* Avatar */}
            <img
              src={entry.avatar || 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150'}
              alt={entry.username}
              className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-gray-700"
            />

            {/* User Info */}
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-gray-900 dark:text-white truncate">
                {entry.username}
                {entry.userId === currentUserId && (
                  <span className="ml-2 text-purple-500 text-sm">(You)</span>
                )}
              </h4>
              <div className="flex items-center space-x-3 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center space-x-1">
                  <Code className="w-3 h-3" />
                  <span>{entry.completedChallenges} solved</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Flame className="w-3 h-3 text-orange-500" />
                  <span>{entry.streak} days</span>
                </div>
              </div>
            </div>

            {/* XP */}
            <div className="text-right">
              <div className="font-bold text-lg text-purple-600 dark:text-purple-400">
                {entry.xp.toLocaleString()}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">XP</div>
            </div>
          </div>
        ))}
      </div>

      {/* Show More */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 text-center">
        <button className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium text-sm transition-colors">
          View Full Leaderboard
        </button>
      </div>
    </div>
  );
};

export default LeaderboardTable;