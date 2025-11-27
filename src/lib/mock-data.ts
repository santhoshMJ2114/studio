import type { MarketIndex, Portfolio, WatchlistItem, NewsArticle, HistoricalDataPoint, Holding } from './types';

export const marketIndices: MarketIndex[] = [
  { name: 'S&P 500', value: 5472.30, change: 21.43, changePercent: 0.39 },
  { name: 'Dow 30', value: 39411.21, change: 260.88, changePercent: 0.67 },
  { name: 'Nasdaq', value: 17857.02, change: -192.54, changePercent: -1.09 },
  { name: 'Russell 2000', value: 2022.03, change: -4.31, changePercent: -0.21 },
];

const mockHoldings: Holding[] = [
    { symbol: 'AAPL', name: 'Apple Inc.', quantity: 10, avgPrice: 150.75, currentPrice: 208.14, changePercent: 1.22 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', quantity: 5, avgPrice: 140.20, currentPrice: 180.79, changePercent: -0.87 },
    { symbol: 'TSLA', name: 'Tesla, Inc.', quantity: 15, avgPrice: 250.00, currentPrice: 182.58, changePercent: -0.28 },
    { symbol: 'AMZN', name: 'Amazon.com, Inc.', quantity: 8, avgPrice: 130.50, currentPrice: 185.57, changePercent: -1.86 },
];

const calculatePortfolio = (holdings: Holding[]): Portfolio => {
    const totalInvestment = holdings.reduce((acc, h) => acc + h.quantity * h.avgPrice, 0);
    const currentValue = holdings.reduce((acc, h) => acc + h.quantity * h.currentPrice, 0);
    const totalPandL = currentValue - totalInvestment;
    const totalPandLPercent = (totalPandL / totalInvestment) * 100;
    return {
        holdings,
        totalInvestment,
        currentValue,
        totalPandL,
        totalPandLPercent,
    };
};

export const portfolio: Portfolio = calculatePortfolio(mockHoldings);

export const watchlistItems: WatchlistItem[] = [
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 447.67, change: -2.12, changePercent: -0.47 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 124.00, change: -2.89, changePercent: -2.28 },
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.', price: 198.88, change: 2.59, changePercent: 1.32 },
  { symbol: 'V', name: 'Visa Inc.', price: 275.45, change: 1.02, changePercent: 0.37 },
];

export const newsArticles: NewsArticle[] = [
  { id: '1', source: 'Bloomberg', headline: 'Federal Reserve hints at potential rate cuts later this year, markets react positively.', summary: 'Investors are optimistic as the Fed Chair suggested a dovish pivot may be on the horizon.', url: '#' },
  { id: '2', source: 'Reuters', headline: 'Tech sector sees minor sell-off as investors take profits.', summary: 'After a strong quarter, some analysts see the current dip as a healthy correction.', url: '#' },
  { id: '3', source: 'Wall Street Journal', headline: 'New EV startup XYZ Motors files for bankruptcy, citing supply chain issues.', summary: 'The collapse of XYZ Motors raises concerns about the viability of smaller players in the competitive EV market.', url: '#' },
  { id: '4', source: 'Financial Times', headline: 'Global oil prices remain stable despite geopolitical tensions.', summary: 'OPEC+ maintains its production quotas, leading to price stability in the short term.', url: '#' },
  { id: '5', source: 'MarketWatch', headline: 'NVIDIA shares fall after report of new competitor emerging in AI chip space.', summary: 'A new startup claims to have a chip that outperforms current market leaders, causing a stir among investors.', url: '#' },
];

export const generateHistoricalData = (days: number): HistoricalDataPoint[] => {
    const data: HistoricalDataPoint[] = [];
    let lastPrice = 150 + Math.random() * 50;
    const today = new Date();
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        const change = (Math.random() - 0.48) * 5;
        lastPrice += change;
        lastPrice = Math.max(lastPrice, 20); // ensure price doesn't go negative
        data.push({
            date: date.toISOString().split('T')[0],
            price: parseFloat(lastPrice.toFixed(2)),
            volume: Math.floor(Math.random() * 5000000) + 1000000,
        });
    }
    return data;
};
