import type { StatementSummary, Transaction } from "@/types/statement";

export function calculateStatementSummary(
  transactions: Transaction[],
): StatementSummary {
  return {
    totalIncome: 0,
    totalExpense: 0,
    netResult: 0,
    transactionCount: transactions.length,
  };
}
