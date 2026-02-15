# Typography Quest - Setup Guide

## 🚀 Quick Start

### 1. Install Dependencies

#### Backend
```bash
cd server
npm install
```

#### Frontend
```bash
cd client
npm install
```

### 2. Setup Environment

Create a `.env` file in the `server` directory:
```bash
cd server
cp .env.example .env
```

Edit `.env` and set a secure JWT secret:
```
PORT=3001
JWT_SECRET=your-super-secret-key-here-change-this
DATABASE_URL=./typography.db
```

### 3. Initialize Database

```bash
cd server
npm run migrate
```

This will:
- Create the SQLite database
- Create all tables
- Seed initial challenges and achievements

### 4. Start Development Servers

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### 5. Open the App

Visit `http://localhost:5173` in your browser!

## 📚 Project Structure

```
typography-quest/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Main pages (Login, Dashboard, Challenge, etc.)
│   │   ├── store/         # Zustand state management
│   │   ├── utils/         # API utilities
│   │   ├── App.tsx        # Main app component
│   │   └── main.tsx       # Entry point
│   └── package.json
├── server/                 # Express backend
│   ├── src/
│   │   ├── controllers/   # Business logic
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth middleware
│   │   ├── db/            # Database setup & migrations
│   │   └── index.ts       # Server entry point
│   └── package.json
└── shared/                 # Shared TypeScript types
    └── types.ts
```

## 🎮 How to Play

1. **Register** - Create your account
2. **Choose a challenge type** - Font Pairing, Hierarchy, Spacing, etc.
3. **Answer questions** - Test your typography knowledge
4. **Earn points** - Correct answers earn you points
5. **Level up** - Gain levels as you progress
6. **Unlock achievements** - Complete special challenges

## 🛠️ Tech Stack Details

### Frontend
- **React 19** - Latest React with hooks
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **React Router** - Client-side routing
- **React Query** - Data fetching & caching
- **Zustand** - Lightweight state management

### Backend
- **Node.js + Express** - REST API
- **TypeScript** - Full type safety
- **SQLite** - Lightweight database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Zod** - Runtime validation

## 📖 API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get user profile (protected)

### Challenges
- `GET /api/challenges` - Get challenges (with filters)
- `POST /api/challenges/submit` - Submit answer (protected)
- `GET /api/progress` - Get user progress (protected)

### Leaderboard & Stats
- `GET /api/leaderboard` - Top players
- `GET /api/achievements` - All achievements
- `GET /api/stats` - User statistics

## 🔐 Authentication Flow

1. User registers/logs in
2. Server returns JWT token
3. Frontend stores token in localStorage (via Zustand persist)
4. All protected requests include `Authorization: Bearer <token>` header
5. Server verifies token on each request

## 🎨 Features Showcase

### Progressive Learning
- 5 difficulty levels: Beginner → Master
- Challenges unlock as you improve

### Multiple Game Modes
- Font Pairing - Learn to combine fonts
- Hierarchy - Master visual structure
- Spacing - Perfect your tracking
- Font ID - Identify typefaces
- Theory - Typography principles

### Gamification
- Real-time scoring
- Level progression
- Achievement system
- Global leaderboard

### Beautiful UI
- Modern, responsive design
- Smooth animations
- Accessible color palette
- Mobile-friendly

## 🧪 Development Tips

### Hot Reload
Both frontend and backend support hot reload during development.

### Database Reset
To reset the database:
```bash
cd server
rm typography.db
npm run migrate
```

### Adding New Challenges
Edit `server/src/db/migrate.ts` and add to the `challenges` array in `seedChallenges()`.

### Adding New Achievements
Edit `server/src/db/migrate.ts` and add to the `achievements` array in `seedAchievements()`.

## 📦 Building for Production

### Backend
```bash
cd server
npm run build
npm start
```

### Frontend
```bash
cd client
npm run build
npm run preview
```

## 🎓 Educational Value

This project demonstrates:
- Full-stack TypeScript development
- RESTful API design
- JWT authentication
- Database schema design
- React hooks & modern patterns
- State management (Zustand)
- Data fetching (React Query)
- Responsive UI/UX
- Animation (Framer Motion)

Perfect for showcasing in your portfolio! 🚀

## 🐛 Troubleshooting

**Port already in use:**
- Change the port in `server/.env` and `client/vite.config.ts`

**Database errors:**
- Delete `typography.db` and run `npm run migrate` again

**CORS errors:**
- Check that the backend is running on port 3001

## 📝 License

MIT License - Free to use for learning and portfolio projects!
