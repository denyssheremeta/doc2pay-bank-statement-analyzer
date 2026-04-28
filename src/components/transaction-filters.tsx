import type { TransactionFilter } from "@/types/statement";

type TransactionFiltersProps = {
  filter: TransactionFilter;
  searchQuery: string;
};

export function TransactionFilters({
  filter,
  searchQuery,
}: TransactionFiltersProps) {
  return (
    <div>
      <span>{filter}</span>
      <span>{searchQuery}</span>
    </div>
  );
}
