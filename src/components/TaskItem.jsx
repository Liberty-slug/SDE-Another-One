import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Check, Trash2, Pencil } from "lucide-react";
import styles from "./TaskItem.module.css";
import { PRIORITIES, formatDueDate, isOverdue } from "../utils/constants";

export default function TaskItem({ task, category, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const inputRef = useRef(null);
  const priorityMeta = PRIORITIES.find((p) => p.id === task.priority);
  const dueLabel = formatDueDate(task.dueDate);
  const overdue = !task.completed && isOverdue(task.dueDate);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  function commitEdit() {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== task.title) {
      onEdit(task.id, trimmed);
    } else {
      setDraft(task.title);
    }
    setEditing(false);
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 24, transition: { duration: 0.2 } }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`${styles.item} ${task.completed ? styles.completed : ""}`}
    >
      <button
        className={styles.checkbox}
        onClick={() => onToggle(task.id)}
        aria-pressed={task.completed}
        aria-label={task.completed ? "Mark as active" : "Mark as complete"}
      >
        <motion.span
          className={styles.checkMark}
          initial={false}
          animate={{ scale: task.completed ? 1 : 0, opacity: task.completed ? 1 : 0 }}
          transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <Check size={13} strokeWidth={3} />
        </motion.span>
      </button>

      <div className={styles.body}>
        {editing ? (
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={(e) => {
              if (e.key === "Enter") commitEdit();
              if (e.key === "Escape") {
                setDraft(task.title);
                setEditing(false);
              }
            }}
            className={styles.editInput}
          />
        ) : (
          <p className={styles.title} onDoubleClick={() => setEditing(true)}>
            {task.title}
          </p>
        )}

        <div className={styles.meta}>
          {priorityMeta && (
            <span className={styles.metaChip}>
              <span className={styles.priorityDot} style={{ background: priorityMeta.color }} />
              {priorityMeta.label}
            </span>
          )}
          {category && (
            <span className={styles.metaChip} style={{ color: category.color }}>
              {category.label}
            </span>
          )}
          {dueLabel && (
            <span className={`${styles.metaChip} ${overdue ? styles.overdue : ""}`}>
              {dueLabel}
            </span>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <button
          className={styles.actionBtn}
          onClick={() => setEditing(true)}
          aria-label="Edit task"
        >
          <Pencil size={14} />
        </button>
        <button
          className={`${styles.actionBtn} ${styles.deleteBtn}`}
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </motion.li>
  );
}
