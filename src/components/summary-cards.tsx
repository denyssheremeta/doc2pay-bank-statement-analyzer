import type { StatementSummary } from "@/types/statement";

type SummaryCardsProps = {
  summary: StatementSummary;
};

export function SummaryCards({ summary }: SummaryCardsProps) {
  return <div>Transactions: {summary.transactionCount}</div>;
}
