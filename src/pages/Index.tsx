import { Card, CardContent } from "@/components/ui/card";
import { TaskInput } from "@/components/TaskInput";
import { TaskItem } from "@/components/TaskItem";
import { TaskFilters } from "@/components/TaskFilters";
import { TaskSummary } from "@/components/TaskSummary";
import { useTasks } from "@/hooks/useTasks";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ListTodo } from "lucide-react";

export default function Index() {
  const {
    tasks,
    filter,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    activeCount,
    completedCount,
    totalCount,
  } = useTasks();

  return (
    <div className="min-h-screen bg-background">
      {/* Subtle gradient header */}
      <div className="bg-gradient-to-br from-primary/8 via-primary/4 to-transparent">
        <div className="max-w-xl mx-auto px-4 pt-12 pb-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10">
              <ListTodo className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              TaskFlow
            </h1>
          </div>
          <p className="text-muted-foreground text-sm ml-[52px]">
            Stay organized, one task at a time.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-xl mx-auto px-4 -mt-1 pb-16">
        <Card className="shadow-lg shadow-primary/5 border-border/50">
          <CardContent className="p-6 space-y-5">
            {/* Add task input */}
            <TaskInput onAdd={addTask} />

            {/* Filter tabs */}
            <TaskFilters
              filter={filter}
              onFilterChange={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
              totalCount={totalCount}
            />

            {/* Task list */}
            <div className="min-h-[200px]">
              <AnimatePresence mode="popLayout">
                {tasks.length > 0 ? (
                  tasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onToggle={toggleTask}
                      onDelete={deleteTask}
                    />
                  ))
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary/8 mb-4">
                      <CheckCircle2 className="w-7 h-7 text-primary/60" />
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {filter === "active"
                        ? "All tasks completed!"
                        : filter === "completed"
                        ? "No completed tasks yet"
                        : "No tasks yet — add one above"}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Summary footer */}
            <TaskSummary
              activeCount={activeCount}
              completedCount={completedCount}
              onClearCompleted={clearCompleted}
            />
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground/50 mt-6">
          Tasks are saved locally in your browser.
        </p>
      </div>
    </div>
  );
}
