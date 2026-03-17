import ParticleCanvas from './components/ParticleCanvas'
import Hero from './components/Hero'
import StatCard from './components/StatCard'
import ServiceCard from './components/ServiceCard'
import ActivityLog from './components/ActivityLog'
import SectionHead from './components/SectionHead'

// ─────────────────────────────────────────────────────────────────────────────
// CONFIG — edit this section to customize your dashboard
// ─────────────────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    name: 'Pi-hole',
    desc: 'DNS-level ad & tracker blocking',
    url: 'http://pihole.local/admin',
    icon: '🛡️',
    status: 'online', // replace with Uptime Kuma API data
  },
  {
    name: 'n8n',
    desc: 'Workflow automation & integrations',
    url: 'https://n8n.ammarhs.my.id',
    icon: '⚡',
    status: 'online',
  },
  {
    name: 'Nextcloud',
    desc: 'Self-hosted cloud file storage',
    url: 'https://cloud.ammarhs.my.id',
    icon: '☁️',
    status: 'online',
  },
  {
    name: 'Proxmox',
    desc: 'Hypervisor & container manager',
    url: 'https://192.168.1.100:8006',
    icon: '🖥️',
    status: 'online',
  },
]

// Dummy stats — replace values with Glances API:
// fetch('http://<proxmox-ip>:61208/api/3/cpu')   → cpu.total
// fetch('http://<proxmox-ip>:61208/api/3/mem')   → mem.percent
// fetch('http://<proxmox-ip>:61208/api/3/fs')    → fs[0].percent
// fetch('http://<proxmox-ip>:61208/api/3/uptime')→ uptime
const STATS = [
  { label: 'CPU',  value: '23%',    sub: '4 cores · i5-8250U',  pct: 23,  color: '#4f7cff' },
  { label: 'RAM',  value: '4.1 GB', sub: 'of 16 GB · 26%',      pct: 26,  color: '#22d47a' },
  { label: 'DISK', value: '278 GB', sub: 'of 500 GB · 56%',     pct: 56,  color: '#f59e0b' },
  { label: 'UP',   value: '14d',    sub: 'since last reboot',   pct: 100, color: '#7c3aed' },
]

const LOGS = [
  { time: '08:32:01', source: '[pihole]',   message: '142 DNS queries blocked today',      type: 'ok'   },
  { time: '08:29:44', source: '[nextcloud]',message: 'user sync completed successfully',   type: 'ok'   },
  { time: '08:15:12', source: '[proxmox]',  message: 'LXC 102 memory usage at 78%',        type: 'warn' },
  { time: '08:01:55', source: '[n8n]',      message: 'workflow "backup" executed OK',       type: 'ok'   },
  { time: '07:50:33', source: '[system]',   message: 'scheduled disk cleanup done',         type: 'ok'   },
  { time: '07:30:00', source: '[system]',   message: 'health check passed · all nominal',  type: 'ok'   },
]

// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <ParticleCanvas />

      <div style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: 960,
        margin: '0 auto',
        padding: '2.5rem 1.5rem 5rem',
      }}>

        <Hero />

        {/* System Resources */}
        <section style={{ marginBottom: '3rem' }}>
          <SectionHead title="system resources" />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 10,
          }}>
            {STATS.map((s, i) => (
              <StatCard key={s.label} {...s} delay={i * 0.05 + 0.05} />
            ))}
          </div>
        </section>

        {/* Services */}
        <section style={{ marginBottom: '3rem' }}>
          <SectionHead title="services" />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 10,
          }}>
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.name} {...s} delay={i * 0.05 + 0.1} />
            ))}
          </div>
        </section>

        {/* Activity Log */}
        <section style={{ marginBottom: '3rem' }}>
          <SectionHead title="activity log" />
          <ActivityLog logs={LOGS} />
        </section>

        {/* Footer */}
        <footer style={{
          paddingTop: '1.25rem',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 11,
          fontFamily: 'var(--mono)',
          color: 'var(--text3)',
          flexWrap: 'wrap',
          gap: 8,
        }}>
          <span>ammarhs-srv · proxmox ve · jakarta, id</span>
          <span>{new Date().toLocaleTimeString()}</span>
        </footer>

      </div>
    </>
  )
}
