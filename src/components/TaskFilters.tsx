import { Badge } from "@/components/ui/badge";
import type { FilterType } from "@/hooks/useTasks";

interface TaskFiltersProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  totalCount: number;
}

const filters: { value: FilterType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

export function TaskFilters({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  totalCount,
}: TaskFiltersProps) {
  const getCount = (f: FilterType) => {
    switch (f) {
      case "all":
        return totalCount;
      case "active":
        return activeCount;
      case "completed":
        return completedCount;
    }
  };

  return (
    <div className="flex gap-1 p-1 bg-muted/60 rounded-lg">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
            filter === f.value
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {f.label}
          <Badge
            variant={filter === f.value ? "default" : "secondary"}
            className={`h-5 min-w-5 flex items-center justify-center px-1.5 text-xs font-semibold ${
              filter === f.value
                ? "bg-primary text-primary-foreground"
                : "bg-muted-foreground/15 text-muted-foreground"
            }`}
          >
            {getCount(f.value)}
          </Badge>
        </button>
      ))}
    </div>
  );
}
