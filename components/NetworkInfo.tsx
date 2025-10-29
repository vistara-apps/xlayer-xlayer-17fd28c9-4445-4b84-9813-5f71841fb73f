'use client';

import { useAccount, useBalance, useBlockNumber } from 'wagmi';
import { formatEther } from 'viem';
import { XLAYER_CHAIN } from '@/lib/constants';

export function NetworkInfo() {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({ address });
  const { data: blockNumber } = useBlockNumber({ watch: true });

  if (!isConnected) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <p className="text-gray-400 text-center">Connect your wallet to view network information</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
      <h2 className="text-white text-xl font-bold mb-4">Network Information</h2>
      <div className="space-y-4">
        <div className="flex justify-between items-center pb-3 border-b border-gray-700">
          <span className="text-gray-400">Chain ID</span>
          <span className="text-white font-mono">{XLAYER_CHAIN.id}</span>
        </div>
        <div className="flex justify-between items-center pb-3 border-b border-gray-700">
          <span className="text-gray-400">Network</span>
          <span className="text-white">{XLAYER_CHAIN.name}</span>
        </div>
        <div className="flex justify-between items-center pb-3 border-b border-gray-700">
          <span className="text-gray-400">Current Block</span>
          <span className="text-white font-mono">{blockNumber?.toString() || 'Loading...'}</span>
        </div>
        <div className="flex justify-between items-center pb-3 border-b border-gray-700">
          <span className="text-gray-400">Your Address</span>
          <span className="text-white font-mono text-sm">
            {address?.slice(0, 6)}...{address?.slice(-4)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-400">Balance</span>
          <span className="text-green-500 font-bold">
            {balance ? `${parseFloat(formatEther(balance.value)).toFixed(4)} OKB` : '0 OKB'}
          </span>
        </div>
      </div>
    </div>
  );
}
