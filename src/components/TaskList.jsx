import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, SearchX } from "lucide-react";
import TaskItem from "./TaskItem";
import styles from "./TaskList.module.css";

export default function TaskList({ tasks, categoryMap, hasAnyTasks, onToggle, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return (
      <motion.div
        className={styles.empty}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {hasAnyTasks ? (
          <>
            <SearchX size={22} className={styles.emptyIcon} />
            <p className={styles.emptyTitle}>No tasks match</p>
            <p className={styles.emptySub}>Try adjusting your search or filters.</p>
          </>
        ) : (
          <>
            <Sparkles size={22} className={styles.emptyIcon} />
            <p className={styles.emptyTitle}>Nothing here yet</p>
            <p className={styles.emptySub}>Add your first task above to get started.</p>
          </>
        )}
      </motion.div>
    );
  }

  return (
    <ul className={styles.list}>
      <AnimatePresence initial={false}>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            category={task.categoryId ? categoryMap[task.categoryId] : null}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}
