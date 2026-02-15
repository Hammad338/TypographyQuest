import { Request, Response } from 'express';
import db from '../db/migrate';

export async function getLeaderboard(req: Request, res: Response) {
  try {
    const limit = parseInt(req.query.limit as string) || 10;

    const leaderboard = db.prepare(`
      SELECT 
        ROW_NUMBER() OVER (ORDER BY u.total_score DESC) as rank,
        u.username,
        u.total_score as totalScore,
        u.level,
        COUNT(DISTINCT ua.achievement_id) as achievementCount
      FROM users u
      LEFT JOIN user_achievements ua ON u.id = ua.user_id
      GROUP BY u.id
      ORDER BY u.total_score DESC
      LIMIT ?
    `).all(limit);

    res.json(leaderboard);
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function getAchievements(req: Request, res: Response) {
  try {
    const userId = (req as any).userId;

    const achievements = db.prepare(`
      SELECT 
        a.*,
        CASE WHEN ua.user_id IS NOT NULL THEN 1 ELSE 0 END as unlocked,
        ua.unlocked_at as unlockedAt
      FROM achievements a
      LEFT JOIN user_achievements ua ON a.id = ua.achievement_id AND ua.user_id = ?
      ORDER BY a.category, a.requirement
    `).all(userId);

    const parsed = achievements.map((a: any) => ({
      ...a,
      unlocked: Boolean(a.unlocked)
    }));

    res.json(parsed);
  } catch (error) {
    console.error('Get achievements error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function getUserStats(req: Request, res: Response) {
  try {
    const userId = (req as any).userId;

    const stats = db.prepare(`
      SELECT 
        COUNT(*) as totalChallengesCompleted,
        SUM(score) as totalPoints,
        AVG(time_spent) as avgTimePerChallenge,
        SUM(CASE WHEN score = (SELECT points FROM challenges WHERE id = challenge_id) THEN 1 ELSE 0 END) as perfectScores,
        MIN(time_spent) as fastestTime
      FROM progress
      WHERE user_id = ? AND completed = 1
    `).get(userId);

    const achievementCount = db.prepare(`
      SELECT COUNT(*) as count
      FROM user_achievements
      WHERE user_id = ?
    `).get(userId) as any;

    res.json({
      ...stats,
      achievementsUnlocked: achievementCount.count
    });
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
