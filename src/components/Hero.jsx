import { useEffect, useState } from 'react'
import styles from './Hero.module.css'

export default function Hero() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString())
    tick()
    const id = setInterval(tick, 30000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className={styles.hero}>
      <div>
        <div className={styles.eyebrow}>home lab · jakarta, id</div>
        <h1 className={styles.title}>
          ammarhs<br />
          <span className={styles.titleAccent}>server dashboard</span>
        </h1>
        <p className={styles.desc}>
          Server rumahan yang berjalan di atas Proxmox VE menggunakan laptop bekas.
          Melayani beberapa layanan self-hosted — ad blocking, workflow automation,
          hingga cloud storage pribadi. Dapat diakses dari mana saja via Cloudflare
          Tunnel dan Tailscale.
        </p>
        <div className={styles.tags}>
          {['proxmox ve', 'lxc containers', 'cloudflare tunnel', 'tailscale', 'self-hosted'].map(t => (
            <span key={t} className={styles.tag}>{t}</span>
          ))}
        </div>
      </div>

      <div className={styles.badge}>
        <div className={styles.statusPill}>
          <div className={styles.pulseDot} />
          all systems online
        </div>
        <div className={styles.refreshed}>refreshed {time}</div>
      </div>
    </div>
  )
}
