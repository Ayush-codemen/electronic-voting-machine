'use client';

import Sidebar from '@/components/layouts/Sidebar';
import DashboardHeader from '@/components/layouts/DashboardHeader';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

interface Election {
  id: string;
  title: string;
  status: string;
  totalVotes: number;
  invalidVotes: number;
  startTime: string;
  endTime: string;
}

interface ResultData {
  candidateId: string;
  name: string;
  votes: number;
  percentage: string;
}

const sidebarItems = [
  { label: 'Dashboard', href: '/officer/dashboard', icon: '📊' },
  { label: 'Verify Voters', href: '/officer/verify-voters', icon: '✓' },
  { label: 'Live Monitoring', href: '/officer/monitoring', icon: '📈' },
  { label: 'Reports', href: '/officer/reports', icon: '📄' },
];

export default function MonitoringPage() {
  const [elections, setElections] = useState<Election[]>([]);
  const [selectedElection, setSelectedElection] = useState<string | null>(null);
  const [results, setResults] = useState<ResultData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchElections();
    const interval = setInterval(fetchElections, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchElections = async () => {
    try {
      const res = await fetch('/api/elections/list');
      const data = await res.json();
      if (data.success) {
        const activeElections = data.data?.elections?.filter(
          (e: Election) => e.status === 'active' || e.status === 'ended'
        ) || [];
        setElections(activeElections);
        
        if (activeElections.length > 0 && !selectedElection) {
          setSelectedElection(activeElections[0].id);
          fetchResults(activeElections[0].id);
        } else if (selectedElection) {
          fetchResults(selectedElection);
        }
      }
    } catch (error) {
      console.error('Failed to fetch elections:', error);
      toast.error('Failed to load elections');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchResults = async (electionId: string) => {
    try {
      const res = await fetch(`/api/votes/results?electionId=${electionId}`);
      const data = await res.json();
      if (data.success) {
        setResults(data.data?.results || []);
      }
    } catch (error) {
      console.error('Failed to fetch results:', error);
    }
  };

  const handleElectionChange = (electionId: string) => {
    setSelectedElection(electionId);
    fetchResults(electionId);
  };

  const selectedElectionData = elections.find((e) => e.id === selectedElection);
  const maxVotes = Math.max(...results.map((r) => r.votes), 1);

  return (
    <div className="flex">
      <Sidebar items={sidebarItems} title="Officer Panel" />
      
      <div className="flex-1 ml-64">
        <DashboardHeader title="Live Monitoring" />
        
        <div className="p-8 bg-gray-50 dark:bg-slate-900 min-h-screen">
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Select Election
            </label>
            <select
              value={selectedElection || ''}
              onChange={(e) => handleElectionChange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg dark:bg-slate-700 dark:border-slate-600 dark:text-white"
            >
              <option value="">Choose an election...</option>
              {elections.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.title} - {e.status}
                </option>
              ))}
            </select>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400">Loading data...</p>
            </div>
          ) : selectedElectionData ? (
            <div>
              <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{selectedElectionData.title}</h2>
                
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-blue-50 dark:bg-slate-700 rounded p-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Votes</p>
                    <p className="text-3xl font-bold text-blue-600">{selectedElectionData.totalVotes}</p>
                  </div>
                  <div className="bg-red-50 dark:bg-slate-700 rounded p-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Invalid Votes</p>
                    <p className="text-3xl font-bold text-red-600">{selectedElectionData.invalidVotes}</p>
                  </div>
                  <div className={`rounded p-4 ${
                    selectedElectionData.status === 'active' 
                      ? 'bg-green-50 dark:bg-slate-700' 
                      : 'bg-gray-50 dark:bg-slate-700'
                  }`}>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                    <p className={`text-lg font-bold ${
                      selectedElectionData.status === 'active' 
                        ? 'text-green-600' 
                        : 'text-gray-600'
                    }`}>
                      {selectedElectionData.status.toUpperCase()}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <p><span className="font-semibold">Start Time:</span> {new Date(selectedElectionData.startTime).toLocaleString()}</p>
                  <p><span className="font-semibold">End Time:</span> {new Date(selectedElectionData.endTime).toLocaleString()}</p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Live Results</h3>

                {results.length === 0 ? (
                  <p className="text-gray-600 dark:text-gray-400 text-center py-8">No votes cast yet</p>
                ) : (
                  <div className="space-y-6">
                    {results.map((result, index) => (
                      <div key={result.candidateId}>
                        <div className="flex justify-between items-center mb-2">
                          <div>
                            <p className="font-bold text-gray-900 dark:text-white">{index + 1}. {result.name}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gray-900 dark:text-white">{result.votes} votes</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{result.percentage}%</p>
                          </div>
                        </div>

                        <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-8 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              index === 0 ? 'bg-gradient-to-r from-green-400 to-green-600' :
                              index === 1 ? 'bg-gradient-to-r from-blue-400 to-blue-600' :
                              'bg-gradient-to-r from-purple-400 to-purple-600'
                            }`}
                            style={{ width: `${(result.votes / maxVotes) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 text-center text-gray-600 dark:text-gray-400 text-sm">
                Auto-refreshing every 5 seconds...
              </div>
            </div>
          ) : (
            <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400">No active elections to monitor</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
