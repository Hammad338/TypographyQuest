# Typography Quest 🎯

An interactive educational game that teaches typography principles through fun, gamified challenges. Players progress through levels learning about font pairing, hierarchy, spacing, and design principles while earning points and unlocking achievements.

## 🎮 Features

- **Progressive Learning**: 5 difficulty levels from beginner to expert
- **Multiple Game Modes**:
  - Font Pairing Challenge
  - Hierarchy Quiz
  - Letter Spacing Game
  - Font Identification
- **Real-time Scoring**: Track progress and compete with global leaderboard
- **Achievement System**: Unlock badges as you master concepts
- **Beautiful UI**: Modern design with smooth animations
- **Persistent Progress**: Save your learning journey

## 🛠️ Tech Stack

### Frontend
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- React Query (data fetching)

### Backend
- Node.js + Express
- TypeScript
- SQLite (database)
- JWT Authentication

## 📦 Project Structure

```
typography-quest/
├── client/               # React frontend
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Game screens
│   │   ├── hooks/       # Custom hooks
│   │   ├── utils/       # Helper functions
│   │   └── types/       # TypeScript types
│   └── package.json
├── server/              # Express backend
│   ├── src/
│   │   ├── routes/      # API endpoints
│   │   ├── controllers/ # Business logic
│   │   ├── models/      # Database models
│   │   └── middleware/  # Auth, validation
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo>
cd typography-quest
```

2. Install dependencies
```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

3. Set up environment variables
```bash
# In server/.env
PORT=3001
JWT_SECRET=your-secret-key-here
DATABASE_URL=./typography.db
```

4. Initialize database
```bash
cd server
npm run migrate
```

5. Start development servers
```bash
# Terminal 1 - Start backend
cd server
npm run dev

# Terminal 2 - Start frontend
cd client
npm run dev
```

Visit `http://localhost:5173` to play!

## 🎓 Learning Objectives

Players will learn:
- Font classification (serif, sans-serif, display, monospace)
- Typography hierarchy principles
- Letter spacing (tracking) and kerning
- Font pairing best practices
- Readability and accessibility
- Historical context of famous typefaces

## 🏗️ Architecture Highlights

- **Component-based React**: Modular, reusable game components
- **TypeScript**: Full type safety across frontend and backend
- **RESTful API**: Clean separation of concerns
- **SQLite**: Lightweight, portable database
- **JWT Auth**: Secure user sessions
- **Responsive Design**: Works on desktop and mobile

## 📊 API Endpoints

- `POST /api/auth/register` - Create new player
- `POST /api/auth/login` - Login player
- `GET /api/challenges` - Get available challenges
- `POST /api/progress/submit` - Submit challenge answer
- `GET /api/leaderboard` - Get top players
- `GET /api/achievements` - Get player achievements

## 🎨 Educational Value

This project demonstrates:
- Modern React patterns (hooks, context, custom hooks)
- TypeScript in full-stack development
- RESTful API design
- Database schema design
- Authentication flow
- State management
- Responsive UI/UX

Perfect for your portfolio showcasing both technical skills and design sensibility!

## 📝 License

MIT License - feel free to use this for learning!
