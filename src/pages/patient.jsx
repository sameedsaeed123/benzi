import { useState } from 'react'
import { I, Card, Tabs, Badge, Bars, Line, Ring, Donut, Gauge, FACES, Table, Pager, Photo, Field, getUser, Link } from '../ui.jsx'
import { Chat } from '../onboarding.jsx'

export const MONTHS = ['DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV']
const MOODS = ['Happy', 'Good', 'Normal', 'Bad', 'Awful']
export function Moods({ label = 'How are you feeling?', onSubmit }) {
  const [m, setM] = useState('')
  const [done, setDone] = useState(false)
  return (
    <div>
      <p style={{ margin: '0 0 12px', fontWeight: 600 }}>{label}</p>
      <div className="moods" role="group" aria-label={label}>{MOODS.map(l => { const F = FACES[l]; return <button key={l} type="button" aria-pressed={m === l} onClick={() => { setM(l); setDone(false) }}><span className="face"><F s={44} /></span>{l}</button> })}</div>
      {done ? <p role="status" className="badge completed" style={{ marginTop: 12 }}>Logged: {m}. Nice work checking in.</p>
        : <button type="button" className="btn primary sm" style={{ marginTop: 12 }} disabled={!m} onClick={() => { setDone(true); onSubmit?.(m) }}>Submit</button>}
    </div>
  )
}
export function OverallReport() {
  const [r, setR] = useState('12 months')
  const n = r === '7 days' ? 7 : r === '30 days' ? 10 : 12
  const lab = r === '7 days' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : r === '30 days' ? ['1', '4', '7', '10', '13', '16', '19', '22', '25', '28'] : MONTHS
  const s = [[1200, 2600, 1800, 4200, 3000, 1500, 2400, 3900, 1700, 1100, 2800, 1300], [800, 1900, 3600, 2100, 1200, 3300, 2700, 1500, 3100, 2200, 900, 1800], [2200, 1300, 2500, 1600, 3800, 2600, 1100, 2400, 3500, 1700, 2600, 2000]].map(a => a.slice(0, n))
  return (
    <Card title={<span><small className="muted" style={{ display: 'block', fontSize: 12, fontWeight: 500 }}>Statistics</small>Overall report</span>} action={<div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}><ul className="legend" style={{ display: 'flex', gap: 14 }}><li><i style={{ background: 'var(--teal)' }} />Weekly</li><li><i style={{ background: '#e8a33d' }} />Monthly</li><li><i style={{ background: '#d9534f' }} />Yearly</li></ul><Tabs small items={['7 days', '30 days', '12 months']} value={r} onChange={setR} /></div>}>
      <Line series={s} labels={lab} h={240} />
    </Card>
  )
}

export function Dashboard() {
  const [score, setScore] = useState(19)
  return (
    <>
      <div className="g3 p-top">
        <Card title={<span><small className="muted stat-k">Statistics</small>Task score</span>}>
          <div style={{ display: 'grid', placeItems: 'center', gap: 6 }}><Gauge value={score}>{score}</Gauge><small className="muted">Your Total score is</small><small className="muted">Updated 15 Dec, 2026</small></div>
        </Card>
        <Card title="Track Your Mood" className="span2"><p className="muted" style={{ margin: '-6px 0 14px' }}>Complete Today’s log!</p><Moods onSubmit={() => setScore(s => s + 1)} /></Card>
      </div>
      <div className="g3">
        <Card title={<span><small className="muted stat-k">Statistics</small>Current Progress</span>}>
          <div style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', width: 150, height: 150 }}>
              <div style={{ position: 'absolute', inset: 0 }}><Ring value={78} size={150}>{''}</Ring></div>
              <div style={{ position: 'absolute', inset: 22 }}><Ring value={62} size={106} color="#4d9a91">{''}</Ring></div>
              <div style={{ position: 'absolute', inset: 44 }}><Ring value={45} size={62} color="#9cc7c1">{''}</Ring></div>
            </div>
            <ul className="legend"><li><i style={{ background: 'var(--teal)' }} />Mental Health</li><li><i style={{ background: '#4d9a91' }} />Self Care</li><li><i style={{ background: '#9cc7c1' }} />Therapy</li></ul>
          </div>
        </Card>
        <Card title={<span><small className="muted stat-k">Statistics</small>Task Progress</span>} className="span2">
          <Bars data={[[12, 8], [8, 12], [15, 5], [17, 3], [13, 7], [10, 10], [6, 14]]} max={20} h={220} stack tag={[3, 'High']} labels={['Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat', 'Sun']} color={['var(--teal)', '#cfdcd9']} />
        </Card>
      </div>
      <OverallReport />
    </>
  )
}

