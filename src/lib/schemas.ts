import { z } from "zod";

export const statementCsvColumns = [
  "date",
  "counterparty",
  "description",
  "amount",
] as const;

export type StatementCsvColumn = (typeof statementCsvColumns)[number];

const requiredTextSchema = z.string().trim().min(1);

const amountSchema = z
  .string()
  .trim()
  .min(1, "Amount is required")
  .transform((value) => Number(value))
  .refine((value) => Number.isFinite(value), "Amount must be a valid number");

export const statementCsvRowSchema = z.object({
  date: requiredTextSchema,
  counterparty: requiredTextSchema,
  description: requiredTextSchema,
  amount: amountSchema,
});

export type StatementCsvRow = z.infer<typeof statementCsvRowSchema>;
