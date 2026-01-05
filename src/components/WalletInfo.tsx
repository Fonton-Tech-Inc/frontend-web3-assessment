'use client';

interface WalletInfoProps {
  address?: string;
  balance?: string;
  isConnected?: boolean;
}

export default function WalletInfo({ 
  address, 
  balance, 
  isConnected = false 
}: WalletInfoProps) {
  if (!isConnected) {
    return (
      <div className="p-8 bg-gray-900/50 backdrop-blur-sm rounded-xl border-2 border-dashed border-gray-800/50 animate-in fade-in duration-500">
        <p className="text-gray-400 text-center">
          No wallet connected
        </p>
      </div>
    );
  }

  const formatAddress = (addr: string) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-6)}`;
  };

  return (
    <div className="p-8 bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-800/50 shadow-lg animate-in fade-in zoom-in duration-500">
      <h2 className="text-2xl font-semibold mb-6 text-white">
        Wallet Information
      </h2>
      
      <div className="space-y-6">
        <div className="animate-in fade-in slide-in-from-left duration-500 delay-100">
          <label className="text-sm font-medium text-gray-400 uppercase tracking-wide">
            Address
          </label>
          <p className="mt-2 text-base font-mono text-white bg-gray-800/50 px-4 py-2 rounded-lg">
            {address ? formatAddress(address) : 'Not available'}
          </p>
        </div>
        
        <div className="animate-in fade-in slide-in-from-left duration-500 delay-200">
          <label className="text-sm font-medium text-gray-400 uppercase tracking-wide">
            TAO Balance
          </label>
          <p className="mt-2 text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            {balance || '0.00'} TAO
          </p>
        </div>
      </div>
    </div>
  );
}

