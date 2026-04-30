import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Transaction } from "@/types/statement";

type TransactionsTableProps = {
  transactions: Transaction[];
};

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  if (transactions.length === 0) {
    return (
      <div className="rounded-lg border p-6 text-center text-sm text-muted-foreground">
        No transactions to display.
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Counterparty</TableHead>
            <TableHead>Description</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead>Type</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((transaction, index) => {
            const isIncome = transaction.type === "income";
            const amountClassName = isIncome
              ? "text-green-600"
              : "text-red-600";

            return (
              <TableRow
                key={`${transaction.date}-${transaction.counterparty}-${transaction.amount}-${index}`}
              >
                <TableCell>{formatDate(transaction.date)}</TableCell>
                <TableCell>{transaction.counterparty}</TableCell>
                <TableCell>{transaction.description}</TableCell>
                <TableCell
                  className={`text-right font-medium ${amountClassName}`}
                >
                  {formatCurrency(transaction.amount)}
                </TableCell>
                <TableCell>{isIncome ? "Income" : "Expense"}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
