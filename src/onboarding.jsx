import { useEffect, useRef, useState } from 'react'
import { I, DEMO, signIn, navigate, Link } from './ui.jsx'

/* shortcut: answers live in localStorage and the AI reply is scripted; wire to real auth + chat API before shipping. */
export const OKEY = 'benzi-onboarding:v1'
const STEPS = ['Create account', 'About you', 'What brings you here', 'How you’ve been feeling', 'Your support', 'How Benzi talks with you', 'Safety check', 'Review & start']
export const blank = { step: 0, done: false, first: '', last: '', email: '', phone: '', pw: '', pw2: '', terms: false, nick: '', age: '', gName: '', gContact: '', pronouns: '', topics: [], topicNote: '', freq: '', impact: 0, support: '', meds: '', helped: '', style: '', checkin: '', lang: 'English', safety: '', extra: '', consent: false }
export const loadAnswers = () => ({ ...blank, ...JSON.parse(localStorage.getItem(OKEY) || '{}') })
const isTeen = S => S.age === '13–17'
export const nameOf = S => S.nick || S.first || 'Fiza'

/* demo answers so the chat can be shown without filling the wizard */
export const DEMO_ANSWERS = { ...blank, done: true, first: 'Fiza', last: 'Ahmad', email: 'fiza@gmail.com', age: '18–24', pronouns: 'she/her', topics: ['Anxiety & worry', 'Sleep', 'School or work pressure'], topicNote: 'Exams start in three weeks and I can’t switch my brain off at night.', freq: 'More than half the days', impact: 7, support: 'Friends or family', meds: 'No', helped: 'Journaling, long walks', style: 'A mix of both', checkin: 'Evening', lang: 'English', safety: 'No', consent: true }

export function context(S) {
  return { name: nameOf(S), age: S.age, pronouns: S.pronouns, guardian: isTeen(S) ? { name: S.gName, contact: S.gContact } : null, topics: S.topics, inOwnWords: S.topicNote, lastTwoWeeks: S.freq, impact: S.impact || null, support: S.support, medication: S.meds, helped: S.helped, style: S.style || 'A mix of both', checkins: S.checkin, language: S.lang, safety: S.safety, extra: S.extra }
}

function Field({ S, set, errors, k, label, type = 'text', ph = '', hint = '', ac, opt }) {
  const [show, setShow] = useState(false)
  const e = errors[k]
  const input = <input id={'f-' + k} name={k} type={type === 'password' && show ? 'text' : type} value={S[k]} placeholder={ph} autoComplete={ac} aria-invalid={e ? true : undefined} aria-describedby={'h-' + k} onChange={ev => set(k, ev.target.value)} />
  return (
    <div className={`field ${e ? 'err' : ''}`}>
      <label htmlFor={'f-' + k}>{label}{opt && <span style={{ color: 'var(--muted)', fontWeight: 400 }}> (optional)</span>}</label>
      {type === 'password' ? <div className="pw">{input}<button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}><I.eye /></button></div> : input}
      <div className="hint" id={'h-' + k}>{e || hint}</div>
    </div>
  )
}

