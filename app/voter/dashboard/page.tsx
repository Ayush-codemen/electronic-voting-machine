'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import DashboardHeader from '@/components/layouts/DashboardHeader';

interface Election {
  id: string;
  title: string;
  description: string;
  status: string;
  startTime: string;
  endTime: string;
}

export default function VoterDashboard() {
  const [elections, setElections] = useState<Election[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchElections = async () => {
      try {
        const res = await fetch('/api/elections/list');
        const data = await res.json();
        if (data.success) {
          setElections(data.data?.elections || []);
        }
      } catch (error) {
        console.error('Failed to fetch elections:', error);
        toast.error('Failed to load elections');
      } finally {
        setIsLoading(false);
      }
    };

    fetchElections();
  }, []);

  const getElectionStatus = (election: Election) => {
    const now = new Date();
    const startTime = new Date(election.startTime);
    const endTime = new Date(election.endTime);

    if (now < startTime) return 'upcoming';
    if (now > endTime) return 'ended';
    return 'active';
  };

  const canVote = (election: Election) => {
    return getElectionStatus(election) === 'active';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <DashboardHeader title="Voter Dashboard" />
      
      <div className="p-8 max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome to EVM</h2>
          <p className="text-gray-600 dark:text-gray-400">Review elections and cast your vote securely</p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">Loading elections...</p>
          </div>
        ) : elections.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg">
            <p className="text-gray-600 dark:text-gray-400">No elections available at the moment</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {elections.map((election) => {
              const status = getElectionStatus(election);
              const canVoteInElection = canVote(election);

              return (
                <div key={election.id} className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{election.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 mt-2">{election.description}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      status === 'active' ? 'bg-green-100 text-green-800' :
                      status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {status === 'active' ? 'Voting Active' : status === 'upcoming' ? 'Upcoming' : 'Ended'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400">Start Time</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{new Date(election.startTime).toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400">End Time</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{new Date(election.endTime).toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 flex-wrap">
                    <Link
                      href={`/voter/elections/${election.id}`}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                    >
                      View Details
                    </Link>

                    {canVoteInElection && (
                      <Link
                        href={`/voter/voting/${election.id}`}
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition font-semibold"
                      >
                        Cast Vote
                      </Link>
                    )}

                    <Link
                      href={`/results/${election.id}`}
                      className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition"
                    >
                      View Results
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-12 bg-blue-50 dark:bg-slate-800 rounded-lg p-6 border border-blue-200 dark:border-slate-700">
          <h3 className="text-lg font-bold text-blue-900 dark:text-blue-400 mb-2">How Voting Works</h3>
          <ul className="text-blue-800 dark:text-blue-300 space-y-2">
            <li>✓ Your identity is kept completely anonymous</li>
            <li>✓ You receive a unique receipt to verify your vote</li>
            <li>✓ One vote per election - once you vote, you cannot vote again</li>
            <li>✓ Results are displayed in real-time as votes are cast</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
