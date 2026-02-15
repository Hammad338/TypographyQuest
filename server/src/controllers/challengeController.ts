import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db/migrate';
import { z } from 'zod';

const submitSchema = z.object({
  challengeId: z.string(),
  selectedAnswer: z.string(),
  timeSpent: z.number().min(0)
});

export async function getChallenges(req: Request, res: Response) {
  try {
    const userId = (req as any).userId;
    const { difficulty, type } = req.query;

    let query = `
      SELECT 
        c.id,
        c.type,
        c.difficulty,
        c.question,
        c.options,
        c.points,
        CASE WHEN p.completed = 1 THEN 1 ELSE 0 END as completed
      FROM challenges c
      LEFT JOIN progress p ON c.id = p.challenge_id AND p.user_id = ?
      WHERE 1=1
    `;

    const params: any[] = [userId];

    if (difficulty) {
      query += ' AND c.difficulty = ?';
      params.push(difficulty);
    }

    if (type) {
      query += ' AND c.type = ?';
      params.push(type);
    }

    query += ' ORDER BY c.difficulty, c.type';

    const challenges = db.prepare(query).all(...params);

    // Parse JSON options
    const parsedChallenges = challenges.map((c: any) => ({
      ...c,
      options: JSON.parse(c.options),
      completed: Boolean(c.completed)
    }));

    res.json(parsedChallenges);
  } catch (error) {
    console.error('Get challenges error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function submitChallenge(req: Request, res: Response) {
  try {
    const userId = (req as any).userId;
    const { challengeId, selectedAnswer, timeSpent } = submitSchema.parse(req.body);

    // Get challenge
    const challenge: any = db.prepare(`
      SELECT id, correct_answer, explanation, points
      FROM challenges WHERE id = ?
    `).get(challengeId);

    if (!challenge) {
      return res.status(404).json({ error: 'Challenge not found' });
    }

    const correct = selectedAnswer === challenge.correct_answer;
    const pointsEarned = correct ? challenge.points : 0;

    // Save or update progress
    const progressId = uuidv4();
    db.prepare(`
      INSERT INTO progress (id, user_id, challenge_id, completed, score, time_spent, completed_at)
      VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
      ON CONFLICT(user_id, challenge_id) 
      DO UPDATE SET 
        completed = 1,
        score = MAX(score, excluded.score),
        time_spent = MIN(time_spent, excluded.time_spent),
        completed_at = CURRENT_TIMESTAMP
    `).run(progressId, userId, challengeId, correct ? 1 : 0, pointsEarned, timeSpent);

    // Update user total score
    db.prepare(`
      UPDATE users 
      SET total_score = (
        SELECT COALESCE(SUM(score), 0) 
        FROM progress 
        WHERE user_id = ? AND completed = 1
      )
      WHERE id = ?
    `).run(userId, userId);

    // Get updated user
    const user: any = db.prepare(`
      SELECT total_score as totalScore, level FROM users WHERE id = ?
    `).get(userId);

    // Check for level up (every 1000 points)
    const newLevel = Math.floor(user.totalScore / 1000) + 1;
    const levelUp = newLevel > user.level;

    if (levelUp) {
      db.prepare('UPDATE users SET level = ? WHERE id = ?').run(newLevel, userId);
    }

    // Check for achievements
    const achievementsUnlocked = await checkAchievements(userId, timeSpent);

    res.json({
      correct,
      pointsEarned,
      explanation: challenge.explanation,
      newTotalScore: user.totalScore + pointsEarned,
      levelUp,
      achievementsUnlocked
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error('Submit challenge error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function checkAchievements(userId: string, timeSpent: number) {
  const unlocked = [];

  // Get user stats
  const stats: any = db.prepare(`
    SELECT 
      COUNT(*) as totalCompleted,
      SUM(CASE WHEN score = (SELECT points FROM challenges WHERE id = challenge_id) THEN 1 ELSE 0 END) as perfectScores
    FROM progress
    WHERE user_id = ? AND completed = 1
  `).get(userId);

  // Check challenges completed achievements
  const completedAchievements = db.prepare(`
    SELECT a.* FROM achievements a
    LEFT JOIN user_achievements ua ON a.id = ua.achievement_id AND ua.user_id = ?
    WHERE a.category = 'challenges-completed' 
      AND a.requirement <= ?
      AND ua.achievement_id IS NULL
  `).all(userId, stats.totalCompleted);

  // Check perfect scores achievements
  const perfectAchievements = db.prepare(`
    SELECT a.* FROM achievements a
    LEFT JOIN user_achievements ua ON a.id = ua.achievement_id AND ua.user_id = ?
    WHERE a.category = 'perfect-scores' 
      AND a.requirement <= ?
      AND ua.achievement_id IS NULL
  `).all(userId, stats.perfectScores);

  // Check speed achievements
  const speedAchievements = db.prepare(`
    SELECT a.* FROM achievements a
    LEFT JOIN user_achievements ua ON a.id = ua.achievement_id AND ua.user_id = ?
    WHERE a.category = 'speed' 
      AND a.requirement >= ?
      AND ua.achievement_id IS NULL
  `).all(userId, timeSpent);

  const newAchievements = [
    ...completedAchievements,
    ...perfectAchievements,
    ...speedAchievements
  ];

  // Unlock achievements
  const insertAchievement = db.prepare(`
    INSERT OR IGNORE INTO user_achievements (user_id, achievement_id)
    VALUES (?, ?)
  `);

  for (const achievement of newAchievements) {
    insertAchievement.run(userId, achievement.id);
    unlocked.push(achievement);
  }

  return unlocked;
}

export async function getProgress(req: Request, res: Response) {
  try {
    const userId = (req as any).userId;

    const progress = db.prepare(`
      SELECT 
        p.*,
        c.question,
        c.type,
        c.difficulty,
        c.points
      FROM progress p
      JOIN challenges c ON p.challenge_id = c.id
      WHERE p.user_id = ? AND p.completed = 1
      ORDER BY p.completed_at DESC
    `).all(userId);

    res.json(progress);
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