export default function Onboarding() {
  const [S, setS] = useState(loadAnswers)
  const [errors, setErrors] = useState({})
  const [handoff, setHandoff] = useState(-1)
  const h1 = useRef(null)
  useEffect(() => { localStorage.setItem(OKEY, JSON.stringify({ ...S, pw: '', pw2: '' })) }, [S]) // never persist passwords
  const set = (k, v) => { setS(s => ({ ...s, [k]: v })); if (errors[k]) setErrors(({ [k]: _, ...rest }) => rest) }
  const go = n => { setS(s => ({ ...s, step: n })); setErrors({}); window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(() => h1.current?.focus({ preventScroll: true }), 50) }

  const F = p => <Field S={S} set={set} errors={errors} {...p} />
  const chips = (k, list, multi) => (
    <div className="chips" role={multi ? 'group' : 'radiogroup'}>
      {list.map(v => {
        const on = multi ? S[k].includes(v) : S[k] === v
        return <button key={v} type="button" className="chip" {...(multi ? { 'aria-pressed': on } : { role: 'radio', 'aria-checked': on })}
          onClick={() => multi ? set(k, on ? S[k].filter(x => x !== v) : [...S[k], v]) : set(k, on && k !== 'lang' ? '' : v)}><I.check s={16} />{v}</button>
      })}
    </div>
  )
  const cards = (k, list, one) => (
    <div className={`cards ${one ? 'one' : ''}`} role="radiogroup">
      {list.map(([v, d]) => <button key={v} type="button" className="card" role="radio" aria-checked={S[k] === v} onClick={() => set(k, v)}><span className="dot" /><span><strong>{v}</strong>{d && <small>{d}</small>}</span></button>)}
    </div>
  )
  const q = (label, sub, inner, err) => (
    <fieldset className="q"><legend>{label}</legend>{sub && <p className="sub">{sub}</p>}{inner}{err && <p className="hint" style={{ color: 'var(--error)', fontSize: 13, marginTop: 8 }}>{err}</p>}</fieldset>
  )
  const area = (k, ph, max, label) => (
    <div className="field"><label htmlFor={'f-' + k} className="sr-only">{label}</label><textarea id={'f-' + k} maxLength={max} placeholder={ph} value={S[k]} onChange={e => set(k, e.target.value)} /><div className="counter">{S[k].length} / {max}</div></div>
  )
  const check = (k, text) => (
    <label className={`check ${errors[k] ? 'err' : ''}`}><input type="checkbox" checked={S[k]} onChange={e => set(k, e.target.checked)} /><span>{text}{errors[k] && <><br /><span style={{ color: 'var(--error)', fontSize: 13 }}>{errors[k]}</span></>}</span></label>
  )
  const google = () => { setS(s => ({ ...s, first: s.first || 'Fiza', last: s.last || 'Ahmad', email: s.email || 'fiza@gmail.com', pw: 'oauth-google-1', pw2: 'oauth-google-1', terms: true, step: 1 })); setErrors({}) }

  const SCREENS = [
    () => ({
      h: 'Let’s create your private space', lede: 'Takes about 3 minutes. Skip anything that doesn’t feel right; you can change it later.', primary: 'Create account',
      body: <>
        <button type="button" className="google" onClick={google}><I.google />Continue with Google</button><div className="or">or sign up with email</div>
        <div className="grid2">
          {F({ k: 'first', label: 'First name', ac: 'given-name', ph: 'Enter your first name' })}{F({ k: 'last', label: 'Last name', ac: 'family-name', ph: 'Enter your last name' })}
          {F({ k: 'email', label: 'Email', type: 'email', ac: 'email', ph: 'name@example.com', hint: 'We’ll send a code to confirm it’s you.' })}{F({ k: 'phone', label: 'Phone', type: 'tel', ac: 'tel', ph: '+92 300 1234567', hint: 'For appointment reminders only.', opt: true })}
          {F({ k: 'pw', label: 'Password', type: 'password', ac: 'new-password', hint: 'At least 8 characters, with a number.' })}{F({ k: 'pw2', label: 'Confirm password', type: 'password', ac: 'new-password' })}
        </div>
        {check('terms', <>I agree to the <a href="#/register">Terms &amp; Conditions</a> and <a href="#/register">Privacy Policy</a>.</>)}
      </>,
      left: <Link to="/login" style={{ fontWeight: 500 }}>Already have an account? Log in</Link>,
      validate() { const e = {}; if (!S.first.trim()) e.first = 'Enter your first name.'; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(S.email)) e.email = 'Enter an email like name@example.com.'; if (S.pw.length < 8 || !/\d/.test(S.pw)) e.pw = 'Use at least 8 characters, including a number.'; if (S.pw2 !== S.pw || !S.pw2) e.pw2 = 'Passwords don’t match yet.'; if (!S.terms) e.terms = 'Please accept the terms to continue.'; return e },
    }),
    () => ({
      h: 'First, a little about you', lede: 'This helps Benzi speak to you the right way. Nothing here is shared without your permission.',
      body: <>
        <div style={{ maxWidth: 340, marginBottom: 28 }}>{F({ k: 'nick', label: 'What should Benzi call you?', ph: S.first || 'A nickname is fine', hint: 'A nickname is fine.' })}</div>
        {q('How old are you?', 'Benzi adapts its language and safety steps to your age.', <>{chips('age', ['13–17', '18–24', '25–34', '35–49', '50+'])}
          {isTeen(S) && <div className="note"><h3><I.info s={22} />Because you’re under 18, we’ll also need a parent or guardian.</h3><p>They can book appointments and get safety alerts. They will never see what you write to Benzi.</p><div className="grid2">{F({ k: 'gName', label: 'Guardian’s name', ac: 'off' })}{F({ k: 'gContact', label: 'Guardian’s email or phone' })}</div></div>}</>, errors.age)}
        {q('Pronouns', 'Optional', chips('pronouns', ['she/her', 'he/him', 'they/them', 'Prefer not to say']))}
      </>,
      validate() { const e = {}; if (!S.age) e.age = 'Choose an age range so Benzi can keep you safe.'; if (isTeen(S)) { if (!S.gName.trim()) e.gName = 'Add a guardian’s name.'; if (!S.gContact.trim()) e.gContact = 'Add an email or phone number.' } return e },
    }),
    () => ({
      h: 'What’s been on your mind lately?', lede: 'Pick as many as fit. Benzi uses this to know where to start, not to label you.', optional: true,
      body: <>{q(<span className="sr-only">Topics</span>, '', chips('topics', ['Anxiety & worry', 'Low mood', 'Stress', 'Sleep', 'School or work pressure', 'Relationships', 'Family', 'Loneliness', 'Self-esteem', 'Grief or loss', 'Anger', 'Body image', 'Something else'], true))}
        {q('Want to put it in your own words?', 'Optional. One sentence is plenty.', area('topicNote', 'e.g. Exams start in three weeks and I can’t switch my brain off at night.', 300, 'In your own words'))}</>,
    }),
    () => ({
      h: 'How have the last two weeks felt?', lede: 'There are no right answers. This gives Benzi a starting point it can check in on over time.', optional: true,
      body: <>{q('How often have you felt down, anxious or on edge?', '', cards('freq', [['Not at all', ''], ['A few days', ''], ['More than half the days', ''], ['Nearly every day', '']]))}
        {q('How much is it getting in the way of daily life?', 'School, work, sleep, friends: anything that matters to you.', <><div className="scale" role="radiogroup" aria-label="Impact from 1 to 10">{Array.from({ length: 10 }, (_, i) => <button key={i} type="button" role="radio" aria-checked={S.impact === i + 1} onClick={() => set('impact', i + 1)}>{i + 1}</button>)}</div><div className="scale-ends"><span>Barely</span><span>A lot</span></div></>)}</>,
    }),
    () => ({
      h: 'Who’s in your corner?', lede: 'Knowing what you’ve tried helps Benzi avoid repeating advice that didn’t work.', optional: true,
      body: <>{q('Have you talked to anyone about this before?', '', cards('support', [['Not yet', 'This is my first step'], ['A therapist or counsellor', 'Now or in the past'], ['A doctor', 'GP, psychiatrist or other'], ['Friends or family', 'People I trust']]))}
        {q('Are you taking medication for your mental health?', 'Benzi won’t give medical advice; this just adds context for your care team.', chips('meds', ['No', 'Yes', 'Prefer not to say']))}
        {q('What has helped, even a little?', 'Optional', area('helped', 'e.g. Journaling, long walks, talking to my sister', 200, 'What has helped'))}</>,
    }),
    () => ({
      h: 'How should Benzi talk with you?', lede: 'You can change this any time from your profile, or just tell Benzi mid-conversation.', optional: true,
      body: <>{q('When you open up, what helps most?', '', cards('style', [['A gentle listener', 'Lets me talk things through without jumping to advice.'], ['A practical coach', 'Gives me small, concrete steps to try.'], ['A mix of both', 'Listens first, then offers ideas when I’m ready.']], true))}
        {q('When should Benzi check in?', '', chips('checkin', ['Morning', 'Afternoon', 'Evening', 'No reminders']))}
        {q('Preferred language', '', chips('lang', ['English', 'Urdu', 'Roman Urdu']))}</>,
    }),
    () => {
      const yes = S.safety.startsWith('Yes')
      return {
        h: 'One important question', lede: 'We ask everyone this. Your answer helps Benzi keep you safe, and it stays private.',
        body: <>{q('In the past two weeks, have you had thoughts of hurting yourself, or that you’d be better off not here?', '', cards('safety', [['No', ''], ['Sometimes', ''], ['Yes, I’m having these thoughts now', ''], ['I’d rather not say', '']], true), errors.safety)}
          <section className={`crisis ${yes ? 'urgent' : ''}`} aria-labelledby="crisis-h">
            <h3 id="crisis-h">{yes ? 'Please reach out to someone right now' : S.safety === 'Sometimes' ? 'Thank you for telling us. You don’t have to carry this alone.' : 'If you ever feel unsafe'}</h3>
            <p>Benzi isn’t an emergency service. {yes ? 'Talk to a person now, and if you can, tell someone near you.' : 'These lines are free and open around the clock.'}{isTeen(S) && S.safety && S.safety !== 'No' && S.safety !== 'I’d rather not say' ? ' We’ll also let your guardian know you may need support.' : ''}</p>
            <div className="lines"><a href="tel:1122"><I.phone s={18} />Rescue 1122</a><a href="tel:03117786264"><I.phone s={18} />Umang helpline 0311 7786264</a></div>
          </section></>,
        validate() { return S.safety ? {} : { safety: 'Choose the answer that fits best. “I’d rather not say” is okay too.' } },
      }
    },
    () => ({
      h: 'Here’s what Benzi will know', lede: 'Check it over. Edit anything, or add context in your own words before your first conversation.', primary: 'Start my first conversation',
      body: <>
        <dl className="summary">{[
          ['About you', [nameOf(S), S.age, S.pronouns].filter(Boolean).join(' · '), 1],
          ...(isTeen(S) ? [['Guardian', [S.gName, S.gContact].filter(Boolean).join(' · '), 1]] : []),
          ['On your mind', [S.topics.join(', '), S.topicNote && `“${S.topicNote}”`].filter(Boolean).join(' — '), 2],
          ['Last two weeks', [S.freq, S.impact && `impact ${S.impact}/10`].filter(Boolean).join(' · '), 3],
          ['Support', [S.support, S.meds && `medication: ${S.meds.toLowerCase()}`, S.helped && `helped: ${S.helped}`].filter(Boolean).join(' · '), 4],
          ['How Benzi talks', [S.style, S.checkin && `${S.checkin.toLowerCase()} check-ins`, S.lang].filter(Boolean).join(' · '), 5],
          ['Safety', S.safety, 6],
        ].map(([l, v, i]) => <div className="row" key={l}><dt>{l}</dt><dd>{v || <span className="empty">Skipped</span>}</dd><button type="button" onClick={() => go(i)} aria-label={'Edit ' + l}>Edit</button></div>)}</dl>
        {q('Anything else Benzi should know?', 'Things you’d like to talk about, or avoid for now.', area('extra', 'e.g. I’d rather not talk about my family yet. Sleep is the biggest thing right now.', 500, 'Anything else'))}
        {check('consent', 'Use these answers to personalise my conversations. I can view or delete them any time in Profile.')}
      </>,
      validate() { return S.consent ? {} : { consent: 'Tick this so Benzi can use your answers, or go back and skip them.' } },
    }),
  ]

  const submit = e => {
    e.preventDefault()
    const sc = SCREENS[S.step](), errs = sc.validate ? sc.validate() : {}
    setErrors(errs)
    if (Object.keys(errs).length) { setTimeout(() => document.querySelector('[aria-invalid="true"], .err input, .err')?.focus?.(), 0); return }
    if (S.step < 7) return go(S.step + 1)
    // handoff → chat
    const fast = matchMedia('(prefers-reduced-motion:reduce)').matches
    setHandoff(0); window.scrollTo(0, 0)
    ;[1, 2, 3].forEach(n => setTimeout(() => setHandoff(n), fast ? 0 : 500 + n * 650))
    setTimeout(() => {
      setS(s => ({ ...s, done: true }))
      signIn({ ...DEMO.patient, name: nameOf(S), full: `${S.first} ${S.last}`.trim(), email: S.email })
      navigate('/patient/conversation?fresh=1')
    }, fast ? 200 : 2800)
  }

  if (handoff >= 0) {
    const items = ['Saving your answers', 'Tuning Benzi to how you like to talk', 'Preparing your first conversation']
    return (
      <main className="wiz"><div className="handoff"><div><div className="pulse"><I.check s={36} /></div><h1>Setting up your space, {nameOf(S)}</h1><p>This only takes a moment.</p>
        <ul className="checklist">{items.map((t, n) => <li key={t} className={n < handoff ? 'on' : ''}><I.check s={16} />{t}</li>)}</ul></div></div></main>
    )
  }

  const i = S.step, sc = SCREENS[i]()
  return (
    <main className="wiz">
      <div className="shell">
        <aside className="rail"><div><h2>Set up your space</h2><p>A few questions so Benzi can understand you from the first message.</p>
          <ol className="steps">{STEPS.map((s, n) => <li key={s}><button type="button" aria-current={n === i ? 'step' : undefined} data-done={n < i || undefined} data-todo={n > i || undefined} tabIndex={n > i ? -1 : undefined} onClick={() => n < i && go(n)}><span className="mark">{n < i ? <I.check s={16} /> : n + 1}</span><span>{s}</span></button></li>)}</ol></div>
          <div className="private"><I.lock /><span>Private by default. Only you and your care team can see your answers.</span></div></aside>
        <section className="content">
          <div className="progress"><div className="track" role="progressbar" aria-valuemin={1} aria-valuemax={8} aria-valuenow={i + 1} aria-label="Setup progress"><i style={{ width: `${(i + 1) / 8 * 100}%` }} /></div><b>Step {i + 1} of 8</b></div>
          <form className="pane" noValidate onSubmit={submit}>
            <h1 tabIndex={-1} ref={h1}>{sc.h}</h1><p className="lede">{sc.lede}</p>{sc.body}
            <div className="actions">{sc.left || (i > 0 && <button type="button" className="btn secondary" onClick={() => go(i - 1)}>Back</button>)}<span className="spacer" />
              {i > 0 && <span className="saved"><I.check s={16} />Saved</span>}{sc.optional && <button type="button" className="btn ghost" onClick={() => go(i + 1)}>Skip for now</button>}
              <button type="submit" className="btn primary">{sc.primary || 'Continue'}<I.arrow s={18} /></button></div>
          </form>
        </section>
      </div>
    </main>
  )
}

