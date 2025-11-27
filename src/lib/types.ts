export interface Holding {
  symbol: string;
  name: string;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  changePercent: number;
}

export interface Portfolio {
  holdings: Holding[];
  totalInvestment: number;
  currentValue: number;
  totalPandL: number;
  totalPandLPercent: number;
}

export interface WatchlistItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface NewsArticle {
  id: string;
  source: string;
  headline: string;
  summary: string;
  url: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
}

export interface MarketIndex {
    name: string;
    value: number;
    change: number;
    changePercent: number;
}

export interface HistoricalDataPoint {
  date: string;
  price: number;
  volume: number;
}
