import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { marketIndices } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown } from "lucide-react";

export function MarketOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
      {marketIndices.map((index) => (
        <Card key={index.name}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{index.name}</CardTitle>
            {index.change > 0 ? (
              <ArrowUp className="h-4 w-4 text-accent" />
            ) : (
              <ArrowDown className="h-4 w-4 text-destructive" />
            )}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{index.value.toLocaleString()}</div>
            <p
              className={cn(
                "text-xs text-muted-foreground",
                index.change > 0 ? "text-accent" : "text-destructive"
              )}
            >
              {index.change > 0 ? "+" : ""}
              {index.change.toFixed(2)} ({index.changePercent.toFixed(2)}%)
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
