'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';

export function Header() {
  return (
    <header className="bg-gray-900 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">X</span>
            </div>
            <div>
              <h1 className="text-white text-xl font-bold">X Layer dApp</h1>
              <p className="text-gray-400 text-xs">OKX L2 Network</p>
            </div>
          </div>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}
