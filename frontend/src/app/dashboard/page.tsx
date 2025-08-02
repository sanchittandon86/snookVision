// frontend/src/app/dashboard/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { matchAPI, playerAPI } from '@/services/api';
import { useRouter } from 'next/navigation';
import { apiService } from '@/services/api';
import { User } from '@/types';
import { toast } from 'react-toastify';

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // State for create match form
  const [matchForm, setMatchForm] = useState({
    opponent: '',
    rules: '',
    playerName: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await apiService.getCurrentUser();
        if (response.success) {
          setUser(response.user);
          // Set player name in match form when user is loaded
          setMatchForm(prev => ({ ...prev, playerName: response.user.name || '' }));
        }
      } catch (error) {
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  const handleCreateMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!matchForm.opponent || !matchForm.rules || !matchForm.playerName) {
      setFormError('Please fill in all required fields');
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await matchAPI.createMatch(matchForm);
      toast.success('Match created successfully!');
      setMatchForm({
        opponent: '',
        rules: '',
        playerName: user?.name || '',
      });
    } catch (error) {
      console.error('Error creating match:', error);
      setFormError('Failed to create match. Please try again.');
      toast.error('Failed to create match. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await apiService.logout();
    router.push('/login');
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
        {user && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Welcome, {user.name}!</h2>
            <p className="text-slate-600">Email: {user.email}</p>
            <p className="text-slate-600">Role: {user.role}</p>
          </div>
        )}

        {/* Create Match Form */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Create New Match</h2>
          <form onSubmit={handleCreateMatch} className="space-y-4">
            {formError && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded">
                {formError}
              </div>
            )}
            <div>
              <label htmlFor="playerName" className="block text-sm font-medium text-slate-700 mb-1">
                Player Name
              </label>
              <input
                type="text"
                id="playerName"
                value={matchForm.playerName}
                onChange={(e) => setMatchForm(prev => ({ ...prev, playerName: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <div>
              <label htmlFor="opponent" className="block text-sm font-medium text-slate-700 mb-1">
                Opponent Name
              </label>
              <input
                type="text"
                id="opponent"
                value={matchForm.opponent}
                onChange={(e) => setMatchForm(prev => ({ ...prev, opponent: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter opponent's name"
                required
              />
            </div>
            
            <div>
              <label htmlFor="rules" className="block text-sm font-medium text-slate-700 mb-1">
                Game Rules
              </label>
              <textarea
                id="rules"
                value={matchForm.rules}
                onChange={(e) => setMatchForm(prev => ({ ...prev, rules: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Describe the game rules and conditions"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? <span className="flex items-center justify-center"><svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>Creating Match...</span> : 'Create Match'}
            </button>
          </form>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Quick Actions</h2>
          <div className="space-y-2">
            <button
              onClick={() => router.push('/matches')}
              className="w-full text-left bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md px-4 py-3 transition-colors"
            >
              <div className="font-medium text-slate-900">View Match History</div>
              <div className="text-sm text-slate-600">See all your previous matches and results</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}