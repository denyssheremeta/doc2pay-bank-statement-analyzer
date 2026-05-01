"use client";

import { useMemo, useState } from "react";

import { FileUploader } from "@/components/file-uploader";
import { SkippedRowsAlert } from "@/components/skipped-rows-alert";
import { SummaryCards } from "@/components/summary-cards";
import { ThemeToggle } from "@/components/theme-toggle";
import { TopCounterparties } from "@/components/top-counterparties";
import { TransactionFilters } from "@/components/transaction-filters";
import { TransactionsTable } from "@/components/transactions-table";
import { parseStatementCsv } from "@/lib/csv";
import { calculateStatementSummary } from "@/lib/statement";
import type {
  SkippedRow,
  Transaction,
  TransactionFilter,
} from "@/types/statement";

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [skippedRows, setSkippedRows] = useState<SkippedRow[]>([]);
  const [filter, setFilter] = useState<TransactionFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const summary = useMemo(
    () => calculateStatementSummary(transactions),
    [transactions],
  );

  const displayedTransactions = useMemo(() => {
    const normalizedSearchQuery = searchQuery.trim().toLowerCase();

    return transactions.filter((transaction) => {
      const matchesFilter = filter === "all" || transaction.type === filter;
      const matchesSearch =
        normalizedSearchQuery.length === 0 ||
        transaction.counterparty.toLowerCase().includes(normalizedSearchQuery) ||
        transaction.description.toLowerCase().includes(normalizedSearchQuery);

      return matchesFilter && matchesSearch;
    });
  }, [filter, searchQuery, transactions]);

  async function handleFileSelected(file: File) {
    setIsLoading(true);
    setError(null);

    try {
      const result = await parseStatementCsv(file);
      setTransactions(result.transactions);
      setSkippedRows(result.skippedRows);
    } catch {
      setError("Could not parse the selected CSV file.");
      setTransactions([]);
      setSkippedRows([]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Bank Statement Analyzer
          </h1>
          <p className="text-sm text-muted-foreground">
            Upload a CSV bank statement, review transactions, and see a simple
            financial summary.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <FileUploader
        isLoading={isLoading}
        onFileSelected={handleFileSelected}
      />

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <SkippedRowsAlert skippedRows={skippedRows} />
      <SummaryCards summary={summary} />

      <section className="space-y-4">
        <TransactionFilters
          filter={filter}
          onFilterChange={setFilter}
          onSearchChange={setSearchQuery}
          searchQuery={searchQuery}
        />
        <TransactionsTable transactions={displayedTransactions} />
      </section>

      <TopCounterparties items={summary.topExpenseCounterparties} />
    </main>
  );
}
