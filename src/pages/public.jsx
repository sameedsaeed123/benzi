import { useRef, useState } from 'react'
import { I, Link, Photo, Bars, DEMO, signIn, navigate } from '../ui.jsx'

/* ---------- shared sections (used on several pages, as in Figma) ---------- */
export function TrackProgress() {
  return (
    <section className="sec wrap split">
      <div>
        <p className="eyebrow">About Us</p>
        <h2 className="h2">Track Your Progress and Celebrate Every Step of Your Journey</h2>
        <p>Our progress tracking feature allows you to monitor your mental health journey with ease. Stay motivated as you see your improvements over time and celebrate each milestone.</p>
        <Link className="btn primary sm" to="/register">Learn more</Link>
      </div>
      <div className="weekly">
        <div className="top"><div><small>8 December 2025</small><h3>Weekly Progress</h3></div>
          <div className="avs"><span><I.bell s={22} /></span><Photo src="c26bd936-face.webp" alt="Patient" round /></div></div>
        <div className="bars-hi"><Bars data={[52, 78, 72, 96, 74, 47, 85]} max={100} h={260} labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} hi={3} /></div>
      </div>
    </section>
  )
}
export function SupportShare() {
  return (
    <section className="sec wrap split">
      <Photo className="portrait" src="dbc8c885.webp" alt="Woman meditating calmly" />
      <div>
        <h2 className="h2">Support, Share, and Grow with Our Therapy</h2>
        <p>Our therapy program allows patients to feel safe and supported while choosing the right professional for their needs. You can explore therapist profiles, read reviews, and select a trusted doctor without worrying about security or privacy concerns. This transparent approach ensures you join a group where you feel comfortable, understood, and confident in your care.</p>
        <div className="vm">
          <div><h4>Our Vision</h4><p>A world where anyone can reach caring, private mental health support the moment they need it.</p></div>
          <div><h4>Our Mission</h4><p>Pair people with the right professional and an AI companion that remembers what matters to them.</p></div>
        </div>
        <Link className="btn primary sm" to="/about">Learn more</Link>
      </div>
    </section>
  )
}
const PLANS = [
  ['Basic', 100, 'Get Started'], ['Standard', 200, 'Get Started', true], ['Premium', 300, 'Get Started'],
]
const FEATS = ['Lorem ipsum dolor sit, amet', 'Amet consectetur adipisicing elit.', 'Lorem ipsum dolor sit Sed, commodi!', 'Lorem ipsum dolor sit, amet'] // copy as in Figma
// dot-spray vector on the featured card (seeded, so it renders the same every time)
const SPRAY = (() => { let x = 7; const r = () => (x = (x * 9301 + 49297) % 233280) / 233280; return Array.from({ length: 420 }, () => { const a = r() * Math.PI * 2, d = Math.pow(r(), .6) * 70; return [90 + Math.cos(a) * d * 1.3, 60 + Math.sin(a) * d, .5 + r() * 1.6, 1 - d / 80] }) })()
const Spray = () => <svg className="spray" viewBox="0 0 180 120" aria-hidden="true">{SPRAY.map(([cx, cy, rr, o], i) => <circle key={i} cx={cx} cy={cy} r={rr} fill={i % 3 ? '#ffffff' : '#cfe9e5'} opacity={Math.max(.15, o)} />)}</svg>
export function Plans({ title = 'Select a Affordable Plans for You.' }) {
  const [annual, setAnnual] = useState(false)
  return (
    <section className="sec wrap" style={{ textAlign: 'center' }}>
      <h2 className="h2">{title}</h2>
      <p className="eyebrow">Subscription</p>
      <div className="toggle2" style={{ marginTop: 18 }}><button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>Monthly</button><button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>Annual</button></div>
      <div className="plans">
        {PLANS.map(([n, p, cta, feat]) => (
          <article key={n} className={`plan ${feat ? 'feat' : ''}`}>
            {feat && <Spray />}
            <h3>{n}</h3>
            <div className="price">${annual ? p * 10 : p}</div>
            <ul>{FEATS.map((f, i) => <li key={i}><span className="tick"><I.check s={10} /></span>{f}</li>)}</ul>
            <Link className={`btn ${feat ? '' : 'white'} sm`} to="/register">{cta}<I.arrow s={16} /></Link>
          </article>
        ))}
      </div>
    </section>
  )
}
export const CTA = () => (
  <section className="sec" style={{ paddingTop: 0 }}><div className="wrap"><div className="cta"><div>
    <h2>Take The First Step To The Healthier Mind</h2><p>Begin your journey toward emotional well-being with accessible, supportive care.</p>
    <Link className="btn primary sm" to="/contact">Contact Us</Link></div></div></div></section>
)

