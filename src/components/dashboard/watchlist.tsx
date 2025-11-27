"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { watchlistItems as initialWatchlistItems } from "@/lib/mock-data";
import type { WatchlistItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";

export function Watchlist() {
  const [watchlist, setWatchlist] =
    React.useState<WatchlistItem[]>(initialWatchlistItems);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [newStockSymbol, setNewStockSymbol] = React.useState("");

  const handleAddStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (newStockSymbol.trim() === "") return;

    // In a real app, you'd fetch stock data from an API
    const newStock: WatchlistItem = {
      symbol: newStockSymbol.toUpperCase(),
      name: "New Stock Company", // Placeholder name
      price: Math.random() * 500,
      change: (Math.random() - 0.5) * 10,
      changePercent: (Math.random() - 0.5) * 5,
    };

    setWatchlist((prev) => [...prev, newStock]);
    setNewStockSymbol("");
    setIsDialogOpen(false);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Watchlist</CardTitle>
          <CardDescription>Your tracked stocks.</CardDescription>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1">
              <Plus className="h-4 w-4" />
              Add Stock
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <form onSubmit={handleAddStock}>
              <DialogHeader>
                <DialogTitle>Add to Watchlist</DialogTitle>
                <DialogDescription>
                  Enter the symbol of the stock you want to track.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="symbol" className="text-right">
                    Symbol
                  </Label>
                  <Input
                    id="symbol"
                    value={newStockSymbol}
                    onChange={(e) => setNewStockSymbol(e.target.value)}
                    className="col-span-3"
                    placeholder="e.g., AAPL"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Add Stock</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {watchlist.map((item) => (
            <li key={item.symbol} className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{item.symbol}</p>
                <p className="text-sm text-muted-foreground truncate max-w-[120px]">
                  {item.name}
                </p>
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
