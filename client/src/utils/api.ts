import { useAuthStore } from '../store/authStore';

const API_URL = '/api';

async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const token = useAuthStore.getState().token;
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Network error' }));
    throw new Error(error.error || 'Something went wrong');
  }

  return response.json();
}

export const api = {
  // Auth
  register: (data: { username: string; email: string; password: string }) =>
    fetchAPI('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  login: (data: { email: string; password: string }) =>
    fetchAPI('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getProfile: () => fetchAPI('/auth/profile'),

  // Challenges
  getChallenges: (params?: { difficulty?: string; type?: string }) => {
    const query = new URLSearchParams(params as any).toString();
    return fetchAPI(`/challenges${query ? `?${query}` : ''}`);
  },

  submitChallenge: (data: {
    challengeId: string;
    selectedAnswer: string;
    timeSpent: number;
  }) =>
    fetchAPI('/challenges/submit', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getProgress: () => fetchAPI('/progress'),

  // Leaderboard
  getLeaderboard: (limit = 10) => fetchAPI(`/leaderboard?limit=${limit}`),

  getAchievements: () => fetchAPI('/achievements'),

  getStats: () => fetchAPI('/stats'),
};
