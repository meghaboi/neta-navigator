import React from 'react';
import { NewsItem } from '../types';
import { ExternalLink, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface NewsFeedProps {
  news: NewsItem[];
}

const SentimentBadge = ({ sentiment }: { sentiment: string }) => {
  let color = "bg-gray-100 text-gray-600";
  let Icon = Minus;

  if (sentiment === 'Positive') {
    color = "bg-green-100 text-green-700";
    Icon = TrendingUp;
  } else if (sentiment === 'Negative') {
    color = "bg-red-100 text-red-700";
    Icon = TrendingDown;
  }

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
      <Icon className="w-3 h-3" />
      {sentiment}
    </span>
  );
};

const NewsFeed: React.FC<NewsFeedProps> = ({ news }) => {
  if (!news || news.length === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-900">Recent Coverage & Sentiment</h3>
      </div>
      <div className="divide-y divide-gray-100">
        {news.map((item, index) => (
          <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-start gap-4 mb-2">
              <h4 className="font-semibold text-gray-900 leading-tight">{item.headline}</h4>
              <SentimentBadge sentiment={item.sentiment} />
            </div>
            <p className="text-sm text-gray-600 mb-3">{item.summary}</p>
            <div className="flex items-center justify-between text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-500">{item.source}</span>
                <span>•</span>
                <span>{item.date}</span>
              </div>
              {/* Note: URL is optional in our schema, so we only show link if simulated URL exists */}
              {item.url && (
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-brand-600 hover:text-brand-700">
                  Read <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsFeed;