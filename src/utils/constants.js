export const PRIORITIES = [
  { id: "high", label: "High", color: "var(--priority-high)" },
  { id: "medium", label: "Medium", color: "var(--priority-medium)" },
  { id: "low", label: "Low", color: "var(--priority-low)" },
];

export const CATEGORY_COLORS = [
  "#7c6fff", // violet
  "#2dd4bf", // teal
  "#ff8a65", // coral
  "#ffd166", // amber
  "#60a5fa", // sky
  "#f472b6", // pink
];

export const DEFAULT_CATEGORIES = [
  { id: "work", label: "Work", color: "#7c6fff" },
  { id: "personal", label: "Personal", color: "#2dd4bf" },
  { id: "learning", label: "Learning", color: "#ffd166" },
];

export function pickCategoryColor(index) {
  return CATEGORY_COLORS[index % CATEGORY_COLORS.length];
}

export function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

// Formats a yyyy-mm-dd date string relative to today: "Today", "Tomorrow",
// "In 3 days", "3 days overdue", or a short date.
export function formatDueDate(dateStr) {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dateStr + "T00:00:00");
  const diffDays = Math.round((due - today) / 86400000);

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Tomorrow";
  if (diffDays === -1) return "Yesterday";
  if (diffDays > 1 && diffDays <= 6) return `In ${diffDays} days`;
  if (diffDays < -1 && diffDays >= -6) return `${Math.abs(diffDays)} days overdue`;

  return due.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function isOverdue(dateStr) {
  if (!dateStr) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dateStr + "T00:00:00");
  return due < today;
}
