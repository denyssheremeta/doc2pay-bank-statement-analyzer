import { describe, expect, it } from "vitest";

import { calculateStatementSummary } from "../lib/statement";
import type { Transaction } from "../types/statement";

describe("calculateStatementSummary", () => {
  it("calculates income, expenses, net result, count, and top expense counterparties", () => {
    const transactions: Transaction[] = [
      {
        date: "2025-01-15",
        counterparty: 'ТОВ "Альфа"',
        description: "Оплата за послуги",
        amount: 15000,
        type: "income",
      },
      {
        date: "2025-01-16",
        counterparty: "ФОП Петренко",
        description: "Повернення депозиту",
        amount: -5000,
        type: "expense",
      },
      {
        date: "2025-01-18",
        counterparty: "Сільпо",
        description: "Канцтовари",
        amount: -1250.5,
        type: "expense",
      },
      {
        date: "2025-01-19",
        counterparty: "АТБ",
        description: "Офісні витрати",
        amount: -750,
        type: "expense",
      },
      {
        date: "2025-01-20",
        counterparty: 'ТОВ "Альфа"',
        description: "Додаткова оплата",
        amount: 3000,
        type: "income",
      },
      {
        date: "2025-01-21",
        counterparty: "Сільпо",
        description: "Кава для офісу",
        amount: -500,
        type: "expense",
      },
    ];

    const summary = calculateStatementSummary(transactions);

    expect(summary.totalIncome).toBe(18000);
    expect(summary.totalExpense).toBe(7500.5);
    expect(summary.netResult).toBe(10499.5);
    expect(summary.transactionCount).toBe(6);
    expect(summary.topExpenseCounterparties).toHaveLength(3);
    expect(summary.topExpenseCounterparties).toEqual([
      {
        counterparty: "ФОП Петренко",
        totalExpense: 5000,
      },
      {
        counterparty: "Сільпо",
        totalExpense: 1750.5,
      },
      {
        counterparty: "АТБ",
        totalExpense: 750,
      },
    ]);
  });
});
