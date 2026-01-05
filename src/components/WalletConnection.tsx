'use client';

export default function WalletConnection() {
  const handleConnect = () => {
    console.log('Connect wallet - to be implemented');
  };

  return (
    <button
      onClick={handleConnect}
      className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-medium rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
    >
      Connect Wallet
    </button>
  );
}

