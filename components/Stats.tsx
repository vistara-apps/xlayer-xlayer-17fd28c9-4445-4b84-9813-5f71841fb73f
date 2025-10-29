'use client';

import { useBlockNumber, useGasPrice } from 'wagmi';
import { formatGwei } from 'viem';

export function Stats() {
  const { data: blockNumber } = useBlockNumber({ watch: true });
  const { data: gasPrice } = useGasPrice({ watch: true });

  const stats = [
    {
      label: 'Current Block',
      value: blockNumber?.toString() || 'Loading...',
      color: 'text-blue-500',
    },
    {
      label: 'Gas Price',
      value: gasPrice ? `${formatGwei(gasPrice)} Gwei` : 'Loading...',
      color: 'text-green-500',
    },
    {
      label: 'TPS Capacity',
      value: '5,000',
      color: 'text-blue-500',
    },
    {
      label: 'Network',
      value: 'X Layer',
      color: 'text-green-500',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-gray-800 rounded-lg p-4 border border-gray-700 shadow-md"
        >
          <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
          <p className={`${stat.color} text-xl font-bold font-mono`}>{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