/* ---------- pages ---------- */
const OFFER = [
  ['Natural Language Processing (NLP)', 'Capable of understanding and analyzing natural language inputs from users, including text descriptions of emotions, symptoms, and concerns related to mental health.', I.chat],
  ['Emotion Recognition', 'Utilizes algorithms to recognize and interpret emotions expressed in user inputs, allowing for empathetic and contextually appropriate responses.', I.benzi],
  ['Personalized Recommendations', 'Provides tailored suggestions, coping strategies, and resources based on individual user data, preferences, and historical interactions with the bot.', I.help],
  ['Risk Assessment', 'Employs algorithms to assess the risk levels associated with mental health issues, such as depression, anxiety, self-harm, or suicidal ideation, and offers timely guidance.', I.report],
  ['24/7 Availability', 'Accessible round-the-clock, ensuring users can seek support and assistance anytime, especially during urgent situations or outside typical office hours.', I.cal],
  ['Continuous Learning', 'Learns from user interactions, feedback, and data insights to improve response accuracy, adaptability, and the overall quality of assistance provided over time.', I.progress],
]
export function Home() {
  return (
    <>
      <div className="hero"><Photo src="aed663ba.webp" alt="People struggling with stress and anxiety, one person facing forward" /></div>
      <TrackProgress />
      <SupportShare />
      <section className="sec wrap">
        <p className="eyebrow">Services</p><h2 className="h2">Our Care Offerings</h2>
        <div className="offer">{OFFER.map(([t, d, Ic]) => (
          <article key={t}><div className="in"><div className="ic"><Ic s={26} /></div><h3>{t}</h3><p>{d}</p></div>
            <div className="go"><Link className="btn primary sm" to="/counselor">Learn more<I.arrow s={16} /></Link></div></article>))}</div>
      </section>
      <Plans />
      <CTA />
    </>
  )
}

const DOCTORS = [['Dr. Aasma', 'Psychiatrist', '6aa7dd17.webp', 4], ['Dr. Zahid', 'Counselor', '9941412a.webp', 5], ['Dr. Fatima', 'Psychologist', 'd04cc371.webp', 4]]
export function About() {
  return (
    <>
      <TrackProgress />
      <SupportShare />
      <section className="sec wrap" style={{ textAlign: 'center' }}>
        <h2 className="h2">Meet Our Doctors</h2><p className="eyebrow">Our Team</p>
        <div className="docs">{DOCTORS.map(([n, r, img, s]) => (
          <article className="doc" key={n}><Photo src={img} alt={n} /><h3>{n}</h3><p>{r}</p>
            <div aria-label={`${s} out of 5 stars`} style={{ color: '#17615b', marginTop: 6 }}>{Array.from({ length: 5 }, (_, i) => <span key={i} style={{ opacity: i < s ? 1 : .25 }}><I.star s={16} /></span>)}</div></article>))}</div>
      </section>
      <section className="sec wrap" style={{ textAlign: 'center', paddingTop: 0 }}>
        <h2 className="h2">Our Achievements</h2>
        <div className="stats">{[['1+', 'Year of Experience'], ['5+', 'Medical Specialist'], ['10+', 'Medical Specialities'], ['9+', 'Happy Patients']].map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}</div>
      </section>
    </>
  )
}

