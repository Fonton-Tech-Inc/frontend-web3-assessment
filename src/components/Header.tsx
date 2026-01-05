'use client';

import WalletConnection from './WalletConnection';

export default function Header() {
  return (
    <header className="w-full border-b border-gray-800/50 bg-black/40 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">
          Bittensor Portfolio
        </h1>
        <WalletConnection />
      </div>
    </header>
  );
}

