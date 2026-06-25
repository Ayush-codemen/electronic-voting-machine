'use client';

import Sidebar from '@/components/layouts/Sidebar';
import DashboardHeader from '@/components/layouts/DashboardHeader';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

interface Voter {
  id: string;
  name: string;
  email: string;
  voterId: string;
  aadhaarNumber: string;
  phone: string;
  status: string;
  createdAt: string;
}

const sidebarItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: '📊' },
  { label: 'Elections', href: '/admin/elections', icon: '🗳️' },
  { label: 'Parties', href: '/admin/parties', icon: '🏛️' },
  { label: 'Candidates', href: '/admin/candidates', icon: '👤' },
  { label: 'Voters', href: '/admin/voters', icon: '👥' },
  { label: 'Audit Logs', href: '/admin/audit-logs', icon: '📋' },
];

export default function VotersPage() {
  const [voters, setVoters] = useState<Voter[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('pending');
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchVoters();
  }, [statusFilter, page]);

  const fetchVoters = async () => {
    try {
      const res = await fetch(`/api/users/list?status=${statusFilter}&page=${page}`);
      const data = await res.json();
      if (data.success) {
        setVoters(data.data?.users || []);
      }
    } catch (error) {
      console.error('Failed to fetch voters:', error);
      toast.error('Failed to load voters');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = async (voterId: string) => {
    try {
      const res = await fetch(`/api/users/${voterId}/approve`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'approved' }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success('Voter approved');
        fetchVoters();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error('Failed to approve voter:', error);
      toast.error('Failed to approve voter');
    }
  };

  const handleReject = async (voterId: string) => {
    try {
      const res = await fetch(`/api/users/${voterId}/approve`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'rejected' }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success('Voter rejected');
        fetchVoters();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error('Failed to reject voter:', error);
      toast.error('Failed to reject voter');
    }
  };

  return (
    <div className="flex">
      <Sidebar items={sidebarItems} title="Admin Panel" />
      
      <div className="flex-1 ml-64">
        <DashboardHeader title="Voter Management" />
        
        <div className="p-8 bg-gray-50 dark:bg-slate-900 min-h-screen">
          <div className="mb-6 flex gap-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Voters</h2>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg dark:bg-slate-700 dark:border-slate-600 dark:text-white"
            >
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <p>Loading voters...</p>
            </div>
          ) : voters.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400">No voters found</p>
            </div>
          ) : (
            <div className="overflow-x-auto bg-white dark:bg-slate-800 rounded-lg shadow-lg">
              <table className="w-full">
                <thead className="bg-gray-100 dark:bg-slate-700 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold">Name</th>
                    <th className="px-6 py-3 text-left font-semibold">Email</th>
                    <th className="px-6 py-3 text-left font-semibold">Voter ID</th>
                    <th className="px-6 py-3 text-left font-semibold">Phone</th>
                    <th className="px-6 py-3 text-left font-semibold">Status</th>
                    <th className="px-6 py-3 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {voters.map((voter) => (
                    <tr key={voter.id} className="border-b hover:bg-gray-50 dark:hover:bg-slate-700">
                      <td className="px-6 py-3">{voter.name}</td>
                      <td className="px-6 py-3">{voter.email}</td>
                      <td className="px-6 py-3">{voter.voterId}</td>
                      <td className="px-6 py-3">{voter.phone}</td>
                      <td className="px-6 py-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          voter.status === 'approved' ? 'bg-green-100 text-green-800' :
                          voter.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {voter.status}
                        </span>
                      </td>
                      <td className="px-6 py-3 space-x-2">
                        {voter.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleApprove(voter.id)}
                              className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-sm transition"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleReject(voter.id)}
                              className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm transition"
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
