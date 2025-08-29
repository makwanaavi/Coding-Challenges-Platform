import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Star, Trophy, Flame, Heart, Zap, Lock, CheckCircle } from 'lucide-react';
import { RootState } from '../store';
import { initializeAchievements } from '../store/slices/gameSlice';

const AchievementsPage: React.FC = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const { achievements } = useSelector((state: RootState) => state.game);

  useEffect(() => {
    dispatch(initializeAchievements());
  }, [dispatch]);

  const iconComponents = {
    Trophy: Trophy,
    Flame: Flame,
    Zap: Zap,
    Heart: Heart,
    Star: Star,
  };

  const categoryColors = {
    challenges: 'from-blue-500 to-cyan-500',
    social: 'from-pink-500 to-rose-500',
    streak: 'from-orange-500 to-red-500',
    special: 'from-purple-500 to-indigo-500',
  };

  const groupedAchievements = achievements.reduce((groups, achievement) => {
    if (!groups[achievement.category]) {
      groups[achievement.category] = [];
    }
    groups[achievement.category].push(achievement);
    return groups;
  }, {} as Record<string, typeof achievements>);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl text-white p-8">
        <div className="flex items-center space-x-3 mb-4">
          <Star className="w-8 h-8" />
          <h1 className="text-3xl font-bold">Achievements</h1>
        </div>
        <p className="text-purple-100 text-lg">
          Track your progress and unlock rewards as you master coding challenges
        </p>
      </div>

      {/* Achievement Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {achievements.filter(a => a.unlocked).length}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Unlocked</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {achievements.length}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Total</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <Flame className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {Math.round((achievements.filter(a => a.unlocked).length / achievements.length) * 100)}%
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Completion</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <Star className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {user?.badges.length || 0}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Badges Earned</p>
        </div>
      </div>

      {/* Achievements by Category */}
      {Object.entries(groupedAchievements).map(([category, categoryAchievements]) => (
        <div key={category} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="font-bold text-xl mb-6 capitalize flex items-center space-x-2">
            <div className={`w-6 h-6 rounded-lg bg-gradient-to-r ${categoryColors[category as keyof typeof categoryColors]} flex items-center justify-center`}>
              <Star className="w-4 h-4 text-white" />
            </div>
            <span>{category} Achievements</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryAchievements.map((achievement) => {
              const IconComponent = iconComponents[achievement.icon as keyof typeof iconComponents] || Star;
              const progressPercentage = (achievement.progress / achievement.maxProgress) * 100;

              return (
                <div
                  key={achievement.id}
                  className={`relative p-6 rounded-xl border-2 transition-all duration-200 ${
                    achievement.unlocked
                      ? `bg-gradient-to-br ${categoryColors[achievement.category]} border-transparent text-white shadow-lg`
                      : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                  }`}
                >
                  {achievement.unlocked && (
                    <div className="absolute top-3 right-3">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                  )}
                  
                  {!achievement.unlocked && (
                    <div className="absolute top-3 right-3">
                      <Lock className="w-4 h-4 text-gray-400" />
                    </div>
                  )}

                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                    achievement.unlocked
                      ? 'bg-white/20'
                      : 'bg-gray-200 dark:bg-gray-600'
                  }`}>
                    <IconComponent className={`w-6 h-6 ${
                      achievement.unlocked ? 'text-white' : 'text-gray-400'
                    }`} />
                  </div>

                  <h3 className={`font-bold text-lg mb-2 ${
                    achievement.unlocked ? 'text-white' : 'text-gray-900 dark:text-white'
                  }`}>
                    {achievement.title}
                  </h3>
                  
                  <p className={`text-sm mb-4 ${
                    achievement.unlocked ? 'text-white/80' : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    {achievement.description}
                  </p>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className={achievement.unlocked ? 'text-white/80' : 'text-gray-600 dark:text-gray-400'}>
                        Progress
                      </span>
                      <span className={`font-medium ${achievement.unlocked ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                        {achievement.progress}/{achievement.maxProgress}
                      </span>
                    </div>
                    
                    <div className={`w-full rounded-full h-2 ${
                      achievement.unlocked ? 'bg-white/20' : 'bg-gray-200 dark:bg-gray-600'
                    }`}>
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          achievement.unlocked
                            ? 'bg-white'
                            : 'bg-gradient-to-r from-purple-500 to-blue-500'
                        }`}
                        style={{ width: `${progressPercentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AchievementsPage;