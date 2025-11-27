"use client";

import * as React from "react";
import {
  Line,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { getPredictionAndHistoryAction } from "@/app/actions";
import type { HistoricalDataPoint } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Skeleton } from "../ui/skeleton";

type CombinedDataPoint = {
  date: string;
  price?: number;
  "7-day Prediction"?: number;
  "30-day Prediction"?: number;
};

interface StockChartProps {
  symbol: string;
}

export default function StockChart({ symbol }: StockChartProps) {
  const [data, setData] = React.useState<CombinedDataPoint[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      const result = await getPredictionAndHistoryAction(symbol);

      if (result.error) {
        setError(result.error);
        setLoading(false);
        return;
      }

      if (result.historicalData && result.predictionResult) {
        const historical: CombinedDataPoint[] = result.historicalData.map(
          (d) => ({
            date: d.date,
            price: d.price,
          })
        );

        const lastHistoricalDate = new Date(
          result.historicalData[result.historicalData.length - 1].date
        );

        const prediction7: CombinedDataPoint[] =
          result.predictionResult.prediction7.map((p, i) => {
            const date = new Date(lastHistoricalDate);
            date.setDate(lastHistoricalDate.getDate() + i + 1);
            return {
              date: date.toISOString().split("T")[0],
              "7-day Prediction": p,
            };
          });

        const prediction30: CombinedDataPoint[] =
          result.predictionResult.prediction30.map((p, i) => {
            const date = new Date(lastHistoricalDate);
            date.setDate(lastHistoricalDate.getDate() + i + 1);
            return {
              date: date.toISOString().split("T")[0],
              "30-day Prediction": p,
            };
          });

        // Combine data for charting
        const combined = [...historical];
        prediction7.forEach((p7, i) => {
            if (i < prediction7.length) {
                combined[historical.length -1 + i] = { ...combined[historical.length -1 + i], ...p7 }
            } else {
                combined.push(p7);
            }
        });
        prediction30.forEach((p30, i) => {
             if (i < prediction30.length) {
                combined[historical.length -1 + i] = { ...combined[historical.length -1 + i], ...p30 }
            } else {
                combined.push(p30);
            }
        });
        
        // Add prediction start point to be same as last closing price
        const lastClose = historical[historical.length-1].price;
        prediction7.unshift({...historical[historical.length - 1], '7-day Prediction': lastClose});
        prediction30.unshift({...historical[historical.length - 1], '30-day Prediction': lastClose});


        setData(combined);
      }

      setLoading(false);
    };

    fetchData();
  }, [symbol]);

  const renderChart = (predictionKey: "7-day Prediction" | "30-day Prediction") => {
    if (loading) {
      return <Skeleton className="h-[400px] w-full" />;
    }
    if (error) {
      return <div className="text-destructive">{error}</div>;
    }

    const predictionData = data.filter(d => d.price !== undefined || d[predictionKey] !== undefined);

    return (
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={predictionData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
          <XAxis
            dataKey="date"
            tickFormatter={(str) => {
              const date = new Date(str);
              if (date.getDate() % 7 === 0) {
                 return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
              }
              return '';
            }}
            stroke="hsl(var(--muted-foreground))"
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="hsl(var(--muted-foreground))"
            tickLine={false}
            axisLine={false}
            domain={['dataMin - 10', 'dataMax + 10']}
            tickFormatter={(val) => `$${val}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--background))",
              borderColor: "hsl(var(--border))",
            }}
            labelStyle={{ color: "hsl(var(--foreground))" }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="price"
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            dot={false}
            name="Historical Price"
          />
          <Line
            type="monotone"
            dataKey={predictionKey}
            stroke="hsl(var(--accent))"
            strokeWidth={2}
            dot={false}
            strokeDasharray="5 5"
            name={predictionKey}
          />
        </LineChart>
      </ResponsiveContainer>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{symbol} Price Chart</CardTitle>
        <CardDescription>
          Historical price data with AI-powered future predictions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="7day">
          <TabsList>
            <TabsTrigger value="7day">7-Day Prediction</TabsTrigger>
            <TabsTrigger value="30day">30-Day Prediction</TabsTrigger>
          </TabsList>
          <TabsContent value="7day" className="mt-4">
            {renderChart("7-day Prediction")}
          </TabsContent>
          <TabsContent value="30day" className="mt-4">
            {renderChart("30-day Prediction")}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
