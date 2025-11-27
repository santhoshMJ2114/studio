import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { portfolio } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown } from 'lucide-react';

export function Portfolio() {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Portfolio</CardTitle>
        <CardDescription>
          Your current investment holdings and performance.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-muted/50 rounded-lg">
                <div className="text-sm text-muted-foreground">Current Value</div>
                <div className="text-2xl font-bold">{formatCurrency(portfolio.currentValue)}</div>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
                <div className="text-sm text-muted-foreground">Overall P/L</div>
                <div className={cn(
                    "text-2xl font-bold flex items-center gap-1",
                    portfolio.totalPandL >= 0 ? "text-accent" : "text-destructive"
                )}>
                    {portfolio.totalPandL >= 0 ? <ArrowUp className="h-5 w-5" /> : <ArrowDown className="h-5 w-5" />}
                    {formatCurrency(portfolio.totalPandL)}
                </div>
                 <p className={cn(
                    "text-xs",
                    portfolio.totalPandLPercent >= 0 ? "text-accent" : "text-destructive"
                )}>
                    {portfolio.totalPandLPercent.toFixed(2)}%
                </p>
            </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Asset</TableHead>
              <TableHead className="text-right">Quantity</TableHead>
              <TableHead className="text-right">Avg. Price</TableHead>
              <TableHead className="text-right">Current Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {portfolio.holdings.map((holding) => (
              <TableRow key={holding.symbol}>
                <TableCell>
                  <div className="font-medium">{holding.symbol}</div>
                  <div className="text-xs text-muted-foreground">{holding.name}</div>
                </TableCell>
                <TableCell className="text-right">{holding.quantity}</TableCell>
                <TableCell className="text-right">{formatCurrency(holding.avgPrice)}</TableCell>
                <TableCell className="text-right">
                    <div className={cn(
                        "font-medium",
                        holding.changePercent >= 0 ? "text-accent" : "text-destructive"
                    )}>
                        {formatCurrency(holding.currentPrice)}
                    </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
