'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import Link from 'next/link';
import EVMMachine from '@/components/voting/EVMMachine';

interface Candidate {
  id: string;
  name: string;
  partyId: string;
  symbol: string;
  manifesto: string;
  education: string;
  age: number;
  experience: number;
  criminalCases: number;
  assets: number;
}

interface Party {
  id: string;
  name: string;
  symbol: string;
  color: string;
}

export default function VotingBooth() {
  const params = useParams();
  const router = useRouter();
  const electionId = params.electionId as string;

  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [parties, setParties] = useState<Party[]>([]);
  const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null);
  const [isVoting, setIsVoting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [receiptId, setReceiptId] = useState<string | null>(null);
  const [machineStatus, setMachineStatus] = useState<'waiting' | 'ready' | 'voting' | 'voted'>('waiting');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [candidatesRes, partiesRes] = await Promise.all([
          fetch(`/api/candidates/list?electionId=${electionId}`),
          fetch('/api/parties/list'),
        ]);

        const candidatesData = await candidatesRes.json();
        const partiesData = await partiesRes.json();

        if (candidatesData.success) {
          setCandidates(candidatesData.data?.candidates || []);
        }
        if (partiesData.success) {
          setParties(partiesData.data?.parties || []);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
        toast.error('Failed to load candidates');
      } finally {
        setIsLoading(false);
        // Simulate machine becoming ready after loading
        setTimeout(() => {
          setMachineStatus('ready');
        }, 1500);
      }
    };

    fetchData();
  }, [electionId]);

  const getPartyDetails = (partyId: string) => {
    return parties.find((p) => p.id === partyId);
  };

  const handleVote = async () => {
    if (!selectedCandidate) {
      toast.error('Please select a candidate');
      return;
    }

    // Change machine status to voting
    setMachineStatus('voting');
    setIsVoting(true);

    try {
      const res = await fetch('/api/votes/cast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidateId: selectedCandidate,
          electionId,
        }),
      });

      const data = await res.json();

      if (data.success) {
        // Simulate voting process delay
        await new Promise((resolve) => setTimeout(resolve, 1000));
        
        // Change status to voted and show red light
        setMachineStatus('voted');
        setReceiptId(data.data?.receiptId);
        toast.success('Vote cast successfully!');
      } else {
        setMachineStatus('ready');
        toast.error(data.message);
      }
    } catch (error) {
      console.error('Failed to cast vote:', error);
      setMachineStatus('ready');
      toast.error('Failed to cast vote');
    } finally {
      setIsVoting(false);
    }
  };

  if (receiptId) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 flex items-center justify-center p-4">
        <div className="bg-gray-800 border-4 border-yellow-600 rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4 animate-bounce">✓</div>
          <h1 className="text-3xl font-bold text-yellow-400 mb-4 font-mono">VOTE RECORDED</h1>
          
          {/* Red Light Indicator */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-red-600 rounded-full shadow-lg shadow-red-600 animate-pulse"></div>
          </div>

          <div className="bg-black rounded-lg p-6 mb-6 border border-yellow-600">
            <p className="text-sm text-yellow-400 mb-2 font-mono">RECEIPT ID:</p>
            <p className="text-2xl font-mono font-bold text-green-400 break-all">{receiptId}</p>
            <p className="text-xs text-gray-400 mt-3 font-mono">Save this receipt for records</p>
          </div>

          <div className="mb-6 text-left text-sm text-gray-300 space-y-2 font-mono">
            <p className="text-green-400">✓ Vote securely recorded</p>
            <p className="text-green-400">✓ Identity anonymous</p>
            <p className="text-green-400">✓ Cannot be changed</p>
          </div>

          <div className="space-y-3">
            <Link
              href="/voter/dashboard"
              className="block w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-bold uppercase"
            >
              Return to Dashboard
            </Link>
            <button
              onClick={() => window.print()}
              className="w-full px-4 py-3 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition font-bold uppercase"
            >
              Print Receipt
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <EVMMachine
      candidates={candidates}
      parties={parties}
      selectedCandidate={selectedCandidate}
      onSelectCandidate={setSelectedCandidate}
      machineStatus={machineStatus}
      onVote={handleVote}
      isLoading={isVoting}
    />
  );
}
