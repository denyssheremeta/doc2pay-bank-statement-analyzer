import type { Transaction } from "@/types/statement";

type TransactionsTableProps = {
  transactions: Transaction[];
};

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  return <div>Transactions table: {transactions.length}</div>;
}
