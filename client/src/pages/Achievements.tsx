import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Lock } from 'lucide-react';
import { api } from '../utils/api';

const categoryColors = {
  'challenges-completed': 'from-blue-500 to-cyan-500',
  'perfect-scores': 'from-green-500 to-emerald-500',
  'speed': 'from-yellow-500 to-orange-500',
  'difficulty': 'from-purple-500 to-pink-500',
  'special': 'from-red-500 to-rose-500',
};

export default function Achievements() {
  const navigate = useNavigate();

  const { data: achievements, isLoading } = useQuery({
    queryKey: ['achievements'],
    queryFn: api.getAchievements,
  });

  const unlockedCount = achievements?.filter((a: any) => a.unlocked).length || 0;
  const totalCount = achievements?.length || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
          <div className="text-right">
            <p className="text-sm text-gray-600">Progress</p>
            <p className="text-lg font-bold text-gray-900">
              {unlockedCount} / {totalCount}
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-2">
            Achievements
          </h1>
          <p className="text-gray-600">
            Unlock badges as you master typography
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4" />
            <p className="text-gray-600">Loading achievements...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements?.map((achievement: any, index: number) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`relative overflow-hidden rounded-xl shadow-lg ${
                  achievement.unlocked ? 'bg-white' : 'bg-gray-100'
                }`}
              >
                {/* Gradient background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${
                    categoryColors[achievement.category as keyof typeof categoryColors]
                  } ${achievement.unlocked ? 'opacity-10' : 'opacity-5'}`}
                />

                <div className="relative p-6">
                  {/* Icon */}
                  <div className="text-center mb-4">
                    <div className={`text-6xl mb-3 ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                      {achievement.unlocked ? achievement.icon : <Lock className="w-12 h-12 mx-auto text-gray-400" />}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className={`text-xl font-bold text-center mb-2 ${
                    achievement.unlocked ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                    {achievement.title}
                  </h3>

                  {/* Description */}
                  <p className={`text-sm text-center mb-4 ${
                    achievement.unlocked ? 'text-gray-600' : 'text-gray-400'
                  }`}>
                    {achievement.description}
                  </p>

                  {/* Requirement */}
                  <div className="text-center">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      achievement.unlocked
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {achievement.unlocked ? 'Unlocked' : `Requirement: ${achievement.requirement}`}
                    </span>
                  </div>

                  {/* Unlock date */}
                  {achievement.unlocked && achievement.unlockedAt && (
                    <p className="text-xs text-gray-500 text-center mt-3">
                      Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
