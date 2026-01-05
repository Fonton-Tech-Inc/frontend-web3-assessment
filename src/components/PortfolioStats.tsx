'use client';

interface PortfolioStatsProps {
  totalStaked?: string;
  validatorsCount?: number;
  rewards?: string;
  uid?: number;
}

export default function PortfolioStats({
  totalStaked,
  validatorsCount,
  rewards,
  uid
}: PortfolioStatsProps) {
  const stats = [
    {
      label: 'Total Staked',
      value: totalStaked || '0.00',
      unit: 'TAO',
      icon: '🔒'
    },
    {
      label: 'Validators',
      value: validatorsCount?.toString() || '0',
      unit: 'active',
      icon: '⚡'
    },
    {
      label: 'Rewards',
      value: rewards || '0.00',
      unit: 'TAO',
      icon: '💰'
    },
    {
      label: 'UID',
      value: uid?.toString() || 'N/A',
      unit: '',
      icon: '🆔'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="p-6 bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-800/50 shadow-lg hover:shadow-xl hover:border-blue-500/30 transition-all duration-200 animate-in fade-in slide-in-from-bottom duration-500"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl animate-in zoom-in duration-500 delay-300">{stat.icon}</span>
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">
              {stat.label}
            </span>
          </div>
          <div className="mt-2">
            <span className="text-3xl font-bold text-white">
              {stat.value}
            </span>
            {stat.unit && (
              <span className="ml-2 text-lg text-gray-400">
                {stat.unit}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

