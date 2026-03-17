import styles from './StatCard.module.css'

/**
 * Props:
 *   label  — e.g. "CPU"
 *   value  — e.g. "23%"
 *   sub    — e.g. "4 cores · i5-8250U"
 *   pct    — number 0-100 for bar fill
 *   color  — hex accent color
 *   delay  — animation delay in seconds
 *
 * To connect to Glances API, replace the dummy props in App.jsx:
 *   fetch('http://<proxmox-ip>:61208/api/3/cpu')
 *     .then(r => r.json())
 *     .then(d => setCpu(Math.round(d.total)))
 */
export default function StatCard({ label, value, sub, pct, color, delay = 0 }) {
  const barColor = pct >= 85 ? '#f43f5e' : pct >= 60 ? '#f59e0b' : color

  return (
    <div
      className={styles.card}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className={styles.glow} style={{ background: color }} />
      <div className={styles.icon} style={{ color }}>{label}</div>
      <div className={styles.value} style={{ color }}>{value}</div>
      <div className={styles.sub}>{sub}</div>
      <div className={styles.barBg}>
        <div
          className={styles.barFg}
          style={{ width: `${pct}%`, background: barColor }}
        />
      </div>
    </div>
  )
}
