'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Candidate {
  id: string;
  name: string;
  partyId: string;
  symbol: string;
}

interface Party {
  id: string;
  name: string;
  color: string;
  symbolImage?: string;
}

interface EVMMachineProps {
  candidates: Candidate[];
  parties: Party[];
  selectedCandidate: string | null;
  onSelectCandidate: (candidateId: string) => void;
  machineStatus: 'waiting' | 'ready' | 'voting' | 'voted';
  onVote: () => void;
  isLoading: boolean;
}

export default function EVMMachine({
  candidates,
  parties,
  selectedCandidate,
  onSelectCandidate,
  machineStatus,
  onVote,
  isLoading,
}: EVMMachineProps) {
  const getPartyDetails = (partyId: string) => {
    return parties.find((p) => p.id === partyId);
  };

  const getStatusColor = () => {
    switch (machineStatus) {
      case 'waiting':
        return 'bg-gray-800';
      case 'ready':
        return 'bg-green-900';
      case 'voting':
        return 'bg-yellow-900';
      case 'voted':
        return 'bg-red-900';
      default:
        return 'bg-gray-800';
    }
  };

  const getStatusText = () => {
    switch (machineStatus) {
      case 'waiting':
        return 'Waiting for permission...';
      case 'ready':
        return 'Ready to vote';
      case 'voting':
        return 'Voting in progress...';
      case 'voted':
        return 'Vote recorded';
      default:
        return 'Offline';
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 p-4">
      <div className={`w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden transition-all ${getStatusColor()}`}>
        {/* EVM Machine Top Panel */}
        <div className="bg-gray-900 border-b-4 border-yellow-600 p-6">
          <h1 className="text-center text-3xl font-bold text-yellow-400 font-mono">
            ELECTRONIC VOTING MACHINE
          </h1>
          <p className="text-center text-yellow-300 text-sm mt-2 font-mono">Model: EVM-2024</p>
        </div>

        {/* Status Indicator Panel */}
        <div className="bg-gray-800 px-8 py-6 flex justify-between items-center border-b-2 border-gray-700">
          <div className="flex items-center gap-8">
            {/* Waiting Light */}
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-12 h-12 rounded-full shadow-lg transition-all ${
                  machineStatus === 'waiting'
                    ? 'bg-yellow-400 shadow-yellow-400 animate-pulse'
                    : 'bg-gray-600'
                }`}
              ></div>
              <span className="text-xs text-gray-400 font-mono">WAIT</span>
            </div>

            {/* Ready Light */}
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-12 h-12 rounded-full shadow-lg transition-all ${
                  machineStatus === 'ready'
                    ? 'bg-green-500 shadow-green-500 animate-pulse'
                    : 'bg-gray-600'
                }`}
              ></div>
              <span className="text-xs text-gray-400 font-mono">READY</span>
            </div>

            {/* Voting Light */}
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-12 h-12 rounded-full shadow-lg transition-all ${
                  machineStatus === 'voting'
                    ? 'bg-blue-500 shadow-blue-500 animate-pulse'
                    : 'bg-gray-600'
                }`}
              ></div>
              <span className="text-xs text-gray-400 font-mono">VOTE</span>
            </div>

            {/* Voted Light */}
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-12 h-12 rounded-full shadow-lg transition-all ${
                  machineStatus === 'voted'
                    ? 'bg-red-600 shadow-red-600 animate-pulse'
                    : 'bg-gray-600'
                }`}
              ></div>
              <span className="text-xs text-gray-400 font-mono">VOTED</span>
            </div>
          </div>

          {/* Status Display */}
          <div className="text-right">
            <div className="bg-black px-4 py-2 rounded border border-yellow-600">
              <p className="text-yellow-400 font-mono text-sm font-bold">{getStatusText()}</p>
            </div>
          </div>
        </div>

        {/* Main Voting Display */}
        <div className="bg-gray-850 p-8">
          <h2 className="text-center text-xl font-bold text-yellow-300 mb-8 font-mono">
            SELECT YOUR CHOICE
          </h2>

          {/* Candidate Buttons Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            {candidates.map((candidate) => {
              const party = getPartyDetails(candidate.partyId);
              const isSelected = selectedCandidate === candidate.id;

              return (
                <button
                  key={candidate.id}
                  onClick={() => onSelectCandidate(candidate.id)}
                  disabled={machineStatus === 'voted'}
                  className={`relative group transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${
                    isSelected ? 'ring-4 ring-yellow-400 scale-105' : ''
                  }`}
                >
                  {/* Button Container */}
                  <div
                    className={`border-4 border-gray-600 rounded-lg p-4 flex flex-col items-center gap-3 transition-all ${
                      isSelected ? 'bg-yellow-600 border-yellow-400' : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                  >
                    {/* Party Symbol/Logo Area */}
                    <div className="w-16 h-16 flex items-center justify-center bg-gray-900 rounded border-2 border-gray-500">
                      {party?.symbolImage ? (
                        <Image
                          src={party.symbolImage}
                          alt={party.name}
                          width={48}
                          height={48}
                          className="object-contain"
                        />
                      ) : (
                        <span className="text-3xl">{candidate.symbol}</span>
                      )}
                    </div>

                    {/* Party Name */}
                    <div className="text-center">
                      <p
                        className={`text-xs font-bold mb-1 ${
                          isSelected ? 'text-white' : 'text-gray-200'
                        }`}
                      >
                        {party?.name || 'Independent'}
                      </p>
                      <p
                        className={`text-xs ${isSelected ? 'text-white' : 'text-gray-300'}`}
                      >
                        {candidate.name}
                      </p>
                    </div>

                    {/* Selection Indicator */}
                    {isSelected && (
                      <div className="absolute -top-3 -right-3 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold animate-pulse">
                        ✓
                      </div>
                    )}
                  </div>

                  {/* Button Number (Sequential) */}
                  <div className="absolute -left-2 -top-2 bg-yellow-400 text-black rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                    {candidates.indexOf(candidate) + 1}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Control Buttons */}
          <div className="flex gap-4 justify-center mt-8">
            <button
              disabled={machineStatus === 'voted' || machineStatus === 'waiting'}
              className="px-6 py-3 bg-gray-600 hover:bg-gray-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-bold rounded border-2 border-gray-500 transition-all uppercase text-sm"
            >
              Clear
            </button>

            <button
              onClick={onVote}
              disabled={!selectedCandidate || isLoading || machineStatus !== 'ready'}
              className={`px-8 py-3 font-bold rounded border-2 transition-all uppercase text-sm ${
                selectedCandidate && machineStatus === 'ready'
                  ? 'bg-green-600 hover:bg-green-500 border-green-400 text-white'
                  : 'bg-gray-600 border-gray-500 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isLoading ? 'VOTING...' : 'CONFIRM VOTE'}
            </button>

            <button
              disabled={machineStatus === 'voted'}
              className="px-6 py-3 bg-gray-600 hover:bg-gray-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-bold rounded border-2 border-gray-500 transition-all uppercase text-sm"
            >
              Help
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-900 border-t-4 border-yellow-600 p-4 text-center">
          <p className="text-gray-400 text-xs font-mono">
            Authorized Election Commission System
          </p>
        </div>
      </div>
    </div>
  );
}
