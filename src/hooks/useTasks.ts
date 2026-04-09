import { useState, useCallback, useMemo } from "react";

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export type FilterType = "all" | "active" | "completed";

const STORAGE_KEY = "taskflow-tasks";

function loadTasks(): Task[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : getDefaultTasks();
  } catch {
    return getDefaultTasks();
  }
}

function saveTasks(tasks: Task[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getDefaultTasks(): Task[] {
  return [
    { id: "1", text: "Review project proposal for Q3 launch", completed: false, createdAt: Date.now() - 86400000 },
    { id: "2", text: "Schedule team standup for Monday", completed: true, createdAt: Date.now() - 172800000 },
    { id: "3", text: "Update design system documentation", completed: false, createdAt: Date.now() - 43200000 },
    { id: "4", text: "Send invoice to Acme Corp", completed: true, createdAt: Date.now() - 259200000 },
    { id: "5", text: "Prepare slides for client presentation", completed: false, createdAt: Date.now() - 3600000 },
  ];
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [filter, setFilter] = useState<FilterType>("all");

  const updateTasks = useCallback((updater: (prev: Task[]) => Task[]) => {
    setTasks((prev) => {
      const next = updater(prev);
      saveTasks(next);
      return next;
    });
  }, []);

  const addTask = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    updateTasks((prev) => [
      { id: crypto.randomUUID(), text: trimmed, completed: false, createdAt: Date.now() },
      ...prev,
    ]);
  }, [updateTasks]);

  const toggleTask = useCallback((id: string) => {
    updateTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, [updateTasks]);

  const deleteTask = useCallback((id: string) => {
    updateTasks((prev) => prev.filter((t) => t.id !== id));
  }, [updateTasks]);

  const clearCompleted = useCallback(() => {
    updateTasks((prev) => prev.filter((t) => !t.completed));
  }, [updateTasks]);

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "active":
        return tasks.filter((t) => !t.completed);
      case "completed":
        return tasks.filter((t) => t.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const activeCount = useMemo(() => tasks.filter((t) => !t.completed).length, [tasks]);
  const completedCount = useMemo(() => tasks.filter((t) => t.completed).length, [tasks]);

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    filter,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    activeCount,
    completedCount,
    totalCount: tasks.length,
  };
}
