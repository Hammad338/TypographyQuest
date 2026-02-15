import Database from 'better-sqlite3';
import { join } from 'path';

const db = new Database(join(__dirname, '../../typography.db'));

// Enable foreign keys
db.pragma('foreign_keys = ON');

export function migrate() {
  console.log('Starting database migration...');

  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      total_score INTEGER DEFAULT 0,
      level INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Challenges table
  db.exec(`
    CREATE TABLE IF NOT EXISTS challenges (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      question TEXT NOT NULL,
      options TEXT NOT NULL,
      correct_answer TEXT NOT NULL,
      explanation TEXT NOT NULL,
      points INTEGER NOT NULL
    )
  `);

  // Progress table
  db.exec(`
    CREATE TABLE IF NOT EXISTS progress (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      challenge_id TEXT NOT NULL,
      completed BOOLEAN DEFAULT 0,
      score INTEGER DEFAULT 0,
      time_spent INTEGER DEFAULT 0,
      completed_at DATETIME,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (challenge_id) REFERENCES challenges(id) ON DELETE CASCADE,
      UNIQUE(user_id, challenge_id)
    )
  `);

  // Achievements table
  db.exec(`
    CREATE TABLE IF NOT EXISTS achievements (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      icon TEXT NOT NULL,
      requirement INTEGER NOT NULL,
      category TEXT NOT NULL
    )
  `);

  // User Achievements table
  db.exec(`
    CREATE TABLE IF NOT EXISTS user_achievements (
      user_id TEXT NOT NULL,
      achievement_id TEXT NOT NULL,
      unlocked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (user_id, achievement_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (achievement_id) REFERENCES achievements(id) ON DELETE CASCADE
    )
  `);

  console.log('Database tables created successfully!');

  // Seed initial challenges
  seedChallenges();
  seedAchievements();

  console.log('Database migration completed!');
}