/* ---------- AI chat (patient Conversations) ---------- */
function opener(c) {
  const bits = []
  if (c.inOwnWords) bits.push(`you said “${c.inOwnWords.replace(/\.$/, '')}”`)
  else if (c.topics.length) bits.push(`${c.topics.slice(0, 2).join(' and ').toLowerCase()} ${c.topics.length > 1 ? 'have' : 'has'} been on your mind`)
  if (c.impact >= 7) bits.push('it’s been getting in the way quite a lot')
  const lead = bits.length ? `From your setup, ${bits.join(', and ')}. ` : ''
  const style = c.style === 'A practical coach' ? 'We can work out one small thing to try tonight.' : c.style === 'A gentle listener' ? 'There’s no rush, and you lead.' : 'I’ll listen first, and we can look at ideas whenever you’re ready.'
  return `Hi ${c.name}, I’m really glad you’re here. ${lead}${style} Where would you like to start?`
}
const quick = c => { const q = []; if (c.topics.includes('Sleep')) q.push('What’s keeping me up'); if (c.topics.length) q.push(c.topics[0]); q.push('Something else'); return [...new Set(q)].slice(0, 3) }

const HI = 'Hi there! I’m here to help. It’s great that you reached out. Let’s start by exploring what’s been on your mind. Can you tell me more about what’s been causing you to feel overwhelmed?'
// demo history, as in the Figma conversation screen
const HISTORY = [
  ['Today', 'Exam stress and sleep', [['me', 'Hey there!'], ['ai', HI], ['me', 'Exams start in three weeks and I can’t switch my brain off at night.'], ['ai', 'That sounds exhausting. A racing mind at night is really common before exams. Would it help to try a short wind-down routine tonight, or talk first about what worries you most?']]],
  ['Yesterday', 'Feeling overwhelmed at school', [['me', 'Hey there!'], ['ai', HI], ['me', 'Too many assignments at once.'], ['ai', 'Let’s break it down together. Which one is due first?']]],
  ['Yesterday', 'Breathing exercise', [['me', 'Can you guide me through breathing?'], ['ai', 'Of course. Breathe in for 4, hold for 4, and out for 6. Let’s do five rounds together.']]],
  ['Yesterday', 'Talking to my parents', [['me', 'How do I tell my parents I’m struggling?'], ['ai', 'Starting small helps. Would you like to plan the first sentence together?']]],
  ['Previous', 'Morning motivation', [['me', 'I can’t get out of bed in the morning.'], ['ai', 'Thank you for sharing that. What does a typical morning look like for you right now?']]],
  ['Previous', 'Journaling prompts', [['me', 'Give me a journaling prompt.'], ['ai', 'Try this: “One thing that went okay today, and why.”']]],
  ['Previous', 'Weekly check-in', [['me', 'Weekly check-in'], ['ai', 'How would you rate this week from 1 to 10, and what made it that number?']]],
]
const reply = t => `Thank you for telling me. Let’s take it slowly. When you think about “${t}”, what’s the part that feels heaviest right now?`

