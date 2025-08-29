import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { LeaderboardEntry, Battle, Badge } from '../../types';

interface GameState {
  leaderboard: LeaderboardEntry[];
  activeBattles: Battle[];
  availableBadges: Badge[];
  streakFreeze: boolean;
  lastStreakFreezeUsed: string | null;
  achievements: Achievement[];
  confettiActive: boolean;
  levelProgress: {
    currentLevel: number;
    xpToNextLevel: number;
    totalXpRequired: number;
  };
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  category: 'challenges' | 'social' | 'streak' | 'special';
}

const initialState: GameState = {
  leaderboard: [],
  activeBattles: [],
  availableBadges: [],
  streakFreeze: false,
  lastStreakFreezeUsed: null,
  achievements: [],
  confettiActive: false,
  levelProgress: {
    currentLevel: 1,
    xpToNextLevel: 100,
    totalXpRequired: 100,
  },
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setLeaderboard: (state, action: PayloadAction<LeaderboardEntry[]>) => {
      state.leaderboard = action.payload;
    },
    setActiveBattles: (state, action: PayloadAction<Battle[]>) => {
      state.activeBattles = action.payload;
    },
    addBadge: (state, action: PayloadAction<Badge>) => {
      state.availableBadges.push(action.payload);
    },
    useStreakFreeze: (state) => {
      state.streakFreeze = true;
      state.lastStreakFreezeUsed = new Date().toISOString();
    },
    resetStreakFreeze: (state) => {
      state.streakFreeze = false;
    },
    updateAchievement: (state, action: PayloadAction<{ id: string; progress: number }>) => {
      const achievement = state.achievements.find(a => a.id === action.payload.id);
      if (achievement) {
        achievement.progress = Math.min(action.payload.progress, achievement.maxProgress);
        achievement.unlocked = achievement.progress >= achievement.maxProgress;
      }
    },
    triggerConfetti: (state) => {
      state.confettiActive = true;
    },
    stopConfetti: (state) => {
      state.confettiActive = false;
    },
    updateLevelProgress: (state, action: PayloadAction<number>) => {
      const xp = action.payload;
      const level = Math.floor(xp / 100) + 1;
      state.levelProgress = {
        currentLevel: level,
        xpToNextLevel: (level * 100) - xp,
        totalXpRequired: level * 100,
      };
    },
    initializeAchievements: (state) => {
      state.achievements = [
        {
          id: 'first-solve',
          title: 'First Steps',
          description: 'Complete your first challenge',
          icon: 'Trophy',
          progress: 0,
          maxProgress: 1,
          unlocked: false,
          category: 'challenges',
        },
        {
          id: 'streak-warrior',
          title: 'Streak Warrior',
          description: 'Maintain a 7-day coding streak',
          icon: 'Flame',
          progress: 0,
          maxProgress: 7,
          unlocked: false,
          category: 'streak',
        },
        {
          id: 'speed-demon',
          title: 'Speed Demon',
          description: 'Complete 5 challenges in under 5 minutes each',
          icon: 'Zap',
          progress: 0,
          maxProgress: 5,
          unlocked: false,
          category: 'challenges',
        },
        {
          id: 'community-helper',
          title: 'Community Helper',
          description: 'Help others by posting 10 helpful discussions',
          icon: 'Heart',
          progress: 0,
          maxProgress: 10,
          unlocked: false,
          category: 'social',
        },
      ];
    },
  },
});

export const {
  setLeaderboard,
  setActiveBattles,
  addBadge,
  useStreakFreeze,
  resetStreakFreeze,
  updateAchievement,
  triggerConfetti,
  stopConfetti,
  updateLevelProgress,
  initializeAchievements,
} = gameSlice.actions;

export default gameSlice.reducer;