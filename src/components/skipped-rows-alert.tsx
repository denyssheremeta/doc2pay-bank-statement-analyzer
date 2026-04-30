import type { SkippedRow } from "@/types/statement";

type SkippedRowsAlertProps = {
  skippedRows: SkippedRow[];
};

export function SkippedRowsAlert({ skippedRows }: SkippedRowsAlertProps) {
  if (skippedRows.length === 0) {
    return null;
  }

  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
      <p className="font-medium">Skipped {skippedRows.length} rows</p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {skippedRows.map((row) => (
          <li key={`${row.rowNumber}-${row.reason}`}>
            Row {row.rowNumber}: {row.reason}
          </li>
        ))}
      </ul>
    </div>
  );
}