export function Conversation() { return <Chat /> }

const GOALS = [['Enhance Sleep Quality', '7–8 hours, lights out by 11pm'], ['Improve Stress Management', 'Two 10-minute breathing breaks a day'], ['Improve Communication Skill', 'Share one feeling with a friend each week']]
export function Goals() {
  const [pick, setPick] = useState('Improve Stress Management')
  const [own, setOwn] = useState('')
  const [mine, setMine] = useState([])
  return (
    <>
      <Card title="Set Your Goal"><p className="muted" style={{ marginTop: -8 }}>Let's set some goals together to support your mental well-being. What would you like to achieve or improve upon during your time here?</p>
        <div className="cards" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))' }} role="radiogroup">{GOALS.map(([g, d]) => <button key={g} type="button" className="card" role="radio" aria-checked={pick === g} onClick={() => setPick(g)}><span className="dot" /><span><strong>{g}</strong><small>{d}</small></span></button>)}</div>
        <button type="button" className="btn primary sm" style={{ marginTop: 14 }} onClick={() => setMine(m => [...new Set([...m, pick])])}>Submit</button>
        {!!mine.length && <p role="status" className="muted" style={{ fontSize: 14 }}>Active goals: {mine.join(', ')}</p>}
      </Card>
      <div className="g2">
        <Card title={<span><small className="muted stat-k">Community</small>Reviews</span>}>
          <div className="meter" style={{ height: 22, display: 'flex', gap: 4, background: 'none' }}><i style={{ width: '14%', background: '#9cc7c1' }} /><i style={{ width: '22%', background: '#4d9a91' }} /><i style={{ width: '64%' }} /></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, flexWrap: 'wrap', gap: 10 }}>{[['Negative', '16', 'Bad'], ['Neutral', '45', 'Normal'], ['Positive', '2,113', 'Good']].map(([l, n, f]) => { const F = FACES[f]; return <div key={l} className="stat"><small>{l}</small><b style={{ fontSize: 22, display: 'flex', gap: 6, alignItems: 'center' }}><F s={22} /> {n}</b></div> })}</div>
        </Card>
        <Card title="Current Status"><p className="muted" style={{ marginTop: -8 }}>Understanding your current status helps us provide tailored support. How would you describe your current condition of the selected options?</p>
          {[['Improve Stress Management', 32], ['Improve Communication Skills', 50]].map(([l, v]) => <Slider key={l} label={l} init={v} />)}
        </Card>
      </div>
      <div className="g2">
        <Card title={<span><small className="muted stat-k">Administration</small>Goals</span>}><Donut parts={[['Completed', 70, 'var(--teal)'], ['Inprogress', 20, '#4d9a91'], ['Pending', 10, '#9cc7c1']]} /></Card>
        <Card title="Please Write your Goal">
          <form onSubmit={e => { e.preventDefault(); if (own.trim()) { setMine(m => [...m, own.trim()]); setOwn('') } }}><div className="field"><label htmlFor="own" className="sr-only">Your goal</label><textarea id="own" placeholder="write your goal here...." value={own} onChange={e => setOwn(e.target.value)} style={{ minHeight: 90 }} /></div><button className="btn primary sm" style={{ marginTop: 10 }}>Submit</button></form>
          <h4 style={{ margin: '18px 0 10px' }}>Insights &amp; Recommendations</h4>
          <div className="li"><Photo src="3c8ff5b8.webp" alt="Jennifer" round /><div><small>31 December 25</small><b>Do 30 min meditation daily: Tips for Stress Management</b><small>Jennifer · <Link to="/resources">Read More</Link></small></div></div>
        </Card>
      </div>
    </>
  )
}
function Slider({ label, init }) {
  const [v, setV] = useState(init)
  const id = 'sl-' + label.replace(/\W+/g, '')
  return <div style={{ margin: '14px 0' }}><label htmlFor={id} style={{ fontWeight: 600, display: 'block', marginBottom: 6 }}>{label}</label><div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><input id={id} type="range" min="0" max="100" value={v} onChange={e => setV(+e.target.value)} style={{ flex: 1, accentColor: '#17615b' }} /><b className="badge open" style={{ minWidth: 48, textAlign: 'center' }}>{v}</b></div></div>
}

