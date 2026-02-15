import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Clock, Trophy, ArrowLeft, Check, X } from 'lucide-react';
import { api } from '../utils/api';
import { useAuthStore } from '../store/authStore';

export default function Challenge() {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const updateScore = useAuthStore((state) => state.updateScore);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [startTime, setStartTime] = useState(Date.now());

  // Fetch challenges
  const { data: challenges, isLoading } = useQuery({
    queryKey: ['challenges', type],
    queryFn: () => api.getChallenges(type === 'random' ? {} : { type }),
  });

  // Submit mutation
  const submitMutation = useMutation({
    mutationFn: api.submitChallenge,
    onSuccess: (data) => {
      setResult(data);
      setShowResult(true);
      if (data.correct) {
        updateScore(data.newTotalScore);
      }
    },
  });

  const currentChallenge = challenges?.[currentIndex];

  const handleSubmit = () => {
    if (!selectedAnswer || !currentChallenge) return;

    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    
    submitMutation.mutate({
      challengeId: currentChallenge.id,
      selectedAnswer,
      timeSpent,
    });
  };

  const handleNext = () => {
    if (currentIndex < (challenges?.length || 0) - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setResult(null);
      setStartTime(Date.now());
    } else {
      navigate('/dashboard');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading challenges...</p>
        </div>
      </div>
    );
  }

  if (!challenges || challenges.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 text-center max-w-md">
          <p className="text-xl text-gray-900 mb-4">No challenges available</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-5 h-5" />
              <span className="font-mono">{Math.floor((Date.now() - startTime) / 1000)}s</span>
            </div>
            <div className="text-sm text-gray-600">
              {currentIndex + 1} / {challenges.length}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl shadow-2xl p-8"
            >
              {/* Difficulty Badge */}
              <div className="mb-6">
                <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold ${
                  currentChallenge.difficulty === 'beginner' ? 'bg-green-100 text-green-700' :
                  currentChallenge.difficulty === 'intermediate' ? 'bg-blue-100 text-blue-700' :
                  currentChallenge.difficulty === 'advanced' ? 'bg-purple-100 text-purple-700' :
                  currentChallenge.difficulty === 'expert' ? 'bg-red-100 text-red-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {currentChallenge.difficulty.charAt(0).toUpperCase() + currentChallenge.difficulty.slice(1)}
                </span>
              </div>

              {/* Question */}
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                {currentChallenge.question}
              </h2>

              {/* Options */}
              <div className="space-y-3 mb-8">
                {currentChallenge.options.map((option: string) => (
                  <button
                    key={option}
                    onClick={() => setSelectedAnswer(option)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      selectedAnswer === option
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <span className="text-gray-900">{option}</span>
                  </button>
                ))}
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={!selectedAnswer || submitMutation.isPending}
                className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white font-semibold py-4 rounded-xl transition-colors"
              >
                {submitMutation.isPending ? 'Submitting...' : 'Submit Answer'}
              </button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-2xl p-8"
            >
              {/* Result Icon */}
              <div className="text-center mb-6">
                {result?.correct ? (
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-12 h-12 text-green-600" />
                  </div>
                ) : (
                  <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <X className="w-12 h-12 text-red-600" />
                  </div>
                )}
                <h2 className={`text-3xl font-bold ${result?.correct ? 'text-green-600' : 'text-red-600'}`}>
                  {result?.correct ? 'Correct!' : 'Incorrect'}
                </h2>
              </div>

              {/* Points Earned */}
              {result?.correct && (
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4 mb-6 flex items-center justify-center gap-3">
                  <Trophy className="w-6 h-6 text-yellow-600" />
                  <span className="text-xl font-bold text-yellow-700">
                    +{result.pointsEarned} points
                  </span>
                </div>
              )}

              {/* Explanation */}
              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
                <h3 className="font-bold text-blue-900 mb-2">Explanation</h3>
                <p className="text-blue-800">{result?.explanation}</p>
              </div>

              {/* Level Up */}
              {result?.levelUp && (
                <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-4 mb-6 text-center">
                  <p className="text-xl font-bold text-purple-700">🎉 Level Up!</p>
                </div>
              )}

              {/* Achievements */}
              {result?.achievementsUnlocked && result.achievementsUnlocked.length > 0 && (
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-xl p-4 mb-6">
                  <h3 className="font-bold text-gray-900 mb-2">🏆 New Achievements!</h3>
                  {result.achievementsUnlocked.map((achievement: any) => (
                    <div key={achievement.id} className="flex items-center gap-2 text-gray-700">
                      <span>{achievement.icon}</span>
                      <span className="font-semibold">{achievement.title}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-4 rounded-xl transition-colors"
              >
                {currentIndex < challenges.length - 1 ? 'Next Challenge' : 'Finish'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
