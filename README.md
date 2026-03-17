# ammarhs — server dashboard

React dashboard untuk home server Proxmox. Didesain untuk diintegrasikan dengan Glances (system stats) dan Uptime Kuma (service monitoring).

## Quick Start

```bash
npm install
npm start        # dev server di localhost:3000
npm run build    # production build → /build
```

## Deploy ke Nginx (LXC)

```bash
npm run build
scp -r build/* root@<lxc-ip>:/var/www/html/
```

## Integrasi API

### 1. Glances (System Stats)

Install Glances di Proxmox host:

```bash
pip3 install glances
glances -w --port 61208
```

Atau sebagai service:
```bash
# /etc/systemd/system/glances.service
[Unit]
Description=Glances
[Service]
ExecStart=/usr/bin/python3 -m glances -w --port 61208
Restart=always
[Install]
WantedBy=multi-user.target
```

Lalu di `App.jsx`, ganti STATS dummy dengan:

```js
import { useState, useEffect } from 'react'

const GLANCES = 'http://<proxmox-ip>:61208/api/3'

function useGlances() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    async function fetchAll() {
      const [cpu, mem, fs, uptime] = await Promise.all([
        fetch(`${GLANCES}/cpu`).then(r => r.json()),
        fetch(`${GLANCES}/mem`).then(r => r.json()),
        fetch(`${GLANCES}/fs`).then(r => r.json()),
        fetch(`${GLANCES}/uptime`).then(r => r.json()),
      ])
      setStats({
        cpu:   Math.round(cpu.total),
        ram:   Math.round(mem.percent),
        ramGb: (mem.used / 1e9).toFixed(1),
        ramTotal: Math.round(mem.total / 1e9),
        disk:  Math.round(fs[0]?.percent ?? 0),
        diskGb: Math.round(fs[0]?.used / 1e9),
        diskTotal: Math.round(fs[0]?.size / 1e9),
        uptime,
      })
    }
    fetchAll()
    const id = setInterval(fetchAll, 30000)
    return () => clearInterval(id)
  }, [])

  return stats
}
```

### 2. Uptime Kuma (Service Status)

Setelah Uptime Kuma berjalan di LXC, aktifkan Status Page dan gunakan API-nya:

```js
const KUMA = 'http://<uptime-kuma-ip>:3001'

useEffect(() => {
  fetch(`${KUMA}/api/status-page/dashboard`)
    .then(r => r.json())
    .then(data => {
      // map heartbeat data ke format SERVICES
    })
}, [])
```

## Struktur Komponen

```
src/
├── App.jsx              ← data config & layout utama
├── index.css            ← CSS variables global
└── components/
    ├── ParticleCanvas   ← animated background
    ├── Hero             ← header + intro
    ├── StatCard         ← CPU/RAM/Disk/Uptime card
    ├── ServiceCard      ← kartu per service
    ├── ActivityLog      ← log feed
    └── SectionHead      ← section title reusable
```