export function Progress() {
  const [u, setU] = useState('Annually'), [c, setC] = useState('Annually')
  return (
    <>
      <div className="g2">
        <Card title={<span><small className="muted stat-k">Statistics</small>Individual goal progress</span>}>
          <div className="list">{[['Stress', 82], ['Anxiety', 55], ['Depression', 40], ['Improve Sleep', 24]].map(([l, v]) => <div key={l}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span>{l}</span><b>{v}%</b></div><div className="meter"><i style={{ width: v + '%' }} /></div></div>)}</div>
        </Card>
        <Card title={<span><small className="muted stat-k">Statistics</small>Overall goal progress</span>}><Line series={[[20, 45, 38, 70, 55, 62]]} labels={['Jan', 'Feb', 'March', 'Apr', 'May', 'Jun']} h={210} /></Card>
      </div>
      <div className="g2">
        <Card title={<span><small className="muted stat-k">Statistics</small>Benzi Usage</span>} action={<Tabs small items={['Monthly', 'Annually']} value={u} onChange={setU} />}>
          <div className="list">{[['Jan', '12 hours', 100], ['Feb', '6.3 hours', 53], ['March', '3.2 hours', 27], ['April', '59 min', 8]].map(([m, t, v]) => <div key={m}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span>{m}</span><span className="muted">{t}</span></div><div className="meter"><i style={{ width: (u === 'Monthly' ? v * .6 : v) + '%' }} /></div></div>)}</div>
        </Card>
        <Card title={<span><small className="muted stat-k">Activity</small>Chatbot Usage</span>} action={<Tabs small items={['Monthly', 'Annually']} value={c} onChange={setC} />}>
          <Bars data={c === 'Monthly' ? [3, 5, 4, 7, 6, 8, 5] : [4, 2, 5, 3, 9, 2, 6]} h={200} labels={['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']} />
        </Card>
      </div>
      <OverallReport />
    </>
  )
}

export const APPTS = [['1', 'Dr.Rahima', '2 Jan, 2026 - 10AM', '59 min', 'Video Call'], ['2', 'Dr.Shayan', '4 Feb, 2026 - 10PM', '1 hour 30 min', 'Clinic'], ['3', 'Dr.Sabaa', '8 Jan, 2026 - 6PM', '30 min', 'Hospital'], ['4', 'Dr.Alina', '10 Mar, 2026 - 2AM', '15 min', 'Video Call'], ['5', 'Dr.Umair', '2 Jan, 2026 - 10AM', '59 min', 'Video Call'], ['6', 'Dr.Fatima', '2 Apr, 2026 - 10AM', '2 hour', 'Clinic']]
export function Appointment() {
  const st = ['Pending', 'Completed', 'Completed', 'Completed', 'Pending', 'Completed']
  return (
    <>
      <Table title="All Appointment" count={APPTS.length} action={<Link className="btn primary sm" to="/patient/doctors"><I.plus s={16} />Appointment</Link>}
        cols={['Appointment ID', 'Therapist', 'Date & Time', 'Duration', 'Location', 'Status', 'Action']}
        rows={APPTS.map((r, i) => [...r, <Badge>{st[i]}</Badge>, <span className="row-actions"><button type="button" aria-label={`Join ${r[4]} with ${r[1]}`}>{r[4] === 'Video Call' ? 'Join' : 'Directions'}</button></span>])} />
      <Pager />
      <div className="g2">
        <Card title="Video Call"><p className="muted" style={{ marginTop: -8 }}>Link generation</p><div className="li"><I.video s={22} /><div><b>Dr.Rahima · 2 Jan, 10:00 AM</b><small>meet.benzi.app/rahima-fiza</small></div><button type="button" className="btn primary sm end">Join</button></div></Card>
        <Card title="Clinic/Hospital"><p className="muted" style={{ marginTop: -8 }}>Address generation</p><div className="li"><I.pin s={22} /><div><b>Dr.Shayan · 4 Feb, 10:00 PM</b><small>DHA Hospital Phase III, Lahore</small></div><a className="btn secondary sm end" href="https://maps.google.com/?q=DHA+Hospital+Phase+III+Lahore" target="_blank" rel="noreferrer">Map</a></div></Card>
      </div>
    </>
  )
}

