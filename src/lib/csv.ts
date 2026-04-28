import type { SkippedRow, Transaction } from "@/types/statement";

export type ParseStatementCsvResult = {
  transactions: Transaction[];
  skippedRows: SkippedRow[];
};

export async function parseStatementCsv(
  file: File,
): Promise<ParseStatementCsvResult> {
  void file;

  return {
    transactions: [],
    skippedRows: [],
  };
}
