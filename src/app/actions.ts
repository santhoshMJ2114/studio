"use server";

import { getStockPricePrediction } from "@/ai/flows/ml-powered-price-prediction";
import { analyzeNewsSentiment } from "@/ai/flows/financial-news-sentiment-analysis";
import type { HistoricalDataPoint } from "@/lib/types";
import { generateHistoricalData } from "@/lib/mock-data";

export async function getPredictionAndHistoryAction(symbol: string) {
  try {
    // In a real app, you'd fetch real historical data from an API (e.g., Alpha Vantage, Finnhub)
    const historicalData: HistoricalDataPoint[] = generateHistoricalData(90);
    const lastClose = historicalData[historicalData.length - 1].price;

    // Call the ML prediction flow
    // const predictionResult = await getStockPricePrediction({ symbol });
    
    // Using mock prediction to avoid Genkit setup for this example.
    // The line above is what you'd use with a configured Genkit environment.
    const mockPrediction = (days: number, startPrice: number) => {
        let price = startPrice;
        return Array.from({ length: days }, () => {
            price += (Math.random() - 0.45) * 3;
            return price;
        });
    }
    const predictionResult = {
        prediction7: mockPrediction(7, lastClose),
        prediction30: mockPrediction(30, lastClose),
    };


    return { historicalData, predictionResult };
  } catch (error) {
    console.error("Error in getPredictionAndHistoryAction:", error);
    return { error: "Failed to fetch stock data and predictions." };
  }
}

export async function analyzeSentimentAction(article: string) {
  try {
    const result = await analyzeNewsSentiment(article);
    return result;
  } catch (error) {
    console.error("Error in analyzeSentimentAction:", error);
    // Return a neutral sentiment as a fallback
    return { sentiment: "neutral" as const };
  }
}