export function Counselor() {
  const how = ['Data Collection', 'Data Analysis', 'Emotion Mapping', 'Risk Screening', 'Personal Plan', 'Follow-up']
  return (
    <>
      <section className="page-hero wrap">
        <h2 className="h2" style={{ color: 'var(--ink)', fontWeight: 600 }}>Your journey begins with an initial consultation.</h2>
        <p className="eyebrow">Our Approach</p>
        <p className="muted" style={{ maxWidth: 640, margin: '0 auto' }}>You'll meet with our experienced psychiatrist to discuss your concerns and goals. Following the initial consultation, we'll conduct a thorough assessment to gain a deeper understanding of your unique needs and circumstances.</p>
      </section>
      <section className="sec wrap" style={{ textAlign: 'center' }}>
        <h2 className="h2" style={{ color: 'var(--ink)', fontWeight: 600 }}>How it Works</h2><p className="eyebrow">Our Process</p>
        <div className="steps3">{how.map((t, i) => (
          <article key={t} style={{ textAlign: 'center' }}><div className="ic" style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--mint)', display: 'grid', placeItems: 'center', margin: '0 auto 14px', color: 'var(--teal)' }}><I.report s={26} /></div>
            <h3>{t}</h3><p>The AI bot collects and analyzes patient reports, which may include textual descriptions of symptoms, feelings, and experiences provided by the patients.</p></article>))}</div>
        <Link className="btn secondary sm" to="/register" style={{ marginTop: 26 }}>See Our Benefits</Link>
      </section>
      <section className="sec wrap" style={{ textAlign: 'center', paddingTop: 0 }}>
        <h2 className="h2" style={{ color: 'var(--ink)', fontWeight: 600 }}>Explore features designed exceptional care.</h2><p className="eyebrow">Our Unique Features</p>
        <div className="steps3">{[['Risk Assessment', 'Employs algorithms to assess the risk levels associated with mental health issues, such as depression, anxiety, self-harm, or suicidal ideation.', '268089bc.webp', I.report], ['Emotion Recognition', 'Utilizes algorithms to recognize and interpret emotions expressed in user inputs, allowing for empathetic and contextually appropriate responses.', '268089bc.webp', I.benzi], ['24/7 Availability', 'Accessible round-the-clock, ensuring users can seek support and assistance anytime, especially during urgent situations or outside typical office hours.', '268089bc.webp', I.cal]].map(([t, d, bg, Ic], i) => (
          <article key={t} style={{ background: 'none', boxShadow: 'none', textAlign: 'center' }}>
            <div style={{ position: 'relative', width: 150, height: 128, margin: '0 auto 12px', display: 'grid', placeItems: 'center' }}><Photo src={bg} className="blob" /><span style={{ position: 'absolute', color: 'var(--teal)' }}><Ic s={38} /></span><b style={{ position: 'absolute', top: -6, right: 6, width: 30, height: 30, borderRadius: '50%', background: '#fff', display: 'grid', placeItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,.1)' }}>{i + 1}</b></div>
            <h3>{t}</h3><p>{d}</p></article>))}</div>
        <Link className="btn primary sm" to="/register" style={{ marginTop: 22 }}>See more</Link>
      </section>
      <section className="sec wrap split" style={{ paddingTop: 0 }}>
        <div><p className="eyebrow">Interactive Therapy Modules</p><h2 className="h2" style={{ color: 'var(--ink)', fontSize: 30 }}>Empower your mental health journey with our interactive therapy modules at Benzi.</h2>
          <p>Designed by experienced professionals, these modules offer a dynamic and engaging approach to mental well-being, allowing you to explore, learn, and practice essential skills at your own pace.</p></div>
        <div style={{ position: 'relative' }}><Photo src="bcee0fdf.webp" alt="Therapist talking with a patient" className="portrait" />
          <div className="float-pill" style={{ top: '62%' }}><I.info s={18} />Empower your mental health journey</div>
          <div className="float-pill" style={{ top: '76%', left: '-4%' }}><I.lock s={18} />Unlock the potential with Benzi.</div></div>
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="feedback"><div><p className="eyebrow" style={{ color: '#cfe6e2' }}>Feedback and Learning</p><h2>Our AI bot at Benzi goes beyond assistance</h2>
          <p>It learns and grows with you. Engage in conversations, provide feedback, and see personalized recommendations evolve based on your preferences and progress. Experience a supportive journey where your input shapes an AI companion dedicated to enhancing your mental well-being.</p></div>
          <Photo src="1da1f6f8.webp" alt="Robotic hand holding a glowing brain" className="contain" /></div>
      </section>
    </>
  )
}

// Figma layout: three staggered columns, image cards with a date chip and a title bar
const RES_COLS = [
  [['12 January 25', 'Managing Anxiety and Stress', '6b3d8e32.webp'], ['09 January 25', 'Setting and Achieving Goals', '408d9e5e.webp']],
  [['23 January 25', 'Building Resilience and Coping Skills', null], ['12 February 25', 'Managing Anxiety and Stress', '6b3d8e32.webp']],
  [['12 January 25', 'Improving Communication and Relationships', '8692e747.webp'], ['15 February 25', 'Practicing Self-Care and Wellness', '5e42cc33.webp']],
]
const ResCard = ([d, t, img]) => img
  ? <a className="rcard" href="#/register" key={t + d}><Photo src={img} alt="" /><time>{d}</time><b>{t}</b></a>
  : <article className="rcard text" key={t + d}><time>{d}</time><h3>{t}</h3><p>Discover practical tools and exercises to enhance resilience and cope with stress, anxiety, and life's challenges. Explore relaxation techniques, mindfulness practices, and stress management strategies.</p></article>
