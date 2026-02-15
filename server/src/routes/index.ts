import { Router } from 'express';
import * as authController from '../controllers/authController';
import * as challengeController from '../controllers/challengeController';
import * as leaderboardController from '../controllers/leaderboardController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Auth routes (public)
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

// Protected routes
router.get('/auth/profile', authenticateToken, authController.getProfile);

// Challenge routes
router.get('/challenges', authenticateToken, challengeController.getChallenges);
router.post('/challenges/submit', authenticateToken, challengeController.submitChallenge);
router.get('/progress', authenticateToken, challengeController.getProgress);

// Leaderboard routes
router.get('/leaderboard', authenticateToken, leaderboardController.getLeaderboard);
router.get('/achievements', authenticateToken, leaderboardController.getAchievements);
router.get('/stats', authenticateToken, leaderboardController.getUserStats);

export default router;
