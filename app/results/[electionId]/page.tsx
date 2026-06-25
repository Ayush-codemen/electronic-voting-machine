'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';

interface Result {
  candidateId: string;
  name: string;
  partyId: string;
  symbol: string;
  votes: number;
  percentage: string;
}

interface ResultsData {
  election: {
    id: string;
    title: string;
    status: string;
    totalVotes: number;
    invalidVotes: number;
  };
  results: Result[];
  winner: Result | null;
}

export default function ResultsPage() {
  const params = useParams();
  const electionId = params.electionId as string;

  const [data, setData] = useState<ResultsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await fetch(`/api/votes/results?electionId=${electionId}`);
        const result = await res.json();

        if (result.success) {
          setData(result.data);
        }
      } catch (error) {
        console.error('Failed to fetch results:', error);
        toast.error('Failed to load results');
      } finally {
        setIsLoading(false);
      }
    };

    fetchResults();

    // Refresh results every 5 seconds if election is active
    const interval = setInterval(fetchResults, 5000);
    setRefreshInterval(interval);

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [electionId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-400">Loading results...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-400">Results not available</p>
      </div>
    );
  }

  const maxVotes = Math.max(...data.results.map((r) => r.votes), 1);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 p-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">{data.election.title}</h1>
            <p className="text-gray-600 dark:text-gray-400">Live Election Results</p>
          </div>
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-1">Status</p>
            <p className={`text-lg font-bold px-3 py-1 rounded-full ${
              data.election.status === 'active' ? 'bg-green-100 text-green-800' :
              data.election.status === 'ended' ? 'bg-gray-100 text-gray-800' :
              'bg-blue-100 text-blue-800'
            }`}>
              {data.election.status.toUpperCase()}
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-2">Total Votes</p>
            <p className="text-4xl font-bold text-blue-600">{data.election.totalVotes}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-2">Invalid Votes</p>
            <p className="text-4xl font-bold text-red-600">{data.election.invalidVotes}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-2">Candidates</p>
            <p className="text-4xl font-bold text-purple-600">{data.results.length}</p>
          </div>
        </div>

        {/* Winner Announcement */}
        {data.winner && (
          <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg shadow-lg p-8 mb-8 text-center text-white">
            <p className="text-sm font-semibold mb-2 opacity-90">Leading Candidate</p>
            <h2 className="text-4xl font-bold mb-2">{data.winner.name}</h2>
            <p className="text-2xl font-semibold mb-2">{data.winner.votes} votes ({data.winner.percentage}%)</p>
            <p className="text-sm opacity-90">{data.winner.symbol}</p>
          </div>
        )}

        {/* Results Bar Chart */}
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Vote Distribution</h2>
          
          <div className="space-y-6">
            {data.results.map((result, index) => (
              <div key={result.candidateId} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">{index + 1}. {result.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{result.symbol}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white">{result.votes} votes</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{result.percentage}%</p>
                  </div>
                </div>

                <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-8 overflow-hidden">
                  <div
                    className={`h-full rounded-full flex items-center justify-end pr-3 transition-all duration-500 ${
                      index === 0 ? 'bg-gradient-to-r from-green-400 to-green-600' :
                      index === 1 ? 'bg-gradient-to-r from-blue-400 to-blue-600' :
                      index === 2 ? 'bg-gradient-to-r from-purple-400 to-purple-600' :
                      'bg-gradient-to-r from-gray-400 to-gray-600'
                    }`}
                    style={{ width: `${(result.votes / maxVotes) * 100}%` }}
                  >
                    {result.votes > 0 && (
                      <span className="text-white font-bold text-sm">{result.votes}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Refresh Info */}
        <div className="text-center text-gray-600 dark:text-gray-400 text-sm mb-8">
          Results update automatically every 5 seconds
        </div>

        <div className="flex gap-4 justify-center">
          <Link
            href="/"
            className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition"
          >
            Go to Home
          </Link>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            Refresh Results
          </button>
        </div>
      </div>
    </div>
  );
}