export function Resources() {
  const [more, setMore] = useState(false)
  return (
    <section className="sec wrap" style={{ textAlign: 'center' }}>
      <h2 className="h2" style={{ color: 'var(--ink)', fontWeight: 600 }}>Empower Yourself with Practical Strategies &amp; Support</h2><p className="eyebrow">Self-Help Resources</p>
      <div className="rgrid">{RES_COLS.map((col, i) => <div key={i} className="rcol">{(more ? [...col, ...col] : col).map(ResCard)}</div>)}</div>
      {!more && <button type="button" className="btn primary sm" style={{ marginTop: 28 }} onClick={() => setMore(true)}>See More</button>}
    </section>
  )
}

export const Subscription = () => <><Plans /><CTA /></>

const FAQS = [
  ['How long will each therapy session last?', 'Therapy sessions typically last between 45 to 60 minutes, although the duration may vary depending on your specific needs and the treatment modality being used.'],
  ['Are walk-in appointments available?', 'We recommend booking ahead so your therapist can prepare, but same-day slots are often open. Check the Doctors page for live availability.'],
  ['Do you accept insurance?', 'Several partner clinics accept major insurers. Your doctor’s profile lists what they accept before you book.'],
  ['Do you offer telemedicine or appointment?', 'Yes. You can choose a video consultation or an in-person visit when you book.'],
  ['Is parking available on-site for patients/visitors?', 'Our Johar Town office has free visitor parking. Partner hospitals list parking on their profile.'],
  ['How can i make a appointment in advance?', 'Open Doctors, pick a therapist, and choose a time up to 30 days ahead. You’ll get an email and SMS reminder.'],
]
export function Faqs() {
  const [sent, setSent] = useState(false)
  return (
    <section className="sec wrap">
      <div style={{ textAlign: 'center' }}><h2 className="h2" style={{ color: 'var(--ink)' }}>Frequently Asked Questions</h2><p><Link to="/contact">Click here</Link> for more information</p></div>
      <div className="faq">
        <div>{FAQS.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}<I.chev s={18} /></summary><p>{a}</p></details>)}</div>
        <div className="ask"><Photo src="2f223056.webp" alt="Benzi robot" className="contain" /><h3>Any Question?</h3><p>You can ask anything you want to know.</p>
          {sent ? <p role="status" style={{ color: '#fff', fontWeight: 600 }}>Thanks! We’ll reply by email within a day.</p>
            : <form onSubmit={e => { e.preventDefault(); setSent(true) }}><label htmlFor="ask" className="sr-only">Let me know</label><input id="ask" required placeholder="Let me know" /><button className="btn white sm">Sent</button></form>}</div>
      </div>
    </section>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <section className="sec wrap">
      <div className="contact-g">
        <div className="info-card"><h2 style={{ margin: 0, fontSize: 30 }}>Get In Touch</h2><p>We usually reply within one working day. For anything urgent, please call Rescue 1122.</p>
          <div><I.pin s={20} />Building No 81, G2 Johaar Town Lahore</div><div><I.mail s={20} /><a style={{ color: '#fff' }} href="mailto:benzi@gmail.com">benzi@gmail.com</a></div><div><I.phone s={20} /><a style={{ color: '#fff' }} href="tel:+92123456789">+92 123456789</a></div></div>
        <form className="form-card" onSubmit={e => { e.preventDefault(); setSent(true) }}>
          <p className="eyebrow">Contact Form</p><h2 style={{ margin: '0 0 18px', fontSize: 28 }}>Fill Out the Form</h2>
          <div className="field" style={{ marginBottom: 16 }}><label htmlFor="c-n">Name*</label><input id="c-n" required placeholder="First Name" /></div>
          <div className="grid2"><div className="field"><label htmlFor="c-p">Number*</label><input id="c-p" type="tel" required placeholder="+92 123456789" /></div><div className="field"><label htmlFor="c-e">Email*</label><input id="c-e" type="email" required placeholder="email@example.com" /></div></div>
          <div className="field" style={{ marginBottom: 18 }}><label htmlFor="c-m">Message</label><textarea id="c-m" placeholder="How can we help?" /></div>
          {sent ? <p role="status" className="badge completed">Message sent. We’ll be in touch soon.</p> : <button className="btn primary">Submit</button>}
        </form>
      </div>
    </section>
  )
}

