export interface AssetHistoryPoint {
  year: string;
  value: number; // In Crores
}

export interface NewsItem {
  headline: string;
  source: string;
  date: string;
  sentiment: 'Positive' | 'Negative' | 'Neutral';
  summary: string;
  url?: string;
}

export interface PoliticianStats {
  attendance_percentage: number;
  questions_asked: number;
  criminal_cases: number;
  assets_crores: number;
  liabilities_crores: number;
  debates_participated: number;
}

export interface PoliticianProfile {
  name: string;
  party: string;
  constituency: string;
  state: string;
  role: string;
  age: number;
  education: string;
  bio: string;
  stats: PoliticianStats;
  assets_history: AssetHistoryPoint[];
  recent_news: NewsItem[];
  social_handles: {
    twitter?: string;
    facebook?: string;
  };
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}