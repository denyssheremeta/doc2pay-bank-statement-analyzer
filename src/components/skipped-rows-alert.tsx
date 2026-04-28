import type { SkippedRow } from "@/types/statement";

type SkippedRowsAlertProps = {
  skippedRows: SkippedRow[];
};

export function SkippedRowsAlert({ skippedRows }: SkippedRowsAlertProps) {
  return <div>Skipped rows: {skippedRows.length}</div>;
}