/* ---------- auth ---------- */
export function Auth() {
  return (
    <section className="auth" style={{ textAlign: 'center' }}>
      <span className="logo" role="img" aria-label="Benzi" style={{ width: 240, height: 60, margin: '0 auto 14px' }} />
      <p className="muted" style={{ maxWidth: 520, margin: '0 auto 36px' }}>Empowering mental wellness through personalized care and evidence-based therapies. Take the first step towards a brighter future with us.</p>
      <div className="roles">
        <article className="role"><Photo src="713d3eac.webp" alt="Therapist" round /><h2>Register As Therapist</h2><p>It’s free to join, just add your portfolio, your website and all your social media links. Now let’s find you some work.</p>
          <div style={{ display: 'flex', gap: 10 }}><button type="button" className="btn primary sm" onClick={() => signIn(DEMO.therapist) || navigate('/therapist/setup')}>Register Now</button><Link className="btn secondary sm" to="/login?as=therapist">Login</Link></div></article>
        <article className="role"><Photo src="12cd7a57.webp" alt="Patient" round /><h2>Register As User</h2><p>Find a therapist near you or leave a review for a therapist you found on Benzi.</p>
          <div style={{ display: 'flex', gap: 10 }}><Link className="btn primary sm" to="/register">Register Now</Link><Link className="btn secondary sm" to="/login">Login</Link></div></article>
      </div>
    </section>
  )
}

export function Login() {
  const pre = (location.hash.match(/as=(\w+)/) || [])[1]
  const [role, setRole] = useState(DEMO[pre] ? pre : 'patient')
  const [email, setEmail] = useState(DEMO[role].email)
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const pick = r => { setRole(r); setEmail(DEMO[r].email); setErr('') }
  const submit = e => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setErr('Enter an email like name@example.com.')
    if (pw.length < 4) return setErr('Enter your password (demo: any 4+ characters).')
    signIn({ ...DEMO[role], email })
  }
  return (
    <section className="auth split">
      <div className="hide-sm"><span className="logo" role="img" aria-label="Benzi" style={{ width: 200, height: 50 }} />
        <p className="muted">Empowering mental wellness through personalized care and evidence-based therapies. Take the first step towards a brighter future with us.</p>
        <p style={{ fontSize: 26, fontWeight: 500, lineHeight: 1.2 }}>If you don’t have an account<br />you can <Link to="/register">Register here!</Link></p>
        <Photo src="2f223056.webp" alt="Benzi robot" className="contain robot" /></div>
      <form className="auth-card" onSubmit={submit} noValidate>
        <h1>Welcome back</h1><p className="lede">Login here</p>
        <div className="role-pick tabs" role="tablist" aria-label="Sign in as">{['patient', 'therapist', 'admin'].map(r => <button key={r} type="button" role="tab" aria-selected={role === r} onClick={() => pick(r)}>{r[0].toUpperCase() + r.slice(1)}</button>)}</div>
        <div className="field" style={{ marginBottom: 16 }}><label htmlFor="l-e">Username or Email Address*</label><input id="l-e" type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} placeholder="info@gmail.com" /></div>
        <PwField id="l-p" label="Password*" value={pw} onChange={setPw} ac="current-password" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '4px 0 14px', fontSize: 14 }}><label className="check" style={{ fontSize: 14 }}><input type="checkbox" defaultChecked /><span>Remember me</span></label><Link to="/forgot">Forgot password?</Link></div>
        {err && <p role="alert" style={{ color: 'var(--error)', margin: '0 0 10px', fontSize: 14 }}>{err}</p>}
        <button className="btn primary">Login<I.arrow s={18} /></button>
        <p style={{ textAlign: 'center', margin: '16px 0 0', fontSize: 14 }}>Don’t have an account? <Link to="/register">Sign Up</Link></p>
        <p className="muted" style={{ textAlign: 'center', fontSize: 12.5, margin: '10px 0 0' }}>Demo: any password with 4+ characters.</p>
      </form>
    </section>
  )
}
function PwField({ id, label, value, onChange, ac, ph = '••••••••••••' }) {
  const [show, setShow] = useState(false)
  return <div className="field" style={{ marginBottom: 16 }}><label htmlFor={id}>{label}</label><div className="pw"><input id={id} type={show ? 'text' : 'password'} autoComplete={ac} value={value} onChange={e => onChange(e.target.value)} placeholder={ph} /><button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}><I.eye /></button></div></div>
}

