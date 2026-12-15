import { useEffect, useState } from 'react'

/* ---------- routing: tiny hash router (no dependency) ---------- */
const read = () => (location.hash.replace(/^#/, '') || '/').split('?')[0]
export function useRoute() {
  const [path, setPath] = useState(read)
  useEffect(() => {
    const on = () => { setPath(read()); window.scrollTo(0, 0) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  return path
}
export const navigate = (to) => { location.hash = to }
export const Link = ({ to, children, ...p }) => <a href={'#' + to} {...p}>{children}</a>

/* ---------- session (demo only: lives in localStorage) ---------- */
const UKEY = 'benzi-user'
export const DEMO = {
  patient: { role: 'patient', name: 'Fiza', full: 'Fiza Ahmad', email: 'fiza@gmail.com' },
  therapist: { role: 'therapist', name: 'Fiza', full: 'Fiza Ahmad', email: 'fiza@gmail.com' },
  admin: { role: 'admin', name: 'Admin', full: 'Benzi Admin', email: 'admin@gmail.com' },
}
export const getUser = () => { try { return JSON.parse(localStorage.getItem(UKEY)) } catch { return null } }
export const signIn = (u) => { localStorage.setItem(UKEY, JSON.stringify(u)); navigate('/' + u.role) }
export const signOut = () => { localStorage.removeItem(UKEY); localStorage.removeItem('benzi-onboarding:v1'); navigate('/') }

/* ---------- icons ---------- */
const sv = (d, o = {}) => (p) => (
  <svg width={p.s || 20} height={p.s || 20} viewBox="0 0 24 24" fill={o.fill || 'none'} stroke={o.fill ? 'none' : 'currentColor'} strokeWidth={o.w || 1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)
export const I = {
  check: sv(<path d="M20 6 9 17l-5-5" />, { w: 2.5 }),
  arrow: sv(<path d="M5 12h14M13 6l6 6-6 6" />, { w: 2 }),
  lock: sv(<><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>),
  info: sv(<><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>),
  phone: sv(<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />),
  mail: sv(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>),
  pin: sv(<path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />, { fill: 'currentColor' }),
  send: sv(<path d="M12 19V5M5 12l7-7 7 7" />, { w: 2 }),
  eye: sv(<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>),
  search: sv(<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>),
  plus: sv(<path d="M12 5v14M5 12h14" />, { w: 2 }),
  bell: sv(<path d="M12 22a2.5 2.5 0 0 0 2.4-2h-4.8a2.5 2.5 0 0 0 2.4 2Zm7-6V11a7 7 0 0 0-5.5-6.8V3.5a1.5 1.5 0 0 0-3 0v.7A7 7 0 0 0 5 11v5l-2 2v1h18v-1l-2-2Z" />, { fill: 'currentColor' }),
  menu: sv(<path d="M4 7h16M4 12h16M4 17h16" />, { w: 2 }),
  close: sv(<path d="M6 6l12 12M18 6 6 18" />, { w: 2 }),
  chev: sv(<path d="m6 9 6 6 6-6" />, { w: 2 }),
  star: sv(<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />, { fill: 'currentColor' }),
  video: sv(<><rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3" /></>),
  download: sv(<path d="M12 4v11M7 10l5 5 5-5M5 20h14" />),
  edit: sv(<path d="M4 20h4L19 9l-4-4L4 16v4Z" />),
  trash: sv(<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />),
  home: sv(<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z" />),
  chat: sv(<><rect x="3" y="4" width="18" height="14" rx="3" /><path d="M7 9h10M7 13h6" /></>),
  goal: sv(<><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="m12 12 7-7M16 5h3v3" /></>),
  progress: sv(<><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 0 18c-3-3-3-15 0-18Z" fill="currentColor" /></>),
  cal: sv(<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" /></>),
  help: sv(<><circle cx="12" cy="9" r="5" /><path d="M5 21a7 7 0 0 1 14 0" /></>),
  report: sv(<path d="M4 21v-8h4v8M10 21V8h4v13M16 21V3h4v18M3 21h18" />),
  user: sv(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0Z" fill="currentColor" /></>),
  users: sv(<><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6" /></>),
  service: sv(<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V4h8v3M3 12h18" /></>),
  card: sv(<><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>),
  crown: sv(<path d="m3 8 4 4 5-7 5 7 4-4-2 11H5Z" />),
  benzi: sv(<><circle cx="12" cy="12" r="9" /><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" /></>),
  key: sv(<><circle cx="8" cy="15" r="4" /><path d="m11 12 9-9M17 6l3 3" /></>),
  support: sv(<><path d="M4 13a8 8 0 0 1 16 0v4a2 2 0 0 1-2 2h-2v-6h4M4 13v4a2 2 0 0 0 2 2h2v-6H4" /></>),
  out: sv(<path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5M15 8l4 4-4 4M19 12H9" />),
  google: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3Z" fill="#4285F4" /><path d="M12 22c2.7 0 5-.9 6.6-2.5l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z" fill="#34A853" /><path d="M6.4 13.9a6 6 0 0 1 0-3.8V7.5H3.1a10 10 0 0 0 0 9l3.3-2.6Z" fill="#FBBC05" /><path d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.8 9.4 6 12 6Z" fill="#EA4335" /></svg>
  ),
}

/* ---------- photo: real image from /img if present, branded stand-in otherwise ---------- */
export function Photo({ src, alt = '', label, className = '', round }) {
  const [ok, setOk] = useState(true)
  return (
    <div className={`photo ${round ? 'round' : ''} ${className}`} role={alt ? 'img' : undefined} aria-label={alt || undefined}>
      {ok && src ? <img src={`${import.meta.env.BASE_URL}img/${src}`} alt="" loading="lazy" onError={() => setOk(false)} /> : <span>{label || (alt || 'B').split(' ').filter(w => !/^Dr\.?$/.test(w)).map(w => w[0]).join('').slice(0, 2)}</span>}
    </div>
  )
}

/* ---------- small building blocks ---------- */
export const Badge = ({ tone, children }) => <span className={`badge ${tone || String(children).toLowerCase().replace(/\s+/g, '-')}`}>{children}</span>
export const Card = ({ title, action, className = '', children }) => (
  <section className={`dcard ${className}`}>
    {(title || action) && <header>{title && <h3>{title}</h3>}{action}</header>}
    {children}
  </section>
)
export function Tabs({ items, value, onChange, small }) {
  return (
    <div className={`tabs ${small ? 'sm' : ''}`} role="tablist">
      {items.map(t => <button key={t} type="button" role="tab" aria-selected={value === t} onClick={() => onChange(t)}>{t}</button>)}
    </div>
  )
}
export function Field({ label, type = 'text', ph, value, onChange, area, req, children, hint }) {
  const id = 'f-' + label.replace(/\W+/g, '-').toLowerCase()
  const [show, setShow] = useState(false)
  const t = type === 'password' && show ? 'text' : type
  return (
    <div className="field">
      <label htmlFor={id}>{label}{req && '*'}</label>
      {children || (area
        ? <textarea id={id} placeholder={ph} value={value} onChange={e => onChange?.(e.target.value)} />
        : type === 'password'
          ? <div className="pw"><input id={id} type={t} placeholder={ph} value={value} onChange={e => onChange?.(e.target.value)} /><button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}><I.eye /></button></div>
          : <input id={id} type={type} placeholder={ph} value={value} onChange={e => onChange?.(e.target.value)} />)}
      {hint && <div className="hint">{hint}</div>}
    </div>
  )
}

/* sortable-free, searchable table that turns into stacked cards on phones */
export function Table({ cols, rows, search = true, title, count, action }) {
  const [q, setQ] = useState('')
  const shown = rows.filter(r => !q || r.some(c => typeof c === 'string' && c.toLowerCase().includes(q.toLowerCase())))
  return (
    <section className="dcard tbl">
      <header>
        <h3>{title}{count != null && <span className="count">{count}</span>}</h3>
        <div className="tbl-tools">
          {search && <label className="search"><I.search s={18} /><span className="sr-only">Search</span><input placeholder="Keyword Search..." value={q} onChange={e => setQ(e.target.value)} /></label>}
          {action}
        </div>
      </header>
      <div className="tbl-scroll">
        <table>
          <thead><tr>{cols.map(c => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>
            {shown.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} data-label={cols[j]}>{c}</td>)}</tr>)}
            {!shown.length && <tr><td colSpan={cols.length} className="empty-row">No results for “{q}”.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  )
}
export const Pager = () => (
  <nav className="pager" aria-label="Pagination">{['«', '‹', '1', '2', '3', '›', '»'].map((p, i) => <button key={i} type="button" aria-current={p === '1' ? 'page' : undefined}>{p}</button>)}</nav>
)
export const RowActions = ({ items = ['Edit', 'Delete'] }) => (
  <span className="row-actions">{items.map(a => <button key={a} type="button" className={a === 'Delete' ? 'danger' : ''}>{a}</button>)}</span>
)

/* ---------- charts: plain SVG, scale to their box ---------- */
export function Bars({ data, max, h = 200, labels, color = 'var(--teal)', money, hi, stack, tag }) {
  const m = max || Math.max(...data.map(d => (Array.isArray(d) ? (stack ? d.reduce((a, b) => a + b, 0) : Math.max(...d)) : d)))
  return (
    <div className="bars" style={{ height: h }} role="img" aria-label={`Bar chart: ${labels.map((l, i) => `${l} ${data[i]}`).join(', ')}`}>
      {data.map((d, i) => (
        <div className={`bar-col ${i === hi ? 'hi' : ''}`} key={i}>
          <div className={`bar-stack ${stack ? 'stacked' : ''}`}>{tag && tag[0] === i && <em className="bar-tag">{tag[1]}</em>}
            {(Array.isArray(d) ? d : [d]).map((v, k) => <i key={k} style={{ height: `${(v / m) * 100}%`, background: Array.isArray(color) ? color[k] : color }} title={money ? '$' + v : v} />)}
          </div>
          <span>{labels[i]}</span>
        </div>
      ))}
    </div>
  )
}
// Catmull-Rom to cubic bezier: smooth curves like the Figma charts
const smooth = p => p.map(([x, y], i) => { if (!i) return `M${x},${y}`; const [a, b] = p[i - 2] || p[i - 1], [c, d] = p[i - 1], [g, h] = p[i + 1] || [x, y]; return `C${c + (x - a) / 6},${d + (y - b) / 6} ${x - (g - c) / 6},${y - (h - d) / 6} ${x},${y}` }).join(' ')
export function Gauge({ value, max = 25, children }) {
  const pct = Math.min(1, value / max), r = 80, c = Math.PI * r
  return (
    <div className="gauge" role="img" aria-label={`Score ${value}`}>
      <svg viewBox="0 0 200 115"><path d="M20 100a80 80 0 0 1 160 0" fill="none" stroke="#e3e8e5" strokeWidth="16" strokeLinecap="round" /><path d="M20 100a80 80 0 0 1 160 0" fill="none" stroke="var(--teal)" strokeWidth="16" strokeLinecap="round" strokeDasharray={`${pct * c} ${c}`} /><circle cx={100 - 80 * Math.cos(Math.PI * pct)} cy={100 - 80 * Math.sin(Math.PI * pct)} r="9" fill="#fff" stroke="var(--teal)" strokeWidth="4" /></svg>
      <b>{children}</b>
    </div>
  )
}
const face = mouth => p => <svg width={p.s || 40} height={p.s || 40} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="20" cy="20" r="17" /><circle cx="14" cy="16" r="1.6" fill="currentColor" /><circle cx="26" cy="16" r="1.6" fill="currentColor" />{mouth}</svg>
export const FACES = { Happy: face(<path d="M12 23c2 5 14 5 16 0" />), Good: face(<path d="M13 24c2 3 12 3 14 0" />), Normal: face(<path d="M13 25h14" />), Bad: face(<path d="M13 27c2-3 12-3 14 0" />), Awful: face(<><path d="M13 28c2-4 12-4 14 0" /><path d="m11 12 5 2M29 12l-5 2" /></>) }
export function Line({ series, labels, h = 220, colors = ['var(--teal)', '#e8a33d', '#d9534f'] }) {
  const W = 600, H = 200, all = series.flat(), max = Math.max(...all) * 1.1
  const pt = (v, i, n) => `${(i / (n - 1)) * W},${H - (v / max) * H}`
  return (
    <div className="line" style={{ height: h }}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Trend chart">
        {[0.25, 0.5, 0.75].map(g => <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="#e7e2da" strokeDasharray="4 6" />)}
        {series.map((s, k) => <path key={k} d={smooth(s.map((v, i) => pt(v, i, s.length).split(',').map(Number)))} fill="none" stroke={colors[k]} strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeDasharray={k ? '7 7' : undefined} />)}
      </svg>
      <div className="axis">{labels.map(l => <span key={l}>{l}</span>)}</div>
    </div>
  )
}
export function Ring({ value, size = 120, label, color = 'var(--teal)', track = '#e3e8e5', children }) {
  const r = 42, c = 2 * Math.PI * r
  return (
    <div className="ring" style={{ width: size, height: size }} role="img" aria-label={`${label || ''} ${value}%`}>
      <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r={r} fill="none" stroke={track} strokeWidth="10" /><circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="10" strokeDasharray={`${(value / 100) * c} ${c}`} strokeLinecap="round" transform="rotate(-90 50 50)" /></svg>
      <b>{children ?? `${value}%`}</b>
    </div>
  )
}
export function Donut({ parts }) {
  let acc = 0
  const stops = parts.map(([, v, c]) => { const s = `${c} ${acc}% ${acc + v}%`; acc += v; return s }).join(',')
  return (
    <div className="donut-wrap">
      <div className="donut" style={{ background: `conic-gradient(${stops})` }} role="img" aria-label={parts.map(([l, v]) => `${l} ${v}%`).join(', ')} />
      <ul className="legend">{parts.map(([l, v, c]) => <li key={l}><i style={{ background: c }} />{l} ({v}%)</li>)}</ul>
    </div>
  )
}

/* month calendar used by dashboards */
export function MiniCal({ marked = [], today = 12 }) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const [m, setM] = useState(0)
  const names = ['January 2026', 'February 2026', 'March 2026']
  return (
    <div className="cal">
      <div className="cal-head"><button type="button" onClick={() => setM(Math.max(0, m - 1))}>Previous</button><b>{names[m]}</b><button type="button" onClick={() => setM(Math.min(2, m + 1))}>Next</button></div>
      <div className="cal-grid">
        {days.map(d => <span key={d} className="dow">{d}</span>)}
        {Array.from({ length: 3 }, (_, i) => <span key={'p' + i} />)}
        {Array.from({ length: 31 }, (_, i) => <span key={i} className={`${i + 1 === today && m === 0 ? 'today' : ''} ${marked.includes(i + 1) ? 'mark' : ''}`}>{String(i + 1).padStart(2, '0')}</span>)}
      </div>
    </div>
  )
}
