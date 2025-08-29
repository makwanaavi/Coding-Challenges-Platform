import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Code, Trophy, Flame, TrendingUp, Users } from "lucide-react";
import { RootState } from "../store";
import { setChallenges } from "../store/slices/challengesSlice";
import { setLeaderboard } from "../store/slices/gameSlice";
import { mockChallenges, mockLeaderboard } from "../utils/mockData";
import ChallengeCard from "../components/challenges/ChallengeCard";
import XPProgress from "../components/gamification/XPProgress";
import StreakDisplay from "../components/gamification/StreakDisplay";
import BadgeShowcase from "../components/gamification/BadgeShowcase";

const Dashboard: React.FC = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const { challenges } = useSelector((state: RootState) => state.challenges);
  const { leaderboard } = useSelector((state: RootState) => state.game);

  useEffect(() => {
    // Initialize mock data
    dispatch(setChallenges(mockChallenges));
    dispatch(setLeaderboard(mockLeaderboard));
  }, [dispatch]);

  const stats = [
    {
      label: "Challenges Solved",
      value: user?.completedChallenges.length || 0,
      icon: Code,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Current Streak",
      value: `${user?.streak || 0} days`,
      icon: Flame,
      color: "from-orange-500 to-red-500",
    },
    {
      label: "Total XP",
      value: user?.xp?.toLocaleString() || "0",
      icon: Trophy,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Global Rank",
      value: `#${Math.floor(Math.random() * 1000) + 1}`,
      icon: TrendingUp,
      color: "from-green-500 to-emerald-500",
    },
  ];

  const recentChallenges = challenges.slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 rounded-xl text-white p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-white/10" />
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {user?.username || "Coder"}! 👋
          </h1>
          <p className="text-purple-100 text-lg">
            Ready to level up your coding skills today?
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <button className="px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg font-medium transition-all">
              Continue Learning Path
            </button>
            <button className="px-6 py-3 bg-white text-purple-600 hover:bg-gray-100 rounded-lg font-medium transition-all">
              Start Daily Challenge
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-all duration-200"
            >
              <div
                className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center mb-4`}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Progress Section */}
          <XPProgress />

          {/* Recent Challenges */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Continue Your Journey
              </h2>
              <button className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium text-sm">
                View All
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {recentChallenges.map((challenge) => (
                <ChallengeCard
                  key={challenge.id}
                  challenge={challenge}
                  isCompleted={user?.completedChallenges.includes(challenge.id)}
                  progress={Math.random() * 100}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Streak Display */}
          <StreakDisplay />

          {/* Badge Showcase */}
          <BadgeShowcase />

          {/* Mini Leaderboard */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-purple-500" />
                <h3 className="font-bold text-lg">Top Coders</h3>
              </div>
              <button className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 text-sm font-medium">
                View All
              </button>
            </div>

            <div className="space-y-3">
              {leaderboard.slice(0, 5).map((entry, index) => (
                <div key={entry.userId} className="flex items-center space-x-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      index === 0
                        ? "bg-yellow-100 text-yellow-700"
                        : index === 1
                        ? "bg-gray-100 text-gray-700"
                        : index === 2
                        ? "bg-orange-100 text-orange-700"
                        : "bg-gray-50 text-gray-600"
                    }`}
                  >
                    {entry.rank}
                  </div>

                  <img
                    src={
                      entry.avatar ||
                      "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150"
                    }
                    alt={entry.username}
                    className="w-8 h-8 rounded-full object-cover"
                  />

                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-900 dark:text-white truncate">
                      {entry.username}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-semibold text-sm text-purple-600 dark:text-purple-400">
                      {entry.xp.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
