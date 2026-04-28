export const statementCsvColumns = [
  "date",
  "counterparty",
  "description",
  "amount",
] as const;

export type StatementCsvColumn = (typeof statementCsvColumns)[number];
