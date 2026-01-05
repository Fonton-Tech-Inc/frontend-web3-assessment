'use client';

import Header from '@/components/Header';
import WalletInfo from '@/components/WalletInfo';
import PortfolioStats from '@/components/PortfolioStats';


export default function Home() {
  const isWalletConnected = false;
  const walletAddress = undefined;
  const taoBalance = undefined;
  const totalStaked = undefined;
  const validatorsCount = undefined;
  const rewards = undefined;
  const uid = undefined;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
      <Header />
      
      <main className="container mx-auto px-6 py-12 max-w-7xl">
        <div className="mb-12 text-center animate-in fade-in slide-in-from-bottom duration-700">
          <h2 className="text-5xl font-bold text-white mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Your Bittensor Portfolio
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Connect your wallet to view your TAO balance, staking information, and portfolio statistics
          </p>
        </div>

        <div className="mb-8 animate-in fade-in slide-in-from-bottom duration-700 delay-150">
          <WalletInfo
            address={walletAddress}
            balance={taoBalance}
            isConnected={isWalletConnected}
          />
        </div>

        <div className="mb-12 animate-in fade-in slide-in-from-bottom duration-700 delay-300">
          <h3 className="text-3xl font-semibold text-white mb-8">
            Portfolio Statistics
          </h3>
          <PortfolioStats
            totalStaked={totalStaked}
            validatorsCount={validatorsCount}
            rewards={rewards}
            uid={uid}
          />
        </div>

        {!isWalletConnected && (
          <div className="mt-16 p-8 bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 rounded-xl animate-in fade-in slide-in-from-bottom duration-700 delay-500">
            <h3 className="text-xl font-semibold text-white mb-4">
              Implementation Instructions
            </h3>
            <ul className="list-disc list-inside space-y-3 text-gray-300">
              <li>Implement wallet connection functionality (e.g., using Polkadot.js extension)</li>
              <li>Retrieve wallet address and TAO balance from bittensor network</li>
              <li>Fetch staking information (total staked, validators, rewards)</li>
              <li>Display UID information if applicable</li>
              <li>Handle connection state and errors appropriately</li>
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}
