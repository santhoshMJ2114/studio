import { MarketOverview } from "@/components/dashboard/market-overview";
import { Portfolio } from "@/components/dashboard/portfolio";
import { Watchlist } from "@/components/dashboard/watchlist";
import { NewsFeed } from "@/components/dashboard/news-feed";
import StockChart from "@/components/dashboard/stock-chart";

export default function Dashboard() {
  return (
    <div className="grid gap-4 md:gap-8 lg:grid-cols-5">
      <div className="col-span-full">
        <MarketOverview />
      </div>
      <div className="grid gap-4 lg:col-span-3">
        <StockChart symbol="AAPL" />
        <NewsFeed />
      </div>
      <div className="grid gap-4 lg:col-span-2">
        <Portfolio />
        <Watchlist />
      </div>
    </div>
  );
}
