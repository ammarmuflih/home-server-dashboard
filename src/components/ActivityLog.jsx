import styles from './ActivityLog.module.css'

/**
 * Props:
 *   logs — array of { time, source, message, type: 'ok'|'warn'|'err' }
 *
 * To connect to a real log source, fetch from your backend
 * and pass the parsed entries as the `logs` prop from App.jsx.
 */
export default function ActivityLog({ logs = [] }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.bar}>live feed · last {logs.length} entries</div>
      <div className={styles.list}>
        {logs.map((log, i) => (
          <div key={i} className={styles.row}>
            <span className={styles.time}>{log.time}</span>
            <span className={styles.source}>{log.source}</span>
            <span className={styles[`msg_${log.type}`]}>{log.message}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
