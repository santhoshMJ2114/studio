"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { newsArticles } from "@/lib/mock-data";
import type { NewsArticle } from "@/lib/types";
import { analyzeSentimentAction } from "@/app/actions";
import { Skeleton } from "@/components/ui/skeleton";

export function NewsFeed() {
  const [articles, setArticles] = React.useState<NewsArticle[]>(newsArticles);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchSentiments = async () => {
      setLoading(true);
      const sentimentPromises = newsArticles.map(async (article) => {
        const result = await analyzeSentimentAction(article.headline + " " + article.summary);
        return {
          ...article,
          sentiment: result.sentiment,
        };
      });

      const articlesWithSentiment = await Promise.all(sentimentPromises);
      setArticles(articlesWithSentiment);
      setLoading(false);
    };

    fetchSentiments();
  }, []);

  const getSentimentVariant = (
    sentiment: NewsArticle["sentiment"]
  ): "default" | "secondary" | "destructive" => {
    switch (sentiment) {
      case "positive":
        return "default";
      case "negative":
        return "destructive";
      default:
        return "secondary";
    }
  };
  
    const getSentimentBgColor = (
    sentiment: NewsArticle["sentiment"]
  ) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-accent';
      case 'negative':
        return 'bg-destructive';
      default:
        return 'bg-secondary';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Financial News</CardTitle>
        <CardDescription>
          Latest market news with AI-powered sentiment analysis.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-start gap-4">
                <Skeleton className="h-3 w-3 mt-1.5 rounded-full" />
                <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))
          : articles.map((article) => (
              <a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start gap-4">
                    <span className={`mt-1.5 h-3 w-3 rounded-full ${getSentimentBgColor(article.sentiment)}`}></span>
                    <div className="flex-1">
                        <p className="font-semibold leading-tight">{article.headline}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                            {article.source} - {article.summary}
                        </p>
                    </div>
                    {article.sentiment && (
                        <Badge variant={getSentimentVariant(article.sentiment)} className="capitalize">
                            {article.sentiment}
                        </Badge>
                    )}
                </div>
              </a>
            ))}
      </CardContent>
    </Card>
  );
}
