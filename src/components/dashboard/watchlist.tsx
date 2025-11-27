import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { watchlistItems } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";

export function Watchlist() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Watchlist</CardTitle>
          <CardDescription>Your tracked stocks.</CardDescription>
        </div>
        <Button size="sm" className="gap-1">
          <Plus className="h-4 w-4" />
          Add Stock
        </Button>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {watchlistItems.map((item) => (
            <li key={item.symbol} className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{item.symbol}</p>
                <p className="text-sm text-muted-foreground truncate max-w-[120px]">{item.name}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">${item.price.toFixed(2)}</p>
                <p
                  className={cn(
                    "text-sm",
                    item.change >= 0 ? "text-accent" : "text-destructive"
                  )}
                >
                  {item.change >= 0 ? "+" : ""}
                  {item.change.toFixed(2)} ({item.changePercent.toFixed(2)}%)
                </p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
