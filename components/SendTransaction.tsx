'use client';

import { useState } from 'react';
import { useAccount, useSendTransaction, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { PaperAirplaneIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

export function SendTransaction() {
  const { address, isConnected } = useAccount();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const { data: hash, sendTransaction, isPending, error } = useSendTransaction();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipient || !amount) return;

    try {
      sendTransaction({
        to: recipient as `0x${string}`,
        value: parseEther(amount),
      });
    } catch (err) {
      console.error('Transaction error:', err);
    }
  };

  if (!isConnected) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <p className="text-gray-400 text-center">Connect your wallet to send transactions</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
      <h2 className="text-white text-xl font-bold mb-4 flex items-center">
        <PaperAirplaneIcon className="w-6 h-6 mr-2 text-blue-500" />
        Send OKB
      </h2>
      
      <form onSubmit={handleSend} className="space-y-4">
        <div>
          <label className="block text-gray-400 text-sm mb-2">Recipient Address</label>
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="0x..."
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">Amount (OKB)</label>
          <input
            type="number"
            step="0.0001"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.0"
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={isPending || isConfirming || !recipient || !amount}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-lg"
        >
          {isPending ? 'Confirming...' : isConfirming ? 'Processing...' : 'Send Transaction'}
        </button>
      </form>

      {hash && (
        <div className="mt-4 p-4 bg-gray-900 rounded-lg border border-gray-700">
          <p className="text-gray-400 text-sm mb-2">Transaction Hash:</p>
          <a
            href={`https://www.okx.com/explorer/xlayer/tx/${hash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:text-blue-400 text-sm font-mono break-all"
          >
            {hash}
          </a>
        </div>
      )}

      {isSuccess && (
        <div className="mt-4 p-4 bg-green-500 bg-opacity-10 border border-green-500 rounded-lg flex items-center">
          <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" />
          <span className="text-green-500 font-semibold">Transaction successful!</span>
        </div>
      )}

      {error && (
        <div className="mt-4 p-4 bg-red-500 bg-opacity-10 border border-red-500 rounded-lg flex items-center">
          <XCircleIcon className="w-5 h-5 text-red-500 mr-2" />
          <span className="text-red-500 text-sm">{error.message}</span>
        </div>
      )}
    </div>
  );
}