const DOCS = [
  ['Dr. Fatima', 'MBBS, MCPS(Psychiatry)', 5, 60, '6b78b20b.webp'], ['Dr. Shayan', 'MBBS, MCPS(Psychiatry)', 45, 160, '3c8ff5b8.webp'],
  ['Dr. Alina', 'MBBS, MCPS(Psychiatry)', 23, 93, 'fd2f915e.webp'], ['Dr. Faizan', 'MBBS, MCPS(Psychiatry)', 12, 190, 'f52e2ef1.webp'],
  ['Dr. Saba', 'MBBS, MCPS(Psychiatry)', 7, 53, '53588ac4.webp'], ['Dr. Shafay', 'MBBS, MCPS(Psychiatry)', 10, 22, '371714bf.webp'],
  ['Dr. Rahima', 'MBBS, MCPS(Psychiatry)', 1, 10, '4e6000d5.webp'], ['Dr. Umair', 'MBBS, MCPS(Psychiatry)', 1.5, 18, '77f841f4.webp'],
]
export function Doctors() {
  const [q, setQ] = useState(''), [city, setCity] = useState('Lahore'), [n, setN] = useState(6), [booked, setBooked] = useState('')
  const list = DOCS.filter(d => d[0].toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <section className="doc-hero">
        <div><h1>Find And Book the Best Doctors near you</h1><span className="badge open" style={{ background: 'rgba(255,255,255,.18)', color: '#fff' }}>50+ doctors</span>
          <form className="doc-search" onSubmit={e => e.preventDefault()}>
            <label className="sr-only" htmlFor="city">City</label><select id="city" value={city} onChange={e => setCity(e.target.value)}>{['Lahore', 'Karachi', 'Islamabad'].map(c => <option key={c}>{c}</option>)}</select>
            <button type="button" className="detect"><I.pin s={16} />Detect</button>
            <label className="sr-only" htmlFor="dq">Doctors</label><input id="dq" placeholder="Doctors" value={q} onChange={e => setQ(e.target.value)} /><button className="go">Search</button>
          </form></div>
        <Photo src="6aa7dd17.webp" alt="Smiling doctor" className="contain" />
      </section>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 14, flexWrap: 'wrap' }}>
        <div><h2 style={{ margin: 0, fontSize: 28 }}>Best Psychiatrists available for video and office consultation</h2><p className="muted" style={{ margin: '4px 0 0' }}>Also known as Mental Health Specialist · {city}</p></div>
        <Link className="btn primary sm" to="/auth">Join as Doctor</Link>
      </div>
      {booked && <p role="status" className="badge completed" style={{ justifySelf: 'start' }}>Request sent to {booked}. You’ll get a confirmation email shortly.</p>}
      <div className="g2">{list.slice(0, n).map(([name, deg, exp, rev, img]) => (
        <article className="dcard doc-card" key={name}>
          <div className="doc-head"><Photo src={img} alt={name} round /><div><h3 style={{ margin: 0 }}>{name}</h3><span className="badge open">PMDC Verified</span><small className="muted" style={{ display: 'block' }}>Psychiatrist · {deg}</small></div>
            <div className="doc-btns"><button type="button" className="btn primary sm" onClick={() => setBooked(name)}>Book Appointment</button><button type="button" className="btn secondary sm" onClick={() => setBooked(name + ' (video)')}>Video Consultation</button></div></div>
          <p className="doc-meta"><span>Wait Time : Under 15 Min</span><span>Experience : {exp} Years</span><span>Reviews : {rev}</span></p>
          <div className="chips" style={{ gap: 6 }}><span className="badge">Online video Consulting: 1500</span><span className="badge">Onsite Dha Hospital Phase III: 3000</span><span className="badge">Onsite Irshad Memorial Hospital: 2500</span></div>
        </article>))}</div>
      {!list.length && <p className="muted">No doctors match “{q}”.</p>}
      {n < list.length && <button type="button" className="btn primary sm" style={{ justifySelf: 'center' }} onClick={() => setN(n + 4)}>Load More</button>}
    </>
  )
}

