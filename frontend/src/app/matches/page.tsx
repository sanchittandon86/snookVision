'use client';

import { useState, useEffect } from 'react';
import { matchAPI } from '@/services/api';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

interface Match {
  id: string;
  playerName: string;
  opponent: string;
  rules: string;
  status: string;
  createdAt: string;
  result?: string;
}

export default function MatchesPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Mock data for now
  const mockMatches: Match[] = [
    {
      id: '1',
      playerName: 'John Doe',
      opponent: 'Jane Smith',
      rules: 'Best of 3 rounds, standard tournament rules',
      status: 'completed',
      createdAt: '2024-01-15T10:30:00Z',
      result: 'win'
    },
    {
      id: '2',
      playerName: 'John Doe',
      opponent: 'Mike Johnson',
      rules: 'Single elimination, 10-minute rounds',
      status: 'completed',
      createdAt: '2024-01-14T14:15:00Z',
      result: 'loss'
    },
    {
      id: '3',
      playerName: 'John Doe',
      opponent: 'Sarah Wilson',
      rules: 'Double elimination bracket',
      status: 'pending',
      createdAt: '2024-01-16T09:00:00Z',
      result: undefined
    }
  ];

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        // For now, use mock data since backend might not have real data yet
        // In production, uncomment the next line:
        // const response = await matchAPI.getMatches();
        // setMatches(response.matches || []);
        
        // Using mock data for demonstration
        setTimeout(() => {
          setMatches(mockMatches);
          setLoading(false);
        }, 500);
        
      } catch (err) {
        console.error('Error fetching matches:', err);
        setError('Failed to load matches');
        toast.error('Failed to load matches');
        // Fall back to mock data
        setMatches(mockMatches);
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = 'px-2 py-1 rounded-full text-xs font-medium';
    switch (status) {
      case 'completed':
        return `${baseClasses} bg-green-100 text-green-800`;
      case 'pending':
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      case 'cancelled':
        return `${baseClasses} bg-red-100 text-red-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  const getResultBadge = (result?: string) => {
    if (!result) return null;
    const baseClasses = 'px-2 py-1 rounded-full text-xs font-medium';
    switch (result) {
      case 'win':
        return `${baseClasses} bg-blue-100 text-blue-800`;
      case 'loss':
        return `${baseClasses} bg-orange-100 text-orange-800`;
      case 'draw':
        return `${baseClasses} bg-gray-100 text-gray-800`;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <svg className="animate-spin h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>
        <span className="ml-2 text-blue-600">Loading matches...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Match History</h1>
          <button
            onClick={() => router.push('/dashboard')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Back to Dashboard
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          {matches.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No matches found. Create your first match to get started!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Match Details
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Opponent
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Result
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {matches.map((match) => (
                    <tr key={match.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {match.playerName} vs {match.opponent}
                          </div>
                          <div className="text-sm text-gray-500 max-w-xs truncate">
                            {match.rules}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {match.opponent}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={getStatusBadge(match.status)}>
                          {match.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {match.result && (
                          <span className={getResultBadge(match.result) || ''}>
                            {match.result}
                          </span>
                        )}
                        {!match.result && match.status === 'pending' && (
                          <span className="text-gray-400 text-sm">Pending</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(match.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Showing {matches.length} matches (Mock data for demonstration)
          </p>
        </div>
      </div>
    </div>
  );
}