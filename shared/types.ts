// Shared types between frontend and backend

export interface User {
  id: string;
  username: string;
  email: string;
  totalScore: number;
  level: number;
  createdAt: string;
}

export interface Challenge {
  id: string;
  type: ChallengeType;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

export type ChallengeType = 
  | 'font-pairing'
  | 'hierarchy'
  | 'spacing'
  | 'identification'
  | 'theory';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced' | 'expert' | 'master';

export interface Progress {
  id: string;
  userId: string;
  challengeId: string;
  completed: boolean;
  score: number;
  timeSpent: number; // in seconds
  completedAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  requirement: number;
  category: AchievementCategory;
}

export type AchievementCategory = 
  | 'challenges-completed'
  | 'perfect-scores'
  | 'speed'
  | 'difficulty'
  | 'special';

export interface UserAchievement {
  userId: string;
  achievementId: string;
  unlockedAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  totalScore: number;
  level: number;
  achievementCount: number;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ChallengeSubmission {
  challengeId: string;
  selectedAnswer: string;
  timeSpent: number;
}

export interface ChallengeResult {
  correct: boolean;
  pointsEarned: number;
  explanation: string;
  newTotalScore: number;
  levelUp?: boolean;
  achievementsUnlocked?: Achievement[];
}
