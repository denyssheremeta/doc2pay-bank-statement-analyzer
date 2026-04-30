import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";
import type { StatementSummary } from "@/types/statement";

type SummaryCardsProps = {
  summary: StatementSummary;
};

export function SummaryCards({ summary }: SummaryCardsProps) {
  const netResultClassName =
    summary.netResult >= 0 ? "text-green-600" : "text-red-600";

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <SummaryCard label="Total income" value={formatCurrency(summary.totalIncome)} />
      <SummaryCard
        label="Total expense"
        value={formatCurrency(summary.totalExpense)}
      />
      <SummaryCard
        label="Net result"
        value={formatCurrency(summary.netResult)}
        valueClassName={netResultClassName}
      />
      <SummaryCard label="Transactions" value={String(summary.transactionCount)} />
    </div>
  );
}

type SummaryCardProps = {
  label: string;
  value: string;
  valueClassName?: string;
};

function SummaryCard({ label, value, valueClassName }: SummaryCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className={`text-2xl font-semibold ${valueClassName ?? ""}`}>
          {value}
        </p>
      </CardContent>
    </Card>
  );
}
