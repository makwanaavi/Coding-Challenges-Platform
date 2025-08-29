/* eslint-disable @typescript-eslint/no-explicit-any */
export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  level: 'beginner' | 'intermediate' | 'expert';
  xp: number;
  streak: number;
  lastActiveDate: string;
  badges: Badge[];
  completedChallenges: string[];
  preferences: UserPreferences;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  editorTheme: string;
  language: string;
  notifications: boolean;
  streakFreeze: boolean;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: ChallengeType;
  difficulty: 'beginner' | 'intermediate' | 'expert';
  tags: string[];
  xpReward: number;
  timeLimit?: number;
  languages: ProgrammingLanguage[];
  testCases: TestCase[];
  boilerplate: Record<ProgrammingLanguage, string>;
  solution: string;
  hints: string[];
  explanation: string;
  likes: number;
  completions: number;
  createdAt: string;
  createdBy: string;
}

export type ChallengeType = 
  | 'mcq' 
  | 'code-writing' 
  | 'debugging' 
  | 'output-prediction' 
  | 'drag-drop' 
  | 'timed' 
  | 'project' 
  | 'hidden-tests';

export type ProgrammingLanguage = 'javascript' | 'python' | 'cpp' | 'java';

export interface TestCase {
  id: string;
  input: any;
  expectedOutput: any;
  hidden: boolean;
  description?: string;
}

export interface ChallengeProgress {
  challengeId: string;
  userId: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'failed';
  attempts: number;
  bestTime?: number;
  lastAttemptAt: string;
  code: Record<ProgrammingLanguage, string>;
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  avatar?: string;
  xp: number;
  rank: number;
  streak: number;
  completedChallenges: number;
}

export interface Battle {
  id: string;
  challengeId: string;
  participants: string[];
  status: 'waiting' | 'active' | 'completed';
  winner?: string;
  startTime: string;
  endTime?: string;
  timeLimit: number;
}

export interface Discussion {
  id: string;
  challengeId: string;
  userId: string;
  username: string;
  avatar?: string;
  content: string;
  likes: number;
  replies: Discussion[];
  createdAt: string;
  isAuthor: boolean;
}