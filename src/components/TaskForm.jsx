import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Flag, Tag, Calendar } from "lucide-react";
import styles from "./TaskForm.module.css";
import { PRIORITIES } from "../utils/constants";

export default function TaskForm({ categories, onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "");
  const [dueDate, setDueDate] = useState("");
  const [expanded, setExpanded] = useState(false);
  const inputRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd({
      title: trimmed,
      priority,
      categoryId: categoryId || null,
      dueDate: dueDate || null,
    });
    setTitle("");
    setDueDate("");
    setExpanded(false);
    inputRef.current?.focus();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.mainRow}>
        <input
          ref={inputRef}
          className={styles.input}
          type="text"
          placeholder="What needs to get done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setExpanded(true)}
          aria-label="New task title"
        />
        <button
          type="submit"
          className={styles.addBtn}
          disabled={!title.trim()}
          aria-label="Add task"
        >
          <Plus size={18} strokeWidth={2.5} />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="options"
            className={styles.options}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.optionsInner}>
              <label className={styles.optionGroup}>
                <Flag size={14} className={styles.optionIcon} />
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className={styles.select}
                >
                  {PRIORITIES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.optionGroup}>
                <Tag size={14} className={styles.optionIcon} />
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className={styles.select}
                >
                  <option value="">No category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.optionGroup}>
                <Calendar size={14} className={styles.optionIcon} />
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className={styles.select}
                />
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
