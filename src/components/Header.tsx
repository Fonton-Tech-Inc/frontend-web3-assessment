'use client';

import WalletConnection from './WalletConnection';

export default function Header() {
  return (
    <header className="w-full border-b border-gray-800/50 bg-black/40 backdrop-blur-sm animate-in slide-in-from-top duration-500">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white animate-in fade-in duration-700">
          Bittensor Portfolio
        </h1>
        <div className="animate-in fade-in slide-in-from-right duration-700 delay-100">
          <WalletConnection />
        </div>
      </div>
    </header>
  );
}

