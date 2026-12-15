import { useState } from 'react'
import { I, Card, Badge, Tabs, Ring, Bars, Line, Donut, Table, Pager, Field, RowActions, Photo } from '../ui.jsx'

const DOCS = [['#001', 'Dr. Rahima', 'Psychologist', '32', 'Pro', 'Active'], ['#002', 'Dr. Shayan', 'Therapist', '18', 'Standard', 'Pending'], ['#003', 'Dr. Sabaa', 'Counselor', '45', 'Enterprise', 'Active'], ['#004', 'Dr. Alina', 'Psychiatrist', '9', 'Standard', 'Inactive'], ['#005', 'Dr. Umair', 'Therapist', '27', 'Pro', 'Pending'], ['#006', 'Dr. Fatima', 'Psychologist', '51', 'Enterprise', 'Active']]
const initials = n => n.replace(/^Dr\.?\s*/, '').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
const Who = ({ n }) => <span className="who-cell"><span className="photo round" style={{ width: 34, height: 34, fontSize: 12 }}><span>{n.startsWith('Dr') ? 'DR' : initials(n)}</span></span>{n}</span>

export function Dashboard() {
  const [r, setR] = useState('12 months')
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const data = { '7 days': [[30, 42, 38, 55, 48, 62, 58], ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']], '30 days': [[40, 52, 45, 60, 58, 71], ['W1', 'W2', 'W3', 'W4', 'W5', 'W6']], '12 months': [[22, 30, 28, 41, 38, 52, 49, 60, 58, 66, 70, 78], months] }[r]
  return (
    <>
      <h2 className="page-title">Dashboard</h2>
      <div className="g4">{[['Total Doctors', '48', '+3.2% vs last month', I.users], ['Total Patients', '1,240', '+5.1% vs last month', I.help], ['Monthly Revenue', '$24,800', '+4.2% vs last month', I.card], ['Active Subscriptions', '36', '+1.8% vs last month', I.crown]].map(([l, v, d, Ic]) => (
        <div className="dcard stat" key={l}><small style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Ic s={18} />{l}</small><b>{v}</b><em>{d}</em></div>))}</div>
      <div className="g3">
        <Card title={<span><small className="muted stat-k">Top Subscriptions</small>Most Sold Packages</span>}>
          <div className="list">{[['Standard Plan', 60, 140], ['Pro Plan', 75, 105], ['Enterprise Plan', 45, 35]].map(([l, v, n]) => <div key={l} style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Ring value={v} size={58}><span style={{ fontSize: 13 }}>{v}%</span></Ring><div><b>{l}</b><small className="muted" style={{ display: 'block' }}>{n} sold · {v}% of total sales</small></div></div>)}</div></Card>
        <Card className="span2" title={<span><small className="muted stat-k">Statistics</small>Revenue Overview</span>} action={<Tabs small items={['7 days', '30 days', '12 months']} value={r} onChange={setR} />}><Line series={[data[0]]} labels={data[1]} h={230} /></Card>
      </div>
      <Card title="Today's Doctor Appointments">
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="li" style={{ flex: '1 1 260px' }}><span className="photo round" style={{ width: 42, height: 42, fontSize: 14 }}><span>DR</span></span><div><b>Dr. Rahima</b><small>Anxiety Counseling • 10:00 AM</small></div></div>
          <div className="week">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => <span key={d} className={i === 2 ? 'on' : ''}><small>{d}</small>{i + 4}</span>)}</div>
        </div>
      </Card>
    </>
  )
}

export function Doctors() {
  const [add, setAdd] = useState(false)
  return (
    <>
      <h2 className="page-title">Doctors <span className="count">{DOCS.length}</span></h2>
      {add && <Card title="Add Doctor"><form className="form-grid" onSubmit={e => { e.preventDefault(); setAdd(false) }}><Field label="Full Name" req ph="Dr. Jane Doe" /><Field label="Specialization" req ph="Psychologist" /><Field label="Email" req type="email" ph="jane@benzi.com" /><Field label="Plan" req ph="Standard" /><div className="full"><button className="btn primary sm">Save doctor</button></div></form></Card>}
      <Table title="All Doctors" action={<button type="button" className="btn primary sm" onClick={() => setAdd(!add)}><I.plus s={16} />Add Doctor</button>}
        cols={['Doctor ID', 'Name', 'Specialization', 'Patients', 'Subscription', 'Status', 'Action']}
        rows={DOCS.map(d => [d[0], <Who n={d[1]} />, d[2], d[3], d[4], <Badge>{d[5]}</Badge>, <RowActions items={['View Profile', 'Edit', 'Delete']} />])} />
      <Pager />
    </>
  )
}

const PLANS = [['Standard', 299, 12, ['Up to 30 patients', 'Basic analytics dashboard', 'Email support', 'AI chatbot (limited)']], ['Pro', 499, 36, ['Up to 75 patients', 'Advanced analytics & reports', 'Priority support', 'Full AI chatbot access'], true], ['Enterprise', 799, 8, ['Unlimited patients', 'Custom analytics', 'Dedicated account manager', 'Full feature access']]]
export function Subscriptions() {
  const [plans, setPlans] = useState(PLANS)
  return (
    <>
      <h2 className="page-title">Subscriptions</h2>
      <div className="g3 admin-plans">{plans.map(([n, p, a, f, pop], i) => (
        <article key={n} className={`aplan ${pop ? 'pop' : ''}`}>{pop && <span className="ribbon">Most Popular</span>}
          <span className="badge" style={{ background: 'rgba(255,255,255,.15)', color: '#fff' }}>{a} Active Doctors</span><h3>{n}</h3><div className="price">${p}<small>/mo</small></div>
          <ul>{f.map(x => <li key={x}><I.check s={14} />{x}</li>)}</ul>
          <div className="row-actions" style={{ display: 'grid', gap: 8, marginTop: 'auto' }}><button type="button">Edit</button><button type="button" className="danger" onClick={() => setPlans(plans.filter((_, k) => k !== i))}>Delete</button></div></article>))}</div>
      <Table title="Subscription Assignments" action={<button type="button" className="btn primary sm"><I.plus s={16} />New Plan</button>}
        cols={['Doctor ID', 'Doctor Name', 'Plan', 'Start Date', 'Expiry Date', 'Status', 'Action']}
        rows={[['#101', 'Dr. Rahima', 'Pro', '2026-01-12', '2027-01-12', 'Active'], ['#102', 'Dr. Shayan', 'Standard', '2026-02-08', '2026-08-08', 'Pending'], ['#103', 'Dr. Sabaa', 'Enterprise', '2025-11-01', '2026-11-01', 'Active'], ['#104', 'Dr. Alina', 'Standard', '2025-09-22', '2026-03-22', 'Inactive']].map(r => [r[0], <Who n={r[1]} />, r[2], r[3], r[4], <Badge>{r[5]}</Badge>, <RowActions items={['Manage']} />])} />
      <Pager />
    </>
  )
}

export function Patients() {
  return (
    <>
      <h2 className="page-title">Patients<small className="muted page-sub">Patient count per doctor</small></h2>
      <Table title="Patients per doctor" cols={['#', 'Doctor Name', 'Specialization', 'Total Patients', 'Active', 'Inactive', 'Last Session', 'Action']}
        rows={[['1', 'Dr. Rahima', 'Psychologist', '32', '28', '4', '2026-05-02'], ['2', 'Dr. Shayan', 'Therapist', '18', '12', '6', '2026-05-01'], ['3', 'Dr. Sabaa', 'Counselor', '45', '40', '5', '2026-05-03'], ['4', 'Dr. Alina', 'Psychiatrist', '9', '5', '4', '2026-04-29']].map(r => [r[0], <Who n={r[1]} />, r[2], r[3], <b style={{ color: '#1e7a46' }}>{r[4]}</b>, <b style={{ color: 'var(--error)' }}>{r[5]}</b>, r[6], <RowActions items={['View']} />])} />
      <Pager />
      <div className="g2">
        <Card title="Patient Distribution"><Donut parts={[['Mental Health', 40, 'var(--teal)'], ['Self Care', 35, '#4d9a91'], ['Therapy', 25, '#9cc7c1']]} /></Card>
        <Card title="New Patients This Month"><Bars data={[12, 17, 8, 19, 14, 9, 6]} h={220} labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} /></Card>
      </div>
    </>
  )
}

export function Revenue() {
  return (
    <>
      <h2 className="page-title">Revenue</h2>
      <div className="g3">{[['Total Revenue', '$124,800', '↑ 8.3%'], ['This Month', '$24,800', '↑ 4.2%'], ['Pending Payouts', '$3,200', '↓ 1.1%']].map(([l, v, d]) => <div className="dcard stat" key={l}><small>{l}</small><b>{v}</b><em className={d.startsWith('↓') ? 'down' : ''}>{d}</em></div>)}</div>
      <Table title="Payments" cols={['Payment ID', 'Doctor', 'Patient', 'Date', 'Service', 'Amount', 'Status', 'Action']}
        rows={[['PMT-001', 'Dr. Rahima', 'John D.', '2026-05-01', 'Therapy Session', '$120', 'Completed'], ['PMT-002', 'Dr. Shayan', 'Mary L.', '2026-05-02', 'Counseling', '$95', 'Pending'], ['PMT-003', 'Dr. Sabaa', 'Ali K.', '2026-05-02', 'Consultation', '$200', 'Completed'], ['PMT-004', 'Dr. Alina', 'Sara P.', '2026-05-03', 'Therapy Session', '$150', 'Pending']].map(r => [...r.slice(0, 6), <Badge>{r[6]}</Badge>, <RowActions />])} />
      <Pager />
      <div className="g2">
        <Card title="Monthly Revenue"><div className="list">{[['Aug', 1000], ['Sep', 700], ['Oct', 800]].map(([m, v]) => <div key={m} style={{ display: 'grid', gridTemplateColumns: '40px 1fr auto', gap: 12, alignItems: 'center' }}><span>{m}</span><div className="meter" style={{ height: 22 }}><i style={{ width: v / 10 + '%' }} /></div><b>${v}</b></div>)}</div></Card>
        <Card title="Revenue by Plan"><Donut parts={[['Standard', 30, '#9cc7c1'], ['Pro', 45, 'var(--teal)'], ['Enterprise', 25, '#4d9a91']]} /></Card>
      </div>
    </>
  )
}

export function Credentials() {
  const gen = () => 'Tmp@' + Math.floor(1000 + Math.random() * 9000) + '!'
  const [pw, setPw] = useState('Tmp@2026!')
  const [sent, setSent] = useState([['Dr. Rahima', 'rahima@benzi.com • 2026-05-03 10:42', '✓ Sent'], ['Dr. Shayan', 'shayan@benzi.com • 2026-05-02 17:10', '✓ Sent'], ['Dr. Alina', 'alina@benzi.com • 2026-05-01 09:25', '✕ Failed']])
  const submit = e => { e.preventDefault(); const f = new FormData(e.target); setSent([[`Dr. ${f.get('fn')} ${f.get('ln')}`.trim(), `${f.get('em')} • just now`, '✓ Sent'], ...sent]); e.target.reset(); setPw(gen()) }
  return (
    <>
      <h2 className="page-title">Send Credentials<small className="muted page-sub">Send login credentials to newly registered doctors via email</small></h2>
      <Card>
        <div style={{ textAlign: 'center', marginBottom: 14 }}><span className="photo round" style={{ width: 54, height: 54, margin: '0 auto', fontSize: 20 }}><span>B</span></span><b>Benzi</b></div>
        <form className="form-grid" onSubmit={submit}>
          <div className="field"><label htmlFor="cr-fn">First Name*</label><input id="cr-fn" name="fn" required placeholder="Jane" /></div><div className="field"><label htmlFor="cr-ln">Last Name*</label><input id="cr-ln" name="ln" required placeholder="Doe" /></div>
          <div className="field"><label htmlFor="cr-em">Email*</label><input id="cr-em" name="em" type="email" required placeholder="jane@benzi.com" /></div><div className="field"><label htmlFor="cr-ph">Phone No*</label><input id="cr-ph" type="tel" required placeholder="+1 555..." /></div>
          <div className="field"><label htmlFor="cr-sp">Specialization*</label><select id="cr-sp">{['Psychologist', 'Psychiatrist', 'Therapist', 'Counselor'].map(o => <option key={o}>{o}</option>)}</select></div>
          <div className="field"><label htmlFor="cr-pl">Subscription Plan*</label><select id="cr-pl">{['Standard', 'Pro', 'Enterprise'].map(o => <option key={o}>{o}</option>)}</select></div>
          <div className="field full"><label htmlFor="cr-pw">Temporary Password*</label><div style={{ display: 'flex', gap: 10 }}><input id="cr-pw" value={pw} onChange={e => setPw(e.target.value)} /><button type="button" className="btn secondary sm" onClick={() => setPw(gen())}>Auto-generate</button></div></div>
          <div className="full"><Field label="Message" req area ph="Write a welcome message or additional instructions..." /></div>
          <div className="full"><button className="btn primary" style={{ width: '100%', justifyContent: 'center' }}><I.send s={16} />Send Credentials</button></div>
        </form>
      </Card>
      <Card title="Recently Sent"><div className="list">{sent.map(([n, m, s], i) => <div className="li" key={i}><span className="photo round" style={{ width: 40, height: 40, fontSize: 13 }}><span>{initials(n)}</span></span><div><b>{n}</b><small>{m}</small></div><span className="end"><Badge>{s}</Badge></span></div>)}</div></Card>
    </>
  )
}

const TICKETS = [
  { id: 'TKT-1042', who: 'Sara Patel', mail: 'sara.p@gmail.com', t: 'Unable to book session with Dr. Rahima', ago: '12 min ago', st: 'Pending', tag: 'Booking', pri: 'High', msg: 'Hi, I keep getting an error when trying to book a session for tomorrow. Can you help?' },
  { id: 'TKT-1041', who: 'Ali Khan', mail: 'ali.k@gmail.com', t: 'Refund request for cancelled session', ago: '3 hr ago', st: 'Pending', tag: 'Billing', msg: 'My session was cancelled by the clinic. How do I get my refund?' },
  { id: 'TKT-1039', who: 'Mary Lopez', mail: 'mary.l@gmail.com', t: 'How do I change my subscription plan?', ago: 'Yesterday', st: 'Completed', tag: 'Subscription', msg: 'I want to move from Basic to Standard.' },
  { id: 'TKT-1038', who: 'John Davis', mail: 'john.d@gmail.com', t: 'App keeps crashing on iOS', ago: '1 hr ago', st: 'Pending', tag: 'Technical', msg: 'The app closes when I open Conversations on my iPhone 13.' },
]
export function Support() {
  const [f, setF] = useState('all'), [cur, setCur] = useState(0), [q, setQ] = useState(''), [reply, setReply] = useState('')
  const [list, setList] = useState(TICKETS.map(t => ({ ...t, thread: [['them', t.msg]] })))
  const shown = list.map((t, i) => [t, i]).filter(([t]) => (f === 'all' || (f === 'resolved' ? t.st === 'Completed' : f === 'open' ? t.st !== 'Completed' : t.st === 'Pending')) && t.t.toLowerCase().includes(q.toLowerCase()))
  const tk = list[cur]
  const send = txt => { if (!txt.trim()) return; setList(l => l.map((t, i) => i === cur ? { ...t, thread: [...t.thread, ['me', txt]] } : t)); setReply('') }
  return (
    <>
      <h2 className="page-title">Customer Support<small className="muted page-sub">Answer questions and resolve customer tickets</small></h2>
      <div className="g4">{[['Open Tickets', 12], ['Pending Reply', 5], ['Resolved Today', 18], ['Avg. Response', '14m']].map(([l, v]) => <div className="dcard stat" key={l}><small>{l}</small><b>{v}</b></div>)}</div>
      <div className="tickets">
        <Card>
          <label className="search" style={{ marginBottom: 12 }}><I.search s={18} /><span className="sr-only">Search tickets</span><input placeholder="Search tickets..." value={q} onChange={e => setQ(e.target.value)} style={{ width: '100%' }} /></label>
          <Tabs small items={['all', 'open', 'pending', 'resolved']} value={f} onChange={setF} />
          <div style={{ marginTop: 12 }}>{shown.map(([t, i]) => <button key={t.id} type="button" className="ticket" aria-current={i === cur} onClick={() => setCur(i)}><div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}><b>{t.who}</b><small className="muted">{t.ago}</small></div><div style={{ fontSize: 14, margin: '4px 0 6px' }}>{t.t}</div><Badge>{t.st}</Badge> <span className="badge">{t.tag}</span></button>)}
            {!shown.length && <p className="muted">No tickets here.</p>}</div>
        </Card>
        <Card title={<>{tk.t} {tk.pri && <Badge tone="high">{tk.pri}</Badge>}</>} action={<button type="button" className="btn primary sm" onClick={() => setList(l => l.map((t, i) => i === cur ? { ...t, st: 'Completed' } : t))} disabled={tk.st === 'Completed'}><I.check s={16} />{tk.st === 'Completed' ? 'Resolved' : 'Mark Resolved'}</button>}>
          <p className="muted" style={{ marginTop: -8, fontSize: 13 }}>{tk.id} • {tk.who} ({tk.mail}) • 2026-05-04 09:12</p>
          <div className="thread" aria-live="polite">{tk.thread.map(([w, m], i) => <div key={i} className={`bubble ${w === 'me' ? 'me' : ''}`}>{m}</div>)}</div>
          <div className="chips" style={{ gap: 8, margin: '12px 0' }}>{['Thanks for reaching out!', "We're investigating this.", 'Issue resolved — please confirm.'].map(s => <button key={s} type="button" className="chip" style={{ padding: '6px 12px', fontSize: 13 }} onClick={() => send(s)}>{s}</button>)}</div>
          <form className="compose" style={{ margin: 0 }} onSubmit={e => { e.preventDefault(); send(reply) }}><label htmlFor="rep" className="sr-only">Reply</label><input id="rep" placeholder="Type your reply..." value={reply} onChange={e => setReply(e.target.value)} /><button aria-label="Send"><I.send s={18} /></button></form>
        </Card>
      </div>
    </>
  )
}

export function Profile() {
  const [msg, setMsg] = useState('')
  return (
    <>
      <h2 className="page-title">Profile</h2>
      <Card>
        <div className="avatar-row"><Photo src="e72be844.webp" alt="Benzi Admin" round /><div><h4>Benzi Admin</h4><small className="muted">admin@gmail.com · Super admin</small></div></div>
        <form className="form-grid" onSubmit={e => { e.preventDefault(); setMsg('Profile updated.') }}>
          <Field label="Full Name" req ph="Benzi Admin" /><Field label="Email" req type="email" ph="admin@gmail.com" />
          <Field label="Phone" type="tel" ph="+92 300 1234567" /><Field label="Role" ph="Super admin" />
          <div className="full"><button className="btn primary sm">Update</button></div></form>
        <h4 className="tab-h" style={{ marginTop: 26 }}>Change Password</h4>
        <form className="g3" onSubmit={e => { e.preventDefault(); setMsg('Password changed.') }}><Field label="Old Password" type="password" ph="••••••••" /><Field label="New Password" type="password" ph="••••••••" /><Field label="Confirm Password" type="password" ph="••••••••" /><div style={{ gridColumn: '1/-1' }}><button className="btn primary sm">Change Password</button></div></form>
        {msg && <p role="status" className="badge completed">{msg}</p>}
      </Card>
    </>
  )
}
