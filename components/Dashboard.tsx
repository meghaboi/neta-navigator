import React from 'react';
import { PoliticianProfile } from '../types';
import ProfileCard from './ProfileCard';
import StatsGrid from './StatsGrid';
import AssetChart from './AssetChart';
import NewsFeed from './NewsFeed';

interface DashboardProps {
  data: PoliticianProfile | null;
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  if (!data) return null;

  return (
    <div className="animate-fade-in pb-12">
      <ProfileCard profile={data} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <StatsGrid stats={data.stats} />
          <AssetChart data={data.assets_history} />
        </div>
        
        <div className="lg:col-span-1">
          <NewsFeed news={data.recent_news} />
          
          <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-5">
            <h4 className="text-blue-900 font-semibold mb-2">Did you know?</h4>
            <p className="text-blue-800 text-sm">
              You can file an RTI (Right to Information) request to get specific details about {data.name}'s constituency fund utilization if it's not publicly clear.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;