export function Forgot() {
  const [step, setStep] = useState(0)
  const [email, setEmail] = useState('fiza@gmail.com')
  const [code, setCode] = useState(Array(6).fill(''))
  const [p1, setP1] = useState(''), [p2, setP2] = useState('')
  const [err, setErr] = useState('')
  const refs = useRef([])
  const masked = email.replace(/^(..)[^@]*/, '$1************')
  const onCode = (i, v) => {
    const d = v.replace(/\D/g, '')
    if (d.length > 1) { const a = d.slice(0, 6).split(''); setCode([...a, ...Array(6 - a.length).fill('')]); refs.current[Math.min(5, a.length)]?.focus(); return }
    const n = [...code]; n[i] = d; setCode(n); if (d && i < 5) refs.current[i + 1]?.focus()
  }
  const steps = ['Email', 'Verify', 'Reset']
  return (
    <section className="auth">
      <div className="stepper">{steps.map((s, i) => <span key={s} className={i <= step ? 'on' : ''}><i>{i < step ? <I.check s={16} /> : i + 1}</i>{s}</span>)}</div>
      {step === 0 && <form className="auth-card" style={{ textAlign: 'center' }} onSubmit={e => { e.preventDefault(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setErr('Enter a valid email address.'); setErr(''); setStep(1) }}>
        <div className="key-ic"><I.key s={26} /></div><h1>Forgot Password?</h1><p className="lede">No worries! Enter your email and we'll send you a verification code to reset your password</p>
        <div className="field" style={{ textAlign: 'left' }}><label htmlFor="fp-e">Email Address</label><input id="fp-e" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" /></div>
        {err && <p role="alert" style={{ color: 'var(--error)', fontSize: 14 }}>{err}</p>}
        <button className="btn primary">Send Verification Code<I.arrow s={18} /></button>
        <p style={{ fontSize: 14, marginTop: 16 }}>Remember your password? <Link to="/login">Back to login</Link></p></form>}
      {step === 1 && <form className="auth-card" style={{ textAlign: 'center' }} onSubmit={e => { e.preventDefault(); if (code.join('').length < 6) return setErr('Enter all 6 digits.'); setErr(''); setStep(2) }}>
        <div className="key-ic"><I.lock s={26} /></div><h1>Enter Verification Code</h1><p className="lede">We've sent a 6-digit verification code to<br /><b>{masked}</b><br />Copy the code from your email and paste it below</p>
        <div className="otp">{code.map((c, i) => <input key={i} ref={el => refs.current[i] = el} inputMode="numeric" autoComplete={i === 0 ? 'one-time-code' : 'off'} aria-label={`Digit ${i + 1}`} value={c} onChange={e => onCode(i, e.target.value)} onKeyDown={e => e.key === 'Backspace' && !c && i && refs.current[i - 1]?.focus()} />)}</div>
        {err && <p role="alert" style={{ color: 'var(--error)', fontSize: 14 }}>{err}</p>}
        <button className="btn primary" disabled={code.join('').length < 6}>Verify &amp; Continue<I.arrow s={18} /></button>
        <p className="muted" style={{ fontSize: 13, marginTop: 14 }}>Resend code in 46s</p>
        <button type="button" className="btn ghost sm" onClick={() => setStep(0)}>← Change email address</button></form>}
      {step === 2 && <form className="auth-card" style={{ textAlign: 'center' }} onSubmit={e => { e.preventDefault(); if (p1.length < 8) return setErr('Use at least 8 characters.'); if (p1 !== p2) return setErr('Passwords don’t match.'); navigate('/login') }}>
        <div className="key-ic"><I.lock s={26} /></div><h1>Create New Password</h1><p className="lede">Your identity has been verified. Set your new password below.</p>
        <div style={{ textAlign: 'left' }}><PwField id="np1" label="New Password" value={p1} onChange={setP1} ac="new-password" ph="Minimum 8 characters" /><PwField id="np2" label="Confirm Password" value={p2} onChange={setP2} ac="new-password" ph="Re-enter your password" /></div>
        {err && <p role="alert" style={{ color: 'var(--error)', fontSize: 14 }}>{err}</p>}
        <button className="btn primary">Reset Password<I.arrow s={18} /></button></form>}
    </section>
  )
}
