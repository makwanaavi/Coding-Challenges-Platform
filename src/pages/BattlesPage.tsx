import React from 'react';
import { Sword, Users, Clock, Trophy, Zap, Crown, Award } from 'lucide-react';

const BattlesPage: React.FC = () => {
  const activeBattles = [
    {
      id: '1',
      challenge: 'Two Sum Speed Run',
      players: 12,
      timeLeft: '2m 34s',
      difficulty: 'beginner',
      prize: 200,
    },
    {
      id: '2',
      challenge: 'Binary Tree Challenge',
      players: 6,
      timeLeft: '8m 12s',
      difficulty: 'expert',
      prize: 500,
    },
  ];

  const recentBattles = [
    {
      id: '1',
      challenge: 'Array Manipulation',
      winner: 'CodeNinja',
      participants: 8,
      duration: '5m 23s',
      prize: 150,
    },
    {
      id: '2',
      challenge: 'String Algorithms',
      winner: 'AlgorithmMaster',
      participants: 15,
      duration: '12m 45s',
      prize: 300,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-red-600 to-pink-600 rounded-xl text-white p-8">
        <div className="flex items-center space-x-3 mb-4">
          <Sword className="w-8 h-8" />
          <h1 className="text-3xl font-bold">Code Battles</h1>
        </div>
        <p className="text-red-100 text-lg mb-6">
          Compete in real-time coding challenges against other developers
        </p>
        
        <div className="flex flex-wrap gap-4">
          <button className="px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg font-medium transition-all">
            Quick Match
          </button>
          <button className="px-6 py-3 bg-white text-red-600 hover:bg-gray-100 rounded-lg font-medium transition-all">
            Create Private Battle
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Active Battles */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Zap className="w-5 h-5 text-red-500" />
            <h2 className="font-bold text-xl">Live Battles</h2>
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          </div>

          <div className="space-y-4">
            {activeBattles.map((battle) => (
              <div
                key={battle.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-red-300 dark:hover:border-red-700 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {battle.challenge}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    battle.difficulty === 'beginner' ? 'bg-green-100 text-green-700' :
                    battle.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {battle.difficulty}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{battle.players} players</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{battle.timeLeft}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-green-600 dark:text-green-400">
                    <Trophy className="w-4 h-4" />
                    <span>{battle.prize} XP</span>
                  </div>
                </div>

                <button className="w-full py-2 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-lg font-medium transition-all">
                  Join Battle
                </button>
              </div>
            ))}

            {activeBattles.length === 0 && (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <Sword className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No active battles right now</p>
                <p className="text-sm">Create one or wait for others to start!</p>
              </div>
            )}
          </div>
        </div>

        {/* Battle History */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Crown className="w-5 h-5 text-yellow-500" />
            <h2 className="font-bold text-xl">Recent Battles</h2>
          </div>

          <div className="space-y-4">
            {recentBattles.map((battle) => (
              <div
                key={battle.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {battle.challenge}
                  </h3>
                  <div className="flex items-center space-x-1 text-yellow-600 dark:text-yellow-400">
                    <Trophy className="w-4 h-4" />
                    <span className="text-sm font-medium">{battle.prize} XP</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Crown className="w-4 h-4 text-yellow-500" />
                      <span className="font-medium text-gray-900 dark:text-white">{battle.winner}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{battle.participants} participants</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{battle.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-6 py-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-gray-600 dark:text-gray-400 hover:border-red-400 hover:text-red-500 transition-all">
            View Battle History
          </button>
        </div>
      </div>

      {/* Battle Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">0</h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Battles Won</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <Sword className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">0</h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Battles Participated</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <Award className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">-</h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Best Time</p>
        </div>
      </div>
    </div>
  );
};

export default BattlesPage;