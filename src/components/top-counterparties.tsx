import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";
import type { StatementSummary } from "@/types/statement";

type TopCounterpartiesProps = {
  items: StatementSummary["topExpenseCounterparties"];
};

export function TopCounterparties({ items }: TopCounterpartiesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top 5 expense counterparties</CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">No expenses yet.</p>
        ) : (
          <ul className="space-y-3">
            {items.map((item) => (
              <li
                className="flex items-center justify-between gap-4 text-sm"
                key={item.counterparty}
              >
                <span>{item.counterparty}</span>
                <span className="font-medium">
                  {formatCurrency(item.totalExpense)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
