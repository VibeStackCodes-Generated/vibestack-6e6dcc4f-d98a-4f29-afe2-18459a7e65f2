import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface TaskInputProps {
  onAdd: (text: string) => void;
}

export function TaskInput({ onAdd }: TaskInputProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onAdd(value);
      setValue("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 h-11 text-base bg-muted/50 border-border/60 placeholder:text-muted-foreground/60 focus-visible:ring-primary/30"
        autoFocus
      />
      <Button
        type="submit"
        size="default"
        className="h-11 px-5 gap-1.5 font-medium"
        disabled={!value.trim()}
      >
        <Plus className="w-4 h-4" />
        Add
      </Button>
    </form>
  );
}
