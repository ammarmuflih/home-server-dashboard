import styles from './ServiceCard.module.css'

/**
 * Props:
 *   name    — service name
 *   desc    — short description
 *   url     — link to open
 *   icon    — emoji icon
 *   status  — 'online' | 'offline' | 'unknown'
 *   delay   — animation delay in seconds
 *
 * To connect to Uptime Kuma API:
 *   fetch('http://<uptime-kuma-ip>:3001/api/status-page/dashboard')
 *     .then(r => r.json())
 *     .then(d => setServices(...))
 */
export default function ServiceCard({ name, desc, url, icon, status, delay = 0 }) {
  const isOnline = status === 'online'
  const isOffline = status === 'offline'

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className={styles.header}>
        <div className={styles.logo}>{icon}</div>
        <div className={`${styles.dot} ${isOnline ? styles.on : styles.off}`} />
      </div>

      <div>
        <div className={styles.name}>{name}</div>
        <div className={styles.desc}>{desc}</div>
      </div>

      <div className={styles.footer}>
        <span className={styles.url}>
          {url.replace(/https?:\/\//, '')}
        </span>
        <span className={`${styles.chip} ${isOnline ? styles.chipOn : styles.chipOff}`}>
          {status}
        </span>
      </div>
    </a>
  )
}
