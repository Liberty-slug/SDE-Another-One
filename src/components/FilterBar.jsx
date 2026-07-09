import { Search } from "lucide-react";
import styles from "./FilterBar.module.css";
import { PRIORITIES } from "../utils/constants";

const STATUS_OPTIONS = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "completed", label: "Completed" },
];

export default function FilterBar({
  categories,
  filters,
  onChange,
}) {
  function set(field, value) {
    onChange({ ...filters, [field]: value });
  }

  return (
    <div className={styles.bar}>
      <div className={styles.searchWrap}>
        <Search size={15} className={styles.searchIcon} />
        <input
          type="text"
          value={filters.search}
          onChange={(e) => set("search", e.target.value)}
          placeholder="Search tasks..."
          className={styles.searchInput}
          aria-label="Search tasks"
        />
      </div>

      <div className={styles.pillRow} role="tablist" aria-label="Filter by status">
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            role="tab"
            aria-selected={filters.status === opt.id}
            className={`${styles.pill} ${filters.status === opt.id ? styles.pillActive : ""}`}
            onClick={() => set("status", opt.id)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className={styles.selectRow}>
        <select
          value={filters.categoryId}
          onChange={(e) => set("categoryId", e.target.value)}
          className={styles.select}
          aria-label="Filter by category"
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>

        <select
          value={filters.priority}
          onChange={(e) => set("priority", e.target.value)}
          className={styles.select}
          aria-label="Filter by priority"
        >
          <option value="all">All priorities</option>
          {PRIORITIES.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>

        <select
          value={filters.sort}
          onChange={(e) => set("sort", e.target.value)}
          className={styles.select}
          aria-label="Sort tasks"
        >
          <option value="created">Newest first</option>
          <option value="due">Due date</option>
          <option value="priority">Priority</option>
        </select>
      </div>
    </div>
  );
}