export function Chat() {
  const S0 = loadAnswers()
  const S = S0.done ? S0 : DEMO_ANSWERS // show a personalised demo if the wizard was skipped
  const c = context(S), unsafe = c.safety?.startsWith('Yes')
  const fresh = location.hash.includes('fresh=1')
  const crisis = ['ai', `Before anything else, ${c.name}: you told me you’re having thoughts of hurting yourself right now. Please call Rescue 1122 or the Umang helpline (0311 7786264) and stay with someone you trust. I’m here too, and I’m not going anywhere.`]
  const [chats, setChats] = useState(() => fresh ? [['Today', 'Getting started', []], ...HISTORY.slice(1)] : HISTORY)
  const [cur, setCur] = useState(0)
  const [typing, setTyping] = useState(fresh)
  const [qr, setQr] = useState([])
  const [text, setText] = useState('')
  const [q, setQ] = useState('')
  const [showSide, setShowSide] = useState(false)
  const [listening, setListening] = useState(false)
  const box = useRef(null)
  const msgs = chats[cur][2]
  const push = (i, m) => setChats(cs => cs.map((ch, k) => k === i ? [ch[0], ch[1], [...ch[2], m]] : ch))
  const start = () => { // new conversation opens with the personalised greeting
    setChats(cs => [['Today', 'New chat', unsafe ? [crisis] : []], ...cs]); setCur(0); setShowSide(false); setTyping(true)
    setTimeout(() => { setTyping(false); setChats(cs => cs.map((ch, k) => k === 0 ? [ch[0], ch[1], [...ch[2], ['ai', opener(c)]]] : ch)); setQr(quick(c)) }, 900)
  }
  useEffect(() => {
    if (!fresh) return
    if (unsafe) push(0, crisis)
    const t = setTimeout(() => { setTyping(false); push(0, ['ai', opener(c)]); setQr(quick(c)) }, 1100)
    return () => clearTimeout(t)
  }, []) // eslint-disable-line
  useEffect(() => { box.current && (box.current.scrollTop = box.current.scrollHeight) }, [msgs, typing])
  const send = t => {
    const i = cur
    setQr([]); push(i, ['me', t]); setTyping(true)
    if (chats[i][1] === 'New chat') setChats(cs => cs.map((ch, k) => k === i ? [ch[0], t.slice(0, 28), ch[2]] : ch))
    setTimeout(() => { setTyping(false); push(i, ['ai', reply(t)]) }, 1200)
  }
  const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)
  const listen = () => {
    if (!SR || listening) return
    const r = new SR(); r.lang = 'en-US'; r.onresult = e => setText(e.results[0][0].transcript); r.onend = () => setListening(false)
    setListening(true); r.start()
  }
  const knows = [['On your mind', c.topics.join(', ')], ['In your words', c.inOwnWords], ['Last two weeks', [c.lastTwoWeeks, c.impact && `impact ${c.impact}/10`].filter(Boolean).join(' · ')], ['Style', c.style], ['Check-ins', c.checkins], ['Language', c.language], ['Your note', c.extra]].filter(([, v]) => v)
  const shown = chats.map((ch, i) => [ch, i]).filter(([ch]) => ch[1].toLowerCase().includes(q.toLowerCase()))
  return (
    <div className={`chat-wrap ${showSide ? 'side-open' : ''}`}>
      <aside className="panel side" aria-label="Chat history"><span className="logo" role="img" aria-label="Benzi" />
        <div className="side-tools">
          <button type="button" onClick={start}><I.edit s={15} />New Chat</button>
          <label><I.search s={15} /><span className="sr-only">Search chats</span><input placeholder="Search" value={q} onChange={e => setQ(e.target.value)} /></label>
          <a href="#/resources"><I.video s={15} />Images</a>
        </div>
        {['Today', 'Yesterday', 'Previous'].map(day => { const list = shown.filter(([ch]) => ch[0] === day); return list.length ? <div key={day}><h4>{day}</h4>{list.map(([ch, i]) => <button key={i} type="button" className={`hist ${i === cur ? 'cur' : ''}`} aria-current={i === cur} onClick={() => { setCur(i); setQr([]); setShowSide(false) }}><I.chat s={14} />{ch[1]}</button>)}</div> : null })}
        {!shown.length && <p className="muted">No chats match “{q}”.</p>}
        <div className="side-me"><i>{c.name[0].toUpperCase()}</i><span>{`${S.first} ${S.last}`.trim()}<br /><span style={{ opacity: .8 }}>{S.email}</span></span></div>
      </aside>
      <section className="panel convo" aria-label="Conversation with Benzi">
        <button type="button" className="btn secondary sm hist-btn" aria-expanded={showSide} onClick={() => setShowSide(!showSide)}><I.chat s={16} />{showSide ? 'Hide history' : 'Chat history'}</button>
        <div className="ctx"><b>Benzi is using your setup:</b>{[...c.topics.slice(0, 3), c.style, c.language].filter(Boolean).map(t => <span className="tag" key={t}>{t}</span>)}</div>
        <details className="knows"><summary>What Benzi knows <I.chev s={16} /></summary>
          <div className="body"><dl>{knows.map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
            <div className="row2"><span>Only what you shared during setup. Benzi isn’t an emergency service; in danger, call <a href="tel:1122">1122</a>.</span>
              <button type="button" className="btn secondary" style={{ padding: '8px 14px', flex: 'none' }} onClick={() => { localStorage.setItem(OKEY, JSON.stringify({ ...S, done: false, step: 7 })); navigate('/register') }}>Edit answers</button></div></div></details>
        <div className="msgs" ref={box} aria-live="polite">
          {msgs.map(([who, t], k) => <div key={k} className={`msg ${who}`}><b>{who === 'ai' ? 'Benzi' : 'You'}</b>{t}</div>)}
          {typing && <div className="typing" aria-label="Benzi is typing"><i /><i /><i /></div>}
        </div>
        <div className="quick">{qr.map(t => <button key={t} type="button" className="chip" onClick={() => send(t)}>{t}</button>)}</div>
        <form className="compose" onSubmit={e => { e.preventDefault(); const v = text.trim(); if (v) { setText(''); send(v) } }}>
          <button type="button" className="plain" aria-label="New chat" onClick={start}><I.plus s={18} /></button>
          <label htmlFor="say" className="sr-only">Message Benzi</label><input id="say" placeholder={listening ? 'Listening…' : 'Ask anything'} autoComplete="off" value={text} onChange={e => setText(e.target.value)} />
          {SR && <button type="button" className={`plain ${listening ? 'on' : ''}`} aria-label="Speak your message" aria-pressed={listening} onClick={listen}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg></button>}
          <button aria-label="Send"><I.send s={18} /></button></form>
        <div className="foot"><i>Therapeutic</i> Services for High-Need Teenagers</div>
      </section>
    </div>
  )
}