function seedChallenges() {
  const challenges = [
    // Font Pairing Challenges
    {
      id: 'fp-001',
      type: 'font-pairing',
      difficulty: 'beginner',
      question: 'Which font pairing creates good contrast for a modern blog?',
      options: JSON.stringify(['Playfair Display + Source Sans Pro', 'Comic Sans + Papyrus', 'Times New Roman + Arial', 'Impact + Impact']),
      correctAnswer: 'Playfair Display + Source Sans Pro',
      explanation: 'Pairing a serif (Playfair Display) for headings with a clean sans-serif (Source Sans Pro) for body text creates excellent hierarchy and readability.',
      points: 100
    },
    {
      id: 'fp-002',
      type: 'font-pairing',
      difficulty: 'intermediate',
      question: 'What principle should guide font pairing?',
      options: JSON.stringify(['Contrast and harmony', 'Use only serif fonts', 'Match weights exactly', 'Choose fonts from same family only']),
      correctAnswer: 'Contrast and harmony',
      explanation: 'Good font pairing balances contrast (making elements distinct) with harmony (ensuring visual cohesion).',
      points: 150
    },

    // Hierarchy Challenges
    {
      id: 'h-001',
      type: 'hierarchy',
      difficulty: 'beginner',
      question: 'What is the correct order for text hierarchy in a document?',
      options: JSON.stringify(['H1 > H2 > Body > Caption', 'Body > H1 > H2 > Caption', 'Caption > Body > H2 > H1', 'All same size']),
      correctAnswer: 'H1 > H2 > Body > Caption',
      explanation: 'Typography hierarchy flows from largest/most important (H1) to smallest/least emphasized (Caption), guiding reader attention.',
      points: 100
    },
    {
      id: 'h-002',
      type: 'hierarchy',
      difficulty: 'intermediate',
      question: 'How much larger should your H1 be compared to body text?',
      options: JSON.stringify(['2-3x larger', 'Same size', '10x larger', 'Slightly smaller']),
      correctAnswer: '2-3x larger',
      explanation: 'A 2-3x size ratio (e.g., 32-48px H1 vs 16px body) creates clear hierarchy without overwhelming the design.',
      points: 150
    },

    // Spacing Challenges
    {
      id: 's-001',
      type: 'spacing',
      difficulty: 'beginner',
      question: 'What is letter-spacing also called?',
      options: JSON.stringify(['Tracking', 'Leading', 'Kerning', 'Padding']),
      correctAnswer: 'Tracking',
      explanation: 'Tracking refers to uniform spacing across all letters in a text block, while kerning adjusts space between specific letter pairs.',
      points: 100
    },
    {
      id: 's-002',
      type: 'spacing',
      difficulty: 'advanced',
      question: 'When should you increase letter-spacing?',
      options: JSON.stringify(['All-caps headings', 'Body paragraphs', 'Never', 'Random occasions']),
      correctAnswer: 'All-caps headings',
      explanation: 'All-caps text benefits from slightly increased letter-spacing (0.05-0.1em) to improve readability and visual balance.',
      points: 200
    },

    // Font Identification
    {
      id: 'fi-001',
      type: 'identification',
      difficulty: 'beginner',
      question: 'Which category does "Helvetica" belong to?',
      options: JSON.stringify(['Sans-serif', 'Serif', 'Display', 'Script']),
      correctAnswer: 'Sans-serif',
      explanation: 'Helvetica is a classic sans-serif font (without decorative strokes), known for its clean, modern appearance.',
      points: 100
    },
    {
      id: 'fi-002',
      type: 'identification',
      difficulty: 'intermediate',
      question: 'What distinguishes a "slab serif" font?',
      options: JSON.stringify(['Thick, block-like serifs', 'No serifs', 'Decorative swirls', 'Variable width']),
      correctAnswer: 'Thick, block-like serifs',
      explanation: 'Slab serifs (like Rockwell or Courier) have thick, block-like serifs that give them a bold, sturdy appearance.',
      points: 150
    },

    // Theory Challenges
    {
      id: 't-001',
      type: 'theory',
      difficulty: 'intermediate',
      question: 'What is the ideal line length for readability?',
      options: JSON.stringify(['45-75 characters', '20-30 characters', '100+ characters', 'No limit']),
      correctAnswer: '45-75 characters',
      explanation: 'The optimal line length of 45-75 characters (including spaces) prevents eye strain and maintains comfortable reading rhythm.',
      points: 150
    },
    {
      id: 't-002',
      type: 'theory',
      difficulty: 'advanced',
      question: 'What does "x-height" refer to?',
      options: JSON.stringify(['Height of lowercase letters', 'Height of capital letters', 'Font file size', 'Number of characters']),
      correctAnswer: 'Height of lowercase letters',
      explanation: 'X-height is the height of lowercase letters (like x, a, e) excluding ascenders and descenders, affecting readability and perceived size.',
      points: 200
    }
  ];

  const insert = db.prepare(`
    INSERT OR IGNORE INTO challenges (id, type, difficulty, question, options, correct_answer, explanation, points)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  challenges.forEach(challenge => {
    insert.run(
      challenge.id,
      challenge.type,
      challenge.difficulty,
      challenge.question,
      challenge.options,
      challenge.correctAnswer,
      challenge.explanation,
      challenge.points
    );
  });

  console.log(`Seeded ${challenges.length} challenges`);
}

function seedAchievements() {
  const achievements = [
    {
      id: 'ach-001',
      title: 'First Steps',
      description: 'Complete your first challenge',
      icon: '🎯',
      requirement: 1,
      category: 'challenges-completed'
    },
    {
      id: 'ach-002',
      title: 'Typography Novice',
      description: 'Complete 10 challenges',
      icon: '📚',
      requirement: 10,
      category: 'challenges-completed'
    },
    {
      id: 'ach-003',
      title: 'Perfect Vision',
      description: 'Get 5 perfect scores',
      icon: '💯',
      requirement: 5,
      category: 'perfect-scores'
    },
    {
      id: 'ach-004',
      title: 'Speed Demon',
      description: 'Complete a challenge in under 10 seconds',
      icon: '⚡',
      requirement: 10,
      category: 'speed'
    },
    {
      id: 'ach-005',
      title: 'Expert Typographer',
      description: 'Complete an expert-level challenge',
      icon: '👑',
      requirement: 1,
      category: 'difficulty'
    }
  ];

  const insert = db.prepare(`
    INSERT OR IGNORE INTO achievements (id, title, description, icon, requirement, category)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  achievements.forEach(achievement => {
    insert.run(
      achievement.id,
      achievement.title,
      achievement.description,
      achievement.icon,
      achievement.requirement,
      achievement.category
    );
  });

  console.log(`Seeded ${achievements.length} achievements`);
}

// Run migration if called directly
if (require.main === module) {
  migrate();
  process.exit(0);
}

export default db;
