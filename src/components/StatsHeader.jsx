import { motion } from "framer-motion";
import styles from "./StatsHeader.module.css";

export default function StatsHeader({ total, completed }) {
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <header className={styles.header}>
      <div>
        <p className={styles.eyebrow}>Focus for today</p>
        <h1 className={styles.title}>Drift</h1>
      </div>

      <div className={styles.ringGroup}>
        <div className={styles.ringWrap}>
          <svg width="64" height="64" viewBox="0 0 64 64" className={styles.ringSvg}>
            <circle cx="32" cy="32" r={radius} className={styles.ringTrack} />
            <motion.circle
              cx="32"
              cy="32"
              r={radius}
              className={styles.ringProgress}
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
          <span className={styles.ringLabel}>{pct}%</span>
        </div>
        <div className={styles.counts}>
          <span className={styles.countNum}>{total - completed}</span>
          <span className={styles.countLabel}>
            {total === 0 ? "no tasks yet" : "task" + (total - completed === 1 ? "" : "s") + " left"}
          </span>
        </div>
      </div>
    </header>
  );
}
