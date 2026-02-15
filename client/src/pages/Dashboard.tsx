import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Trophy, Star, Target, Award, LogOut } from 'lucide-react';
import { api } from '../utils/api';
import { useAuthStore } from '../store/authStore';

const challengeTypes = [
  { id: 'font-pairing', name: 'Font Pairing', icon: '🎨', color: 'from-purple-500 to-pink-500' },
  { id: 'hierarchy', name: 'Hierarchy', icon: '📊', color: 'from-blue-500 to-cyan-500' },
  { id: 'spacing', name: 'Spacing', icon: '📏', color: 'from-green-500 to-emerald-500' },
  { id: 'identification', name: 'Font ID', icon: '🔍', color: 'from-orange-500 to-red-500' },
  { id: 'theory', name: 'Theory', icon: '📚', color: 'from-indigo-500 to-purple-500' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: api.getStats,
  });

  const { data: leaderboard } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: () => api.getLeaderboard(5),
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-display font-bold text-gray-900">
            Typography Quest
          </h1>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">{user?.username}</p>
              <p className="text-xs text-gray-500">Level {user?.level}</p>
            </div>
            <button
              onClick={logout}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            icon={<Trophy className="w-6 h-6" />}
            label="Total Score"
            value={user?.totalScore.toLocaleString() || '0'}
            color="text-yellow-600"
          />
          <StatCard
            icon={<Star className="w-6 h-6" />}
            label="Challenges"
            value={stats?.totalChallengesCompleted || '0'}
            color="text-blue-600"
          />
          <StatCard
            icon={<Target className="w-6 h-6" />}
            label="Perfect Scores"
            value={stats?.perfectScores || '0'}
            color="text-green-600"
          />
          <StatCard
            icon={<Award className="w-6 h-6" />}
            label="Achievements"
            value={stats?.achievementsUnlocked || '0'}
            color="text-purple-600"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Challenge Selection */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Choose Your Challenge</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {challengeTypes.map((type, index) => (
                <motion.button
                  key={type.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => navigate(`/challenge/${type.id}`)}
                  className="group relative overflow-hidden bg-white rounded-xl shadow-lg hover:shadow-xl transition-all p-6 text-left"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${type.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                  <div className="relative">
                    <div className="text-4xl mb-3">{type.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{type.name}</h3>
                    <p className="text-sm text-gray-600">
                      Test your skills
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onClick={() => navigate('/challenge/random')}
              className="w-full mt-4 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              🎲 Random Challenge
            </motion.button>
          </div>

          {/* Leaderboard */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Leaderboard</h2>
            <div className="bg-white rounded-xl shadow-lg p-6">
              {leaderboard?.map((entry: any, index: number) => (
                <div
                  key={entry.username}
                  className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0"
                >
                  <div className={`text-2xl font-bold ${
                    index === 0 ? 'text-yellow-500' :
                    index === 1 ? 'text-gray-400' :
                    index === 2 ? 'text-amber-600' :
                    'text-gray-300'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{entry.username}</p>
                    <p className="text-sm text-gray-600">Level {entry.level}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary-600">{entry.totalScore.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">{entry.achievementCount} 🏆</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate('/achievements')}
              className="w-full mt-4 bg-white hover:bg-gray-50 text-gray-900 font-semibold py-3 rounded-xl shadow border-2 border-gray-200 transition-colors"
            >
              View All Achievements
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }: any) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className={`${color} mb-2`}>{icon}</div>
      <p className="text-sm text-gray-600 mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
