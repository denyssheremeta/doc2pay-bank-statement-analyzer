import Papa from "papaparse";

import { statementCsvRowSchema } from "@/lib/schemas";
import type { SkippedRow, Transaction } from "@/types/statement";

export type ParseStatementCsvResult = {
  transactions: Transaction[];
  skippedRows: SkippedRow[];
};

type RawCsvRow = Record<string, string | undefined>;

export async function parseStatementCsv(
  file: File,
): Promise<ParseStatementCsvResult> {
  const parsedCsv = await parseCsvFile(file);
  const transactions: Transaction[] = [];
  const skippedRows: SkippedRow[] = parsedCsv.errors.map((error) => ({
    rowNumber: getCsvRowNumber(error.row),
    reason: error.message,
  }));

  parsedCsv.data.forEach((row, index) => {
    const rowNumber = index + 2;
    const result = statementCsvRowSchema.safeParse(row);

    if (!result.success) {
      skippedRows.push({
        rowNumber,
        reason: formatValidationError(result.error),
      });
      return;
    }

    const { date, counterparty, description, amount } = result.data;

    if (amount === 0) {
      skippedRows.push({
        rowNumber,
        reason: "Amount must not be zero",
      });
      return;
    }

    transactions.push({
      date,
      counterparty,
      description,
      amount,
      type: amount > 0 ? "income" : "expense",
    });
  });

  return {
    transactions,
    skippedRows,
  };
}

function parseCsvFile(file: File): Promise<Papa.ParseResult<RawCsvRow>> {
  return new Promise((resolve, reject) => {
    Papa.parse<RawCsvRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: resolve,
      error: reject,
    });
  });
}

function getCsvRowNumber(rowIndex: number | undefined): number {
  if (rowIndex === undefined) {
    return 0;
  }

  return rowIndex + 2;
}

function formatValidationError(error: { issues: Array<{ message: string }> }) {
  return error.issues.map((issue) => issue.message).join("; ");
}
