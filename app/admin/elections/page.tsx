'use client';

import Sidebar from '@/components/layouts/Sidebar';
import DashboardHeader from '@/components/layouts/DashboardHeader';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Link from 'next/link';

interface Election {
  id: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  status: string;
  totalVotes: number;
  invalidVotes: number;
}

const sidebarItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: '📊' },
  { label: 'Elections', href: '/admin/elections', icon: '🗳️' },
  { label: 'Parties', href: '/admin/parties', icon: '🏛️' },
  { label: 'Candidates', href: '/admin/candidates', icon: '👤' },
  { label: 'Voters', href: '/admin/voters', icon: '👥' },
  { label: 'Audit Logs', href: '/admin/audit-logs', icon: '📋' },
];

export default function ElectionsPage() {
  const [elections, setElections] = useState<Election[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startTime: '',
    endTime: '',
  });

  useEffect(() => {
    fetchElections();
  }, []);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const res = await fetch('/api/elections/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        toast.success('Election created successfully');
        setFormData({ title: '', description: '', startTime: '', endTime: '' });
        setShowForm(false);
        fetchElections();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error('Failed to create election:', error);
      toast.error('Failed to create election');
    }
  };

  return (
    <div className="flex">
      <Sidebar items={sidebarItems} title="Admin Panel" />
      
      <div className="flex-1 ml-64">
        <DashboardHeader title="Election Management" />
        
        <div className="p-8 bg-gray-50 dark:bg-slate-900 min-h-screen">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Elections</h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
            >
              {showForm ? 'Cancel' : 'Create Election'}
            </button>
          </div>

          {showForm && (
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 mb-6">
              <h3 className="text-xl font-bold mb-4">Create New Election</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Election Title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="px-4 py-2 border border-gray-300 rounded-lg dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                  />
                  <input
                    type="datetime-local"
                    placeholder="Start Time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    required
                    className="px-4 py-2 border border-gray-300 rounded-lg dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                  />
                </div>
                <input
                  type="datetime-local"
                  placeholder="End Time"
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                />
                <textarea
                  placeholder="Election Description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
                >
                  Create Election
                </button>
              </form>
            </div>
          )}

          {isLoading ? (
            <div className="text-center py-12">
              <p>Loading elections...</p>
            </div>
          ) : elections.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400">No elections found. Create one to get started!</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {elections.map((election) => (
                <div key={election.id} className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">{election.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 mt-1">{election.description}</p>
                      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                        <p><span className="font-semibold">Status:</span> {election.status}</p>
                        <p><span className="font-semibold">Total Votes:</span> {election.totalVotes}</p>
                        <p><span className="font-semibold">Start:</span> {new Date(election.startTime).toLocaleString()}</p>
                        <p><span className="font-semibold">End:</span> {new Date(election.endTime).toLocaleString()}</p>
                      </div>
                    </div>
                    <Link
                      href={`/admin/elections/${election.id}`}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
