'use server';
/**
 * @fileOverview This file defines a Genkit flow for analyzing the sentiment of financial news articles.
 *
 * It uses an LLM to classify the sentiment of a given news article as positive, neutral, or negative.
 *
 * @fileOverview This module exports:
 *   - `analyzeNewsSentiment(input: string)`:  Analyzes the sentiment of the given news article.
 *   - `FinancialNewsSentimentAnalysisInput`: The input type for the `analyzeNewsSentiment` function (a string).
 *   - `FinancialNewsSentimentAnalysisOutput`: The output type, which is an object containing the sentiment analysis result.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FinancialNewsSentimentAnalysisInputSchema = z.string().describe('The financial news article to analyze.');
export type FinancialNewsSentimentAnalysisInput = z.infer<typeof FinancialNewsSentimentAnalysisInputSchema>;

const FinancialNewsSentimentAnalysisOutputSchema = z.object({
  sentiment: z
    .enum(['positive', 'neutral', 'negative'])
    .describe('The sentiment of the news article.'),
});
export type FinancialNewsSentimentAnalysisOutput = z.infer<typeof FinancialNewsSentimentAnalysisOutputSchema>;

export async function analyzeNewsSentiment(input: FinancialNewsSentimentAnalysisInput): Promise<FinancialNewsSentimentAnalysisOutput> {
  return financialNewsSentimentAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'financialNewsSentimentAnalysisPrompt',
  input: {schema: FinancialNewsSentimentAnalysisInputSchema},
  output: {schema: FinancialNewsSentimentAnalysisOutputSchema},
  prompt: `Analyze the sentiment of the following news article. Classify it as positive, neutral, or negative.

News Article:
{{article}}

Sentiment:`,
});

const financialNewsSentimentAnalysisFlow = ai.defineFlow(
  {
    name: 'financialNewsSentimentAnalysisFlow',
    inputSchema: FinancialNewsSentimentAnalysisInputSchema,
    outputSchema: FinancialNewsSentimentAnalysisOutputSchema,
  },
  async article => {
    const {output} = await prompt({article});
    return output!;
  }
);
