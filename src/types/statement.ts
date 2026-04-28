export type TransactionType = "income" | "expense";

export type TransactionFilter = "all" | TransactionType;

export type Transaction = {
  date: string;
  counterparty: string;
  description: string;
  amount: number;
  type: TransactionType;
};

export type SkippedRow = {
  rowNumber: number;
  reason: string;
};

export type StatementSummary = {
  totalIncome: number;
  totalExpense: number;
  netResult: number;
  transactionCount: number;
  topExpenseCounterparties: Array<{
    counterparty: string;
    totalExpense: number;
  }>;
};
