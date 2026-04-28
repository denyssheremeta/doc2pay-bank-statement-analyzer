import type { StatementSummary, Transaction } from "@/types/statement";

export function calculateStatementSummary(
  transactions: Transaction[],
): StatementSummary {
  const totalIncome = transactions.reduce((sum, transaction) => {
    if (transaction.amount > 0) {
      return sum + transaction.amount;
    }

    return sum;
  }, 0);

  const totalExpense = transactions.reduce((sum, transaction) => {
    if (transaction.amount < 0) {
      return sum + Math.abs(transaction.amount);
    }

    return sum;
  }, 0);

  const expensesByCounterparty = transactions.reduce<Map<string, number>>(
    (counterparties, transaction) => {
      if (transaction.amount >= 0) {
        return counterparties;
      }

      const currentTotal = counterparties.get(transaction.counterparty) ?? 0;
      counterparties.set(
        transaction.counterparty,
        currentTotal + Math.abs(transaction.amount),
      );

      return counterparties;
    },
    new Map<string, number>(),
  );

  const topExpenseCounterparties = Array.from(
    expensesByCounterparty,
    ([counterparty, counterpartyTotalExpense]) => ({
      counterparty,
      totalExpense: counterpartyTotalExpense,
    }),
  )
    .sort((first, second) => second.totalExpense - first.totalExpense)
    .slice(0, 5);

  return {
    totalIncome,
    totalExpense,
    netResult: totalIncome - totalExpense,
    transactionCount: transactions.length,
    topExpenseCounterparties,
  };
}