export function Help() {
  const [sent, setSent] = useState(false)
  return (
    <>
      <Card title="Help & Support"><p className="eyebrow" style={{ marginTop: -10 }}>Fill the form if you have any query</p>
        {sent ? <p role="status" className="badge completed">Thanks, Fiza. Our team will reply to your email within a day.</p> :
          <form className="form-grid" onSubmit={e => { e.preventDefault(); setSent(true) }}>
            <Field label="First Name" req ph="enter your first name" /><Field label="Last Name" req ph="enter your last name" />
            <Field label="Email" req type="email" ph="enter your email" /><Field label="Phone No" req type="tel" ph="enter your phone number" />
            <div className="full"><Field label="Message" req area ph="Write your query here..." /></div>
            <div className="full"><button className="btn primary sm">Submit</button></div>
          </form>}
      </Card>
      <div className="g2">
        <Card title="Get In Touch"><p className="muted">We read every message. For anything urgent, call Rescue 1122.</p>
          <div className="list"><div className="li"><I.pin s={20} />Building No 81, G2 Johaar Town Lahore</div><div className="li"><I.mail s={20} />benzi@gmail.com</div><div className="li"><I.phone s={20} />+92 123456789</div></div></Card>
        <Card title="Give your Feedback here..."><Moods label="How was your experience with Benzi?" /></Card>
      </div>
    </>
  )
}

export function Reports() {
  const st = ['Not review', 'Reviewed', 'Half review', 'Reviewed', 'Not review', 'Half review']
  return (
    <>
      <Table title="Patient Report" count={APPTS.length}
        cols={['Report ID', 'Therapist', 'Date & Time', 'Pdf File', 'Location', 'Status', 'Action']}
        rows={APPTS.map((r, i) => [r[0], r[1], r[2], <a href="#/patient/reports" onClick={e => e.preventDefault()}>Report.pdf</a>, 'Office', <Badge>{st[i]}</Badge>, <span className="row-actions"><button type="button"><I.download s={14} /> Download</button><button type="button">Feedback</button></span>])} />
      <Pager />
      <div className="g2">
        <Card title="Task"><p className="muted" style={{ marginTop: -8 }}>Task generation</p><div className="list">{['10-minute breathing practice before bed', 'Write three things that went okay today', 'Walk outside for 20 minutes'].map((t, i) => <label key={t} className="check li"><input type="checkbox" defaultChecked={i === 0} /><span>{t}</span></label>)}</div></Card>
        <Card title="Notes"><p className="muted" style={{ marginTop: -8 }}>Guidance/Alert generation</p><div className="list"><div className="li"><I.info s={20} /><div><b>From Dr.Shayan</b><small>Sleep has improved two weeks running. Keep the screen-free hour before bed.</small></div></div><div className="li"><I.bell s={20} /><div><b>Reminder</b><small>Session with Dr.Rahima on 2 Jan, 10:00 AM.</small></div></div></div></Card>
      </div>
    </>
  )
}

export function Profile() {
  const u = getUser() || {}
  const [saved, setSaved] = useState('')
  return (
    <Card title="Patient Profile">
      <h4 className="tab-h">Personal Information</h4>
      <div className="avatar-row"><Photo alt={u.full} round /><div><h4>{u.full || 'Fiza Ahmad'}</h4><label className="btn secondary sm">Change Photo<input type="file" accept="image/*" hidden /></label></div></div>
      <form className="form-grid" onSubmit={e => { e.preventDefault(); setSaved('Profile updated.') }}>
        <div className="full"><Field label="Full Name" req ph="Your full name" value={undefined} /></div>
        <Field label="WhatsApp" req type="tel" ph="enter your phone number" /><Field label="Email" req type="email" ph={u.email || 'enter your email'} />
        <div className="full" style={{ textAlign: 'center' }}><button className="btn primary sm">Update</button></div>
      </form>
      <h4 className="tab-h" style={{ marginTop: 28 }}>Change Password</h4>
      <form className="form-grid" onSubmit={e => { e.preventDefault(); setSaved('Password changed.') }}>
        <div className="full"><Field label="Old Password" type="password" ph="••••••••••••••••" /></div>
        <Field label="New Password" type="password" ph="••••••••••••••••" /><Field label="Confirm Password" type="password" ph="••••••••••••••••" />
        <div className="full" style={{ textAlign: 'center' }}><button className="btn primary sm">Change Password</button></div>
      </form>
      {saved && <p role="status" className="badge completed">{saved}</p>}
    </Card>
  )
}
