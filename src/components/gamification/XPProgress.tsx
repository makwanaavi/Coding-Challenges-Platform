import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Trophy, Zap, Star } from 'lucide-react';
import { RootState } from '../../store';

const XPProgress: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const [animatedXP, setAnimatedXP] = useState(0);

  useEffect(() => {
    if (user) {
      const timer = setTimeout(() => {
        setAnimatedXP(user.xp);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [user?.xp]);

  if (!user) return null;

  const currentLevel = Math.floor(user.xp / 100) + 1;
  const xpInCurrentLevel = user.xp % 100;
  const xpToNextLevel = 100 - xpInCurrentLevel;
  const progressPercentage = (xpInCurrentLevel / 100) * 100;

  return (
    <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Trophy className="w-6 h-6" />
          <div>
            <h3 className="font-bold text-lg">Level {currentLevel}</h3>
            <p className="text-purple-100 text-sm">Intermediate Coder</p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="flex items-center space-x-1">
            <Zap className="w-4 h-4" />
            <span className="font-bold text-lg">{animatedXP.toLocaleString()}</span>
          </div>
          <p className="text-purple-100 text-xs">Total XP</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex justify-between text-sm mb-1">
          <span>Progress to Level {currentLevel + 1}</span>
          <span>{xpInCurrentLevel}/{100} XP</span>
        </div>
        
        <div className="w-full bg-purple-300/30 rounded-full h-3 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-yellow-400 to-orange-400 h-full rounded-full transition-all duration-1000 ease-out relative"
            style={{ width: `${progressPercentage}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-purple-100">{xpToNextLevel} XP to next level</span>
        <div className="flex items-center space-x-1">
          <Star className="w-4 h-4 text-yellow-400" />
          <span className="text-yellow-400">Rank #{Math.floor(Math.random() * 100) + 1}</span>
        </div>
      </div>
    </div>
  );
};

export default XPProgress;