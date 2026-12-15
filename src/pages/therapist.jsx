import { useState } from 'react'
import { I, Card, Badge, Ring, Table, Pager, Photo, Field, MiniCal, RowActions, getUser, navigate } from '../ui.jsx'
import { APPTS } from './patient.jsx'

export function Dashboard() {
  return (
    <>
      <div className="g2">
        <div className="g2" style={{ gap: 14 }}>
          {[['Active Services', '12', '+4.2% vs last Month', I.service], ['New Services', '02', '-1.2% vs last Month', I.plus], ['Avg Reviews', '20', '+3.4% vs last Month', I.star], ['Avg Reply Time', '15 min', '+3.4% vs last Month', I.cal]].map(([l, v, d, Ic]) => (
            <div className="dcard stat" key={l}><small style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Ic s={18} />{l}</small><b>{v}</b><em className={d.startsWith('-') ? 'down' : ''}>{d}</em></div>))}
        </div>
        <Card title="Most Bought Package"><p className="muted" style={{ marginTop: -10 }}>Summaries of your most bought packages</p>
          <div className="list">{[['Stress Management', 60], ['Career Counseling', 75], ['Couples Counseling', 40]].map(([l, v]) => <div key={l} style={{ display: 'flex', gap: 14, alignItems: 'center' }}><Ring value={v} size={64}><span style={{ fontSize: 14 }}>{v}%</span></Ring><b>{l}</b></div>)}</div></Card>
      </div>
      <div className="g2">
        <Card title="Today's Appointments">
          <div className="li" style={{ marginBottom: 14 }}><Photo alt="Fiza Ahmad" round /><div><b>Psychotic Disorders</b><small>Including schizophrenia, schizoaffective disorder, and delusional disorder. · Fiza Ahmad · 10:00 AM</small></div></div>
          <MiniCal marked={[3, 8, 14, 21, 27]} />
        </Card>
        <Card title="Generated Revenue">
          <div className="list">{[['Aug', 1000], ['Sep', 700], ['Oct', 800]].map(([m, v]) => <div key={m} style={{ display: 'grid', gridTemplateColumns: '40px 1fr auto', gap: 12, alignItems: 'center' }}><span>{m}</span><div className="meter"><i style={{ width: v / 10 + '%' }} /></div><Badge tone="open">${v}</Badge></div>)}</div>
        </Card>
      </div>
    </>
  )
}

const st = ['Confirmed', 'Pending', 'Cancelled', 'Confirmed', 'Pending', 'Confirmed']
const apptRows = () => APPTS.map((r, i) => [r[0], r[1], r[2], r[3], r[4], <Badge>{st[i]}</Badge>, <span className="row-actions"><button type="button">{r[4] === 'Video Call' ? 'Start call' : 'Details'}</button></span>])
export function Appointment() {
  const [cal, setCal] = useState(false)
  return (
    <>
      <Table title="All Appointment" count={APPTS.length} action={<button type="button" className="btn primary sm" onClick={() => setCal(!cal)} aria-expanded={cal}><I.plus s={16} />Calendar</button>}
        cols={['Appointment ID', 'Patient', 'Date & Time', 'Duration', 'Location', 'Status', 'Action']} rows={apptRows()} />
      {cal && <Card title="Calendar"><MiniCal marked={[2, 4, 8, 10]} /></Card>}
      <Pager />
    </>
  )
}
export function Clients() {
  const [add, setAdd] = useState(false)
  return (
    <>
      <Table title="All Clients" count={APPTS.length} action={<button type="button" className="btn primary sm" onClick={() => setAdd(!add)} aria-expanded={add}><I.plus s={16} />New Client</button>}
        cols={['Appointment ID', 'Patient', 'Date & Time', 'Duration', 'Location', 'Status', 'Action']} rows={apptRows()} />
      {add && <Card title="New Client"><form className="form-grid" onSubmit={e => { e.preventDefault(); setAdd(false) }}><Field label="Full Name" req ph="Client name" /><Field label="Email" req type="email" ph="client@email.com" /><Field label="Phone" type="tel" ph="+92 300 1234567" /><Field label="First session" type="date" /><div className="full"><button className="btn primary sm">Add Client</button></div></form></Card>}
      <Pager />
    </>
  )
}

const SERVICES0 = [
  ['Mindful Counseling', 'Individual Therapy', '$100 per 60-minute', 'Personalized one-on-one therapy sessions to address mental health concerns and promote well-being.'],
  ['Career Counseling', 'Career Counseling', '$120 per 60-minute', 'Our career counseling services are designed to help individuals explore career interests, identify strengths and goals, and make informed career decisions.'],
  ['Couple Counseling', 'Couple Counseling', '$120 per 60-minute', 'Sessions for partners to rebuild communication, work through conflict, and set shared goals in a safe space.'],
]
export function Services() {
  const [list, setList] = useState(SERVICES0)
  const [form, setForm] = useState(false)
  return (
    <Card title={<>All Service <span className="count">{list.length}</span></>} action={<button type="button" className="btn primary sm" onClick={() => setForm(!form)}><I.plus s={16} />New Service</button>}>
      {form && <form className="form-grid" style={{ marginBottom: 18 }} onSubmit={e => { e.preventDefault(); const f = new FormData(e.target); setList([...list, [f.get('n'), f.get('o'), f.get('p'), f.get('d')]]); setForm(false) }}>
        <div className="field"><label htmlFor="sv-n">Service name*</label><input id="sv-n" name="n" required /></div><div className="field"><label htmlFor="sv-o">Service offered*</label><input id="sv-o" name="o" required /></div>
        <div className="field"><label htmlFor="sv-p">Price*</label><input id="sv-p" name="p" required placeholder="$100 per 60-minute" /></div><div className="field"><label htmlFor="sv-d">Description</label><input id="sv-d" name="d" /></div>
        <div className="full"><button className="btn primary sm">Save service</button></div></form>}
      <div className="g2">{list.map(([n, o, p, d], i) => (
        <article key={n + i} className="svc"><h3>{n}</h3>
          <dl><div><dt>Service Offered:</dt><dd>{o}</dd></div><div><dt>Service Price:</dt><dd>{p}</dd></div><div className="col"><dt>Description:</dt><dd>{d}</dd></div></dl>
          <div className="row-actions" style={{ justifyContent: 'center', display: 'flex' }}><button type="button"><I.edit s={14} /> Edit</button><button type="button" className="danger" onClick={() => setList(list.filter((_, k) => k !== i))}><I.trash s={14} /> Delete</button></div>
        </article>))}</div>
    </Card>
  )
}

export function Subscription() {
  const [plan, setPlan] = useState('Standard')
  return (
    <Card title="Subscription" action={<button type="button" className="btn primary sm" onClick={() => setPlan(plan === 'Standard' ? 'Pro' : 'Standard')}><I.plus s={16} />Upgrade Package</button>}>
      <p className="muted" style={{ marginTop: -6 }}>Current Package: <b style={{ color: 'var(--teal)' }}>{plan}</b></p>
      <article className="plan feat" style={{ maxWidth: 300, margin: '10px auto', minHeight: 0, background: 'linear-gradient(160deg,#17615b,#2ec4b6)' }}>
        <h3>{plan}</h3><div className="price">${plan === 'Standard' ? 500 : 799}</div>
        <ul>{['Up to 75 patients', 'Advanced analytics & reports', 'Priority support', 'Full AI chatbot access'].map(f => <li key={f}><I.check s={14} />{f}</li>)}</ul>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 22 }}><button type="button" className="btn white sm">Upgrade</button><button type="button" className="btn sm" style={{ background: '#0f4f4a', color: '#fff' }}>Cancel</button></div>
      </article>
    </Card>
  )
}

export function Payments() {
  const rows = APPTS.map((r, i) => [r[0], r[1], r[2].split(' - ')[0], r[2].split(' - ')[1], i % 2 ? 'Career Counselling' : 'Mindful Counselling', <Badge>{i % 2 ? 'Completed' : 'Pending'}</Badge>, <RowActions />])
  return <><Table title="All Payments" cols={['Payment ID', 'Patient', 'Date', 'Timing', 'Services', 'Status', 'Action']} rows={rows} /><Pager /></>
}

export function ProfileForm({ setup }) {
  const u = getUser() || {}
  const [msg, setMsg] = useState('')
  const pro = (
    <form className="form-grid" onSubmit={e => { e.preventDefault(); setup ? navigate('/therapist') : setMsg('Professional information saved.') }}>
      <Field label="Specialization" req ph="Specialization" /><Field label="Qualification" req ph="Qualification" />
      <Field label="Practice" req ph="Practice" /><Field label="Experience" req ph="Experience" />
      <Field label="Session" req ph="Session" /><Field label="Client" req ph="Client" />
      <div className="full"><Field label="Message" req area ph="Enter your bio..." /></div>
      <div className="full" style={{ textAlign: 'center' }}><button className="btn primary sm">{setup ? 'Submit' : 'Update'}</button></div>
    </form>
  )
  const head = <div className="avatar-row"><Photo alt={u.full || 'Fiza Ahmad'} round /><div><h4>{u.full || 'Fiza Ahmad'}</h4><label className="btn secondary sm">Change Photo<input type="file" accept="image/*" hidden /></label></div></div>
  if (setup) return <Card title="Complete Your Profile"><h4 className="tab-h">Professional Information</h4>{head}{pro}</Card>
  return (
    <Card title="Doctor Profile">
      <h4 className="tab-h">Personal Information</h4>{head}
      <form className="form-grid" onSubmit={e => { e.preventDefault(); setMsg('Profile updated.') }}>
        <div className="full"><Field label="Full Name" req ph="Your full name" /></div><Field label="WhatsApp" req type="tel" ph="Enter your phone number" /><Field label="Email" req type="email" ph={u.email || 'Enter your email'} />
        <div className="full" style={{ textAlign: 'center' }}><button className="btn primary sm">Update</button></div></form>
      <h4 className="tab-h" style={{ marginTop: 28 }}>Professional Information</h4>{pro}
      <h4 className="tab-h" style={{ marginTop: 28 }}>Change Password</h4>
      <form className="g3" onSubmit={e => { e.preventDefault(); setMsg('Password changed.') }}><Field label="Old Password" type="password" ph="••••••••••••" /><Field label="New Password" type="password" ph="••••••••••••" /><Field label="Confirm Password" type="password" ph="••••••••••••" /><div className="span2" style={{ gridColumn: '1/-1', textAlign: 'center' }}><button className="btn primary sm">Change Password</button></div></form>
      {msg && <p role="status" className="badge completed">{msg}</p>}
    </Card>
  )
}

/* About Benzi (shared by therapist and admin) */
const BOT = { hello: 'Hi! How are you feeling today?', appointment: 'Open Appointment in the menu to see your sessions and book a new one.', task: 'Your tasks live under Reports. Small steps count.', stress: 'Try this: breathe in for 4, hold for 4, out for 6. Repeat five times.', progress: 'Your Progress page shows goals, mood and Benzi usage over time.' }
export function AboutBenzi() {
  const [log, setLog] = useState([['ai', "Hello! I'm Benzi AI, your virtual wellness assistant. How can I help you today?"]])
  const [t, setT] = useState('')
  const send = e => { e.preventDefault(); const v = t.trim(); if (!v) return; const k = Object.keys(BOT).find(k => v.toLowerCase().includes(k)); setLog(l => [...l, ['me', v], ['ai', k ? BOT[k] : 'I can help with appointments, tasks, stress and progress. Try one of those words.']]); setT('') }
  return (
    <>
      <Card title={<><I.benzi s={22} />What is Benzi?</>}><p>Benzi is a centralized hub for managing therapy sessions, medical records, appointments, and patient progress. It bridges critical gaps in teletherapy by creating a collaborative ecosystem where therapists gain data-driven insights, patients receive 24/7 AI-powered support, and privacy-by-design architecture builds trust.</p>
        <p className="muted">Unlike existing solutions (BetterHelp, Talkspace), Benzi uniquely combines real-time therapist availability tracking, patient-specific AI coaching using medical history, progress analytics dashboards, and end-to-end encrypted anonymous sessions.</p></Card>
      <Card title="Key Features"><div className="g2">{[['For Therapists', 'Add patients, store detailed medical histories, track progress over time. Get instant email alerts for new patients, define working hours, off days, and session pricing.', I.users], ['For Patients', 'View personal details and medical records. Real-time calendar with available slots, automatically marking unavailable days. Anonymous chat/video calls for privacy.', I.help], ['AI Virtual Assistant', 'Analyzes patient data for tailored advice. Therapists assign daily/weekly goals, patients earn points for completing tasks.', I.benzi], ['Security & Privacy', 'End-to-end encryption for messages/video calls. Anonymous mode hides patient identities during sensitive conversations.', I.lock]].map(([h, d, Ic]) => <div className="li" key={h} style={{ alignItems: 'flex-start' }}><span style={{ color: 'var(--teal)' }}><Ic s={22} /></span><div><b>{h}</b><small>{d}</small></div></div>)}</div></Card>
      <Card title="Try Our AI Chatbot"><p className="muted" style={{ marginTop: -8 }}>Experience Benzi's AI Virtual Assistant. Try typing keywords like <b>hello</b>, <b>appointment</b>, <b>task</b>, <b>stress</b>, or <b>progress</b>.</p>
        <div className="bot"><header><b>Benzi AI Assistant</b><span>● Online</span></header>
          <div className="thread" aria-live="polite">{log.map(([w, m], i) => <div key={i} className={`bubble ${w === 'me' ? 'me' : ''}`}>{m}</div>)}</div>
          <form onSubmit={send} className="compose" style={{ margin: 12 }}><label htmlFor="bot" className="sr-only">Message</label><input id="bot" value={t} onChange={e => setT(e.target.value)} placeholder="Try: hello, appointment, task, stress, progress..." /><button aria-label="Send"><I.send s={18} /></button></form></div></Card>
      <div className="g2"><Card><Photo src="1098fe2b.webp" alt="Therapy session" className="wide-img" /><h3 style={{ margin: '12px 0 4px' }}>Seamless Therapy Sessions</h3><p className="muted" style={{ margin: 0 }}>Smart scheduling with real-time calendar and automated reminders</p></Card>
        <Card><Photo src="492f0b07.webp" alt="Secure data" className="wide-img" /><h3 style={{ margin: '12px 0 4px' }}>Military-Grade Privacy</h3><p className="muted" style={{ margin: 0 }}>End-to-end encryption and anonymous modes for sensitive discussions</p></Card></div>
      <Card title="Problems We Solve"><div className="g3">{[['Inefficient Manual Processes', 'Automated scheduling eliminates booking conflicts and administrative overhead.'], ['Low Patient Engagement', 'Task tracking, progress dashboards, and point rewards keep patients motivated.'], ['Privacy Concerns & Stigma', 'Anonymous communication channels let patients seek help without fear.'], ['Generic Care', 'AI-driven personalized advice based on individual medical profiles.'], ['No-Show Rates', 'Smart reminders via email/SMS significantly reduce missed appointments.'], ['Data Fragmentation', 'One centralized hub for records, notes, prescriptions, and progress.']].map(([h, d]) => <div className="li" key={h} style={{ display: 'block' }}><b>{h}</b><small>{d}</small></div>)}</div></Card>
      <Card title="Expected Results"><div className="g2">{[['Efficient Workflow', 'Therapists spend less time on admin tasks and more on patient care.'], ['Better Engagement', '24/7 AI support and goal tracking improve patient adherence.'], ['Enhanced Privacy', 'Anonymous sessions encourage more patients to seek help.'], ['Streamlined Scheduling', 'Automated booking reduces errors and eliminates double-booking.']].map(([h, d]) => <div className="li" key={h}><span style={{ color: 'var(--teal)' }}><I.check s={20} /></span><div><b>{h}</b><small>{d}</small></div></div>)}</div></Card>
      <Card title="Frequently Asked Questions"><div className="faq" style={{ display: 'block', marginTop: 0 }}>{[['How do I book an appointment?', 'Navigate to the "Appointment" section from the sidebar. You\'ll see a real-time calendar with available slots.'], ['How does the AI chatbot help me?', 'It gives 24/7 support, reminders and coping ideas based on what you share.'], ['Is my data secure and private?', 'Yes. Messages and calls are end-to-end encrypted, and anonymous mode hides your identity.'], ['Can I edit my medical records?', 'You can view them any time; your therapist updates clinical notes.'], ['What is the task tracking feature?', 'Your therapist assigns small daily or weekly tasks and you earn points for completing them.']].map(([q, a]) => <details key={q}><summary>{q}<I.chev s={18} /></summary><p>{a}</p></details>)}</div></Card>
      <Card title="Future Enhancements"><div className="g3">{[[I.progress, 'Wearable Integration', 'Integration with devices like Fitbit to track health metrics automatically.'], [I.chat, 'Multi-Language Support', 'Cater to diverse populations with support for multiple languages.'], [I.support, 'Voice AI', 'Voice-based AI interactions for hands-free support during sessions.']].map(([E, h, d]) => <div className="li" key={h} style={{ display: 'block' }}><span style={{ color: 'var(--teal)', display: 'block', marginBottom: 6 }}><E s={26} /></span><b>{h}</b><small>{d}</small></div>)}</div></Card>
    </>
  )
}
