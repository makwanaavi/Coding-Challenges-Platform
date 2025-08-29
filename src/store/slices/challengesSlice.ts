import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Challenge, ChallengeProgress, ChallengeType, ProgrammingLanguage } from '../../types';

interface ChallengesState {
  challenges: Challenge[];
  currentChallenge: Challenge | null;
  progress: Record<string, ChallengeProgress>;
  filters: {
    difficulty: string[];
    type: ChallengeType[];
    language: ProgrammingLanguage[];
    tags: string[];
  };
  isLoading: boolean;
  error: string | null;
}

const initialState: ChallengesState = {
  challenges: [],
  currentChallenge: null,
  progress: {},
  filters: {
    difficulty: [],
    type: [],
    language: [],
    tags: [],
  },
  isLoading: false,
  error: null,
};

const challengesSlice = createSlice({
  name: 'challenges',
  initialState,
  reducers: {
    setChallenges: (state, action: PayloadAction<Challenge[]>) => {
      state.challenges = action.payload;
    },
    setCurrentChallenge: (state, action: PayloadAction<Challenge | null>) => {
      state.currentChallenge = action.payload;
    },
    updateProgress: (state, action: PayloadAction<ChallengeProgress>) => {
      state.progress[action.payload.challengeId] = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<ChallengesState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    likeChallenge: (state, action: PayloadAction<string>) => {
      const challenge = state.challenges.find(c => c.id === action.payload);
      if (challenge) {
        challenge.likes += 1;
      }
    },
  },
});

export const {
  setChallenges,
  setCurrentChallenge,
  updateProgress,
  setFilters,
  clearFilters,
  setLoading,
  setError,
  likeChallenge,
} = challengesSlice.actions;

export default challengesSlice.reducer;