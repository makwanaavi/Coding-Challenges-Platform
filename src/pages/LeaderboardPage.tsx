/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Trophy, Medal, Award, Crown } from 'lucide-react';
import { RootState } from '../store';
import { setLeaderboard } from '../store/slices/gameSlice';
import { mockLeaderboard } from '../utils/mockData';
import LeaderboardTable from '../components/leaderboard/LeaderboardTable';

const LeaderboardPage: React.FC = () => {
  const dispatch = useDispatch();
  const { leaderboard } = useSelector((state: RootState) => state.game);
  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    dispatch(setLeaderboard(mockLeaderboard));
  }, [dispatch]);

  const topThree = leaderboard.slice(0, 3);
  const restOfLeaderboard = leaderboard.slice(3);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-xl text-white p-8">
        <div className="flex items-center space-x-3 mb-4">
          <Trophy className="w-8 h-8" />
          <h1 className="text-3xl font-bold">Global Leaderboard</h1>
        </div>
        <p className="text-yellow-100 text-lg">
          See how you stack up against coders worldwide
        </p>
      </div>

      {/* Top 3 Podium */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-xl font-bold text-center mb-8">🏆 Top Performers 🏆</h2>
        
        <div className="flex justify-center items-end space-x-8">
          {/* Second Place */}
          {topThree[1] && (
            <div className="text-center">
              <div className="relative mb-4">
                <img
                  src={topThree[1].avatar || 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=150'}
                  alt={topThree[1].username}
                  className="w-20 h-20 rounded-full object-cover mx-auto border-4 border-gray-300"
                />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                  <Medal className="w-4 h-4 text-white" />
                </div>
              </div>
              <h3 className="font-bold text-lg">{topThree[1].username}</h3>
              <p className="text-gray-600 dark:text-gray-400">{topThree[1].xp.toLocaleString()} XP</p>
              <div className="w-24 h-16 bg-gradient-to-t from-gray-400 to-gray-300 rounded-t-lg mx-auto mt-4 flex items-end justify-center pb-2">
                <span className="text-white font-bold text-xl">2</span>
              </div>
            </div>
          )}

          {/* First Place */}
          {topThree[0] && (
            <div className="text-center">
              <div className="relative mb-4">
                <img
                  src={topThree[0].avatar || 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150'}
                  alt={topThree[0].username}
                  className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-yellow-400 ring-4 ring-yellow-200"
                />
                <div className="absolute -top-3 -right-1 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
                  <Crown className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="font-bold text-xl">{topThree[0].username}</h3>
              <p className="text-gray-600 dark:text-gray-400">{topThree[0].xp.toLocaleString()} XP</p>
              <div className="w-28 h-20 bg-gradient-to-t from-yellow-400 to-yellow-300 rounded-t-lg mx-auto mt-4 flex items-end justify-center pb-2">
                <span className="text-white font-bold text-2xl">1</span>
              </div>
            </div>
          )}

          {/* Third Place */}
          {topThree[2] && (
            <div className="text-center">
              <div className="relative mb-4">
                <img
                  src={topThree[2].avatar || 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150'}
                  alt={topThree[2].username}
                  className="w-20 h-20 rounded-full object-cover mx-auto border-4 border-orange-300"
                />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
                  <Award className="w-4 h-4 text-white" />
                </div>
              </div>
              <h3 className="font-bold text-lg">{topThree[2].username}</h3>
              <p className="text-gray-600 dark:text-gray-400">{topThree[2].xp.toLocaleString()} XP</p>
              <div className="w-24 h-12 bg-gradient-to-t from-orange-400 to-orange-300 rounded-t-lg mx-auto mt-4 flex items-end justify-center pb-2">
                <span className="text-white font-bold text-xl">3</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Full Leaderboard */}
      <LeaderboardTable entries={leaderboard} currentUserId={user?.id} />

      {/* User's Position (if not in top 10) */}
      {user && !leaderboard.slice(0, 10).find(entry => entry.userId === user.id) && (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold mb-3 text-center">Your Position</h3>
          <div className="flex items-center space-x-4 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border-l-4 border-purple-500">
            <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
              #{Math.floor(Math.random() * 900) + 100}
            </div>
            <img
              src={user.avatar || 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150'}
              alt={user.username}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex-1">
              <h4 className="font-semibold">{user.username} (You)</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {user.completedChallenges.length} challenges solved
              </p>
            </div>
            <div className="text-right">
              <div className="font-bold text-lg text-purple-600 dark:text-purple-400">
                {user.xp.toLocaleString()}
              </div>
              <div className="text-xs text-gray-500">XP</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaderboardPage;