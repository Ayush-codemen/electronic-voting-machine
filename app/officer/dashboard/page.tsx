'use client';

import Sidebar from '@/components/layouts/Sidebar';
import DashboardHeader from '@/components/layouts/DashboardHeader';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';

interface Stats {
  totalVoters: number;
  approvedVoters: number;
  votedVoters: number;
  voteTurnout: number;
}

const sidebarItems = [
  { label: 'Dashboard', href: '/officer/dashboard', icon: '📊' },
  { label: 'Verify Voters', href: '/officer/verify-voters', icon: '✓' },
  { label: 'Live Monitoring', href: '/officer/monitoring', icon: '📈' },
  { label: 'Reports', href: '/officer/reports', icon: '📄' },
];

export default function OfficerDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalVoters: 0,
    approvedVoters: 0,
    votedVoters: 0,
    voteTurnout: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [totalRes, approvedRes, votedRes] = await Promise.all([
          fetch('/api/users/list?status=approved'),
          fetch('/api/users/list?status=approved'),
          fetch('/api/users/list?status=voted'),
        ]);

        const total = await totalRes.json();
        const approved = await approvedRes.json();
        const voted = await votedRes.json();

        const totalVoters = total.data?.pagination?.total || 0;
        const approvedVoters = approved.data?.pagination?.total || 0;
        const votedVoters = voted.data?.pagination?.total || 0;

        setStats({
          totalVoters: totalVoters,
          approvedVoters: approvedVoters,
          votedVoters: votedVoters,
          voteTurnout: approvedVoters > 0 ? Math.round((votedVoters / approvedVoters) * 100) : 0,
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
      <Sidebar items={sidebarItems} title="Officer Panel" />
      
      <div className="flex-1 ml-64">
        <DashboardHeader title="Officer Dashboard" />
        
        <div className="p-8 bg-gray-50 dark:bg-slate-900 min-h-screen">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Voters" value={stats.totalVoters} icon="👥" />
                <StatCard title="Approved Voters" value={stats.approvedVoters} icon="✓" color="bg-green-500" />
                <StatCard title="Voted Voters" value={stats.votedVoters} icon="🗳️" color="bg-blue-500" />
                <StatCard title="Turnout %" value={stats.voteTurnout} icon="📊" color="bg-purple-500" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <QuickLink href="/officer/verify-voters" title="Verify Voters" icon="✓" description="Check and verify voter identities" />
                <QuickLink href="/officer/monitoring" title="Live Monitoring" icon="📈" description="Real-time voting statistics" />
                <QuickLink href="/officer/reports" title="Generate Reports" icon="📄" description="Export voting reports" />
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
