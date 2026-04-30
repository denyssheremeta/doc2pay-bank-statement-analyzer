import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { TransactionFilter } from "@/types/statement";

type TransactionFiltersProps = {
  filter: TransactionFilter;
  onFilterChange: (value: TransactionFilter) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
};

export function TransactionFilters({
  filter,
  onFilterChange,
  searchQuery,
  onSearchChange,
}: TransactionFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Input
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by counterparty or description"
        value={searchQuery}
      />
      <Select
        onValueChange={(value: TransactionFilter) => onFilterChange(value)}
        value={filter}
      >
        <SelectTrigger className="w-full sm:w-40">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All</SelectItem>
          <SelectItem value="income">Income</SelectItem>
          <SelectItem value="expense">Expenses</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
