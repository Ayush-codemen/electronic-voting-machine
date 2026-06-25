'use client';

import Sidebar from '@/components/layouts/Sidebar';
import DashboardHeader from '@/components/layouts/DashboardHeader';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';

interface Stats {
  totalElections: number;
  totalVoters: number;
  approvedVoters: number;
  pendingVoters: number;
}

const sidebarItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: '📊' },
  { label: 'Elections', href: '/admin/elections', icon: '🗳️' },
  { label: 'Parties', href: '/admin/parties', icon: '🏛️' },
  { label: 'Candidates', href: '/admin/candidates', icon: '👤' },
  { label: 'Voters', href: '/admin/voters', icon: '👥' },
  { label: 'Audit Logs', href: '/admin/audit-logs', icon: '📋' },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalElections: 0,
    totalVoters: 0,
    approvedVoters: 0,
    pendingVoters: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [electionsRes, votersRes, approvedRes, pendingRes] = await Promise.all([
          fetch('/api/elections/list'),
          fetch('/api/users/list?status=voted'),
          fetch('/api/users/list?status=approved'),
          fetch('/api/users/list?status=pending'),
        ]);

        const elections = await electionsRes.json();
        const voters = await votersRes.json();
        const approved = await approvedRes.json();
        const pending = await pendingRes.json();

        setStats({
          totalElections: elections.data?.elections?.length || 0,
          totalVoters: voters.data?.pagination?.total || 0,
          approvedVoters: approved.data?.pagination?.total || 0,
          pendingVoters: pending.data?.pagination?.total || 0,
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
        toast.error('Failed to load dashboard stats');
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="flex">
      <Sidebar items={sidebarItems} title="Admin Panel" />
      
      <div className="flex-1 ml-64">
        <DashboardHeader title="Admin Dashboard" />
        
        <div className="p-8 bg-gray-50 dark:bg-slate-900 min-h-screen">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Elections" value={stats.totalElections} icon="🗳️" />
                <StatCard title="Total Voters" value={stats.totalVoters} icon="👥" />
                <StatCard title="Approved Voters" value={stats.approvedVoters} icon="✓" color="bg-green-500" />
                <StatCard title="Pending Voters" value={stats.pendingVoters} icon="⏳" color="bg-yellow-500" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <QuickLink href="/admin/elections" title="Manage Elections" icon="🗳️" description="Create and manage elections" />
                <QuickLink href="/admin/candidates" title="Manage Candidates" icon="👤" description="Add and manage candidates" />
                <QuickLink href="/admin/voters" title="Approve Voters" icon="👥" description="Review and approve voters" />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color = 'bg-blue-500' }: { title: string; value: number; icon: string; color?: string }) {
  return (
    <div className={`${color} rounded-lg shadow-lg p-6 text-white`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-90">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <p className="text-4xl">{icon}</p>
      </div>
    </div>
  );
}

function QuickLink({ href, title, icon, description }: { href: string; title: string; icon: string; description: string }) {
  return (
    <Link
      href={href}
      className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition hover:scale-105"
    >
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{description}</p>
    </Link>
  );
}
