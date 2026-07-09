import { useMemo, useState } from "react";
import AmbientBackground from "./components/AmbientBackground";
import StatsHeader from "./components/StatsHeader";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { DEFAULT_CATEGORIES, PRIORITIES, uid } from "./utils/constants";
import "./App.css";

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };

const DEFAULT_FILTERS = {
  search: "",
  status: "all",
  categoryId: "all",
  priority: "all",
  sort: "created",
};

export default function App() {
  const [tasks, setTasks] = useLocalStorage("drift.tasks", []);
  const [categories] = useLocalStorage("drift.categories", DEFAULT_CATEGORIES);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const categoryMap = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c])),
    [categories]
  );

  function addTask({ title, priority, categoryId, dueDate }) {
    const newTask = {
      id: uid(),
      title,
      priority,
      categoryId,
      dueDate,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function editTask(id, title) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));
  }

  const visibleTasks = useMemo(() => {
    let result = [...tasks];

    if (filters.status === "active") result = result.filter((t) => !t.completed);
    if (filters.status === "completed") result = result.filter((t) => t.completed);

    if (filters.categoryId !== "all") {
      result = result.filter((t) => t.categoryId === filters.categoryId);
    }

    if (filters.priority !== "all") {
      result = result.filter((t) => t.priority === filters.priority);
    }

    if (filters.search.trim()) {
      const q = filters.search.trim().toLowerCase();
      result = result.filter((t) => t.title.toLowerCase().includes(q));
    }

    if (filters.sort === "due") {
      result.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      });
    } else if (filters.sort === "priority") {
      result.sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);
    } else {
      result.sort((a, b) => b.createdAt - a.createdAt);
    }

    return result;
  }, [tasks, filters]);

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="page">
      <AmbientBackground />
      <main className="panel">
        <StatsHeader total={tasks.length} completed={completedCount} />
        <TaskForm categories={categories} onAdd={addTask} />
        <FilterBar categories={categories} filters={filters} onChange={setFilters} />
        <TaskList
          tasks={visibleTasks}
          categoryMap={categoryMap}
          hasAnyTasks={tasks.length > 0}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
      </main>
    </div>
  );
}
