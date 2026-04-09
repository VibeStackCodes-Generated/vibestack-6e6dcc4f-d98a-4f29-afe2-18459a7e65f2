import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface TaskSummaryProps {
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export function TaskSummary({ activeCount, completedCount, onClearCompleted }: TaskSummaryProps) {
  return (
    <div className="flex items-center justify-between pt-4 border-t border-border/60">
      <p className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">{activeCount}</span>
        {" "}
        {activeCount === 1 ? "task" : "tasks"} remaining
      </p>
      {completedCount > 0 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearCompleted}
          className="text-xs text-muted-foreground hover:text-destructive gap-1.5 h-8"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Clear completed ({completedCount})
        </Button>
      )}
    </div>
  );
}
