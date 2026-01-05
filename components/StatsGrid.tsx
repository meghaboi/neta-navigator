import React from 'react';
import { PoliticianStats } from '../types';
import { Gavel, TrendingUp, HandCoins, MessageCircle, Mic2, AlertTriangle } from 'lucide-react';

interface StatsGridProps {
  stats: PoliticianStats;
}

const StatCard = ({ icon: Icon, label, value, subtext, colorClass }: any) => (
  <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-start space-x-4">
    <div className={`p-3 rounded-lg ${colorClass} bg-opacity-10`}>
      <Icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-')}`} />
    </div>
    <div>
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
      {subtext && <p className="text-xs text-gray-400 mt-1">{subtext}</p>}
    </div>
  </div>
);

const StatsGrid: React.FC<StatsGridProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      <StatCard
        icon={TrendingUp}
        label="Attendance"
        value={`${stats.attendance_percentage}%`}
        subtext="Parliament/Assembly Sessions"
        colorClass="bg-green-500 text-green-600"
      />
      <StatCard
        icon={AlertTriangle}
        label="Criminal Cases"
        value={stats.criminal_cases}
        subtext="Declared in Affidavits"
        colorClass={stats.criminal_cases > 0 ? "bg-red-500 text-red-600" : "bg-green-500 text-green-600"}
      />
      <StatCard
        icon={HandCoins}
        label="Assets"
        value={`₹${stats.assets_crores} Cr`}
        subtext={`Liabilities: ₹${stats.liabilities_crores} Cr`}
        colorClass="bg-blue-500 text-blue-600"
      />
      <StatCard
        icon={MessageCircle}
        label="Questions Asked"
        value={stats.questions_asked}
        subtext="In current term"
        colorClass="bg-purple-500 text-purple-600"
      />
       <StatCard
        icon={Mic2}
        label="Debates"
        value={stats.debates_participated}
        subtext="Participation count"
        colorClass="bg-orange-500 text-orange-600"
      />
       {/* Calculated Net Worth Card */}
      <StatCard
        icon={Gavel}
        label="Net Worth"
        value={`₹${(stats.assets_crores - stats.liabilities_crores).toFixed(2)} Cr`}
        subtext="Assets - Liabilities"
        colorClass="bg-indigo-500 text-indigo-600"
      />
    </div>
  );
};

export default StatsGrid